/* ==========================================================================
   BuffApp · Puente Apple Watch SE 3 + Signos Vitales + Ollama Local
   (js/bridge.js)
   ========================================================================== */

(function (global) {
  "use strict";

  const WATCH_KEY = "watch_metrics";
  const WEIGHT_KEY = "peso_historial";
  const OLLAMA_BASE = "http://localhost:11434";

  const VITAL_RULES = {
    kcal: { min: 0, max: 5000, round: "int" },
    min: { min: 0, max: 1440, round: "int" },
    peso: { min: 25, max: 250, round: "1" },
    fc: { min: 30, max: 200, round: "int" },
    hrv: { min: 5, max: 250, round: "int" },
    spo2: { min: 70, max: 100, round: "int" },
    sueno: { min: 0, max: 24, round: "1" },
    pasos: { min: 0, max: 100000, round: "int" }
  };

  function dateKeyFor(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function todayKey() {
    return dateKeyFor(new Date());
  }

  function safeReadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      /* noop */
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseMetricValue(raw, rule) {
    if (raw === null || raw === undefined) return null;
    const text = String(raw).trim();
    if (text === "") return null;
    const num = parseFloat(text.replace(",", "."));
    if (!Number.isFinite(num) || num < rule.min || num > rule.max) return null;
    if (rule.round === "int") return Math.round(num);
    if (rule.round === "1") return Number(num.toFixed(1));
    return num;
  }

  function hasAnyMetric(entry) {
    if (!entry) return false;
    return (
      !!entry.updatedAt ||
      (Number(entry.kcal) || 0) > 0 ||
      (Number(entry.min) || 0) > 0 ||
      entry.peso != null ||
      entry.fc != null ||
      entry.hrv != null ||
      entry.spo2 != null ||
      entry.sueno != null ||
      (entry.pasos != null && Number(entry.pasos) > 0)
    );
  }

  function emptyEntry(date) {
    return {
      date,
      kcal: 0,
      min: 0,
      peso: null,
      fc: null,
      hrv: null,
      spo2: null,
      sueno: null,
      pasos: null,
      updatedAt: null
    };
  }

  function syncWeightHistory(date, roundedPeso) {
    const history = safeReadJSON(WEIGHT_KEY, []);
    const list = Array.isArray(history) ? history : [];
    const idx = list.findIndex((item) => item.date === date && item.source === "apple_watch");
    const entry = {
      id: idx >= 0 ? list[idx].id : `w_watch_${Date.now()}`,
      date,
      weight: roundedPeso,
      note: "Apple Watch SE 3",
      source: "apple_watch",
      ts: Date.now()
    };
    if (idx >= 0) list[idx] = entry;
    else list.push(entry);
    safeWriteJSON(WEIGHT_KEY, list);
  }

  /* 1. Leer parámetros URL desde Atajo iOS
        Ej: ?kcal=450&peso=62.4&min=45&fc=58&hrv=62&spo2=98&sueno=7.5&pasos=8400
        Acepta alias rhr para fc. */
  function processUrlSync() {
    const params = new URLSearchParams(window.location.search);
    const paramMap = {
      kcal: params.get("kcal"),
      min: params.get("min"),
      peso: params.get("peso"),
      fc: params.get("fc") !== null ? params.get("fc") : params.get("rhr"),
      hrv: params.get("hrv"),
      spo2: params.get("spo2"),
      sueno: params.get("sueno"),
      pasos: params.get("pasos")
    };

    const hasAnyParam = Object.values(paramMap).some((v) => v !== null);
    if (!hasAnyParam) {
      return { synced: false };
    }

    const date = todayKey();
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    const existing = { ...emptyEntry(date), ...(metricsMap[date] || {}) };

    let didUpdate = false;
    const summary = {};

    Object.keys(VITAL_RULES).forEach((key) => {
      const val = parseMetricValue(paramMap[key], VITAL_RULES[key]);
      if (val !== null) {
        existing[key] = val;
        summary[key] = val;
        didUpdate = true;
      }
    });

    if (summary.peso !== undefined) {
      syncWeightHistory(date, summary.peso);
    }

    if (didUpdate) {
      existing.date = date;
      existing.source = "apple_watch";
      existing.updatedAt = new Date().toISOString();
      metricsMap[date] = existing;
      safeWriteJSON(WATCH_KEY, metricsMap);
    }

    // Limpiar la URL sin recargar la página
    try {
      const cleanUrl = window.location.pathname + (window.location.hash || "");
      window.history.replaceState({}, document.title, cleanUrl);
    } catch (_) {
      /* noop */
    }

    return {
      synced: didUpdate,
      message: "Sincronizado con Apple Watch SE 3",
      data: summary
    };
  }

  /* 2. Guardar signos vitales / métricas manualmente */
  function saveManualVitals(dateKey, vitalsObj) {
    const date = dateKey && /^\d{4}-\d{2}-\d{2}$/.test(String(dateKey))
      ? String(dateKey)
      : todayKey();
    const input = vitalsObj && typeof vitalsObj === "object" ? vitalsObj : {};
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    const existing = { ...emptyEntry(date), ...(metricsMap[date] || {}) };

    const normalized = {
      ...input,
      fc: input.fc !== undefined && input.fc !== null && input.fc !== ""
        ? input.fc
        : input.rhr
    };

    let didUpdate = false;
    Object.keys(VITAL_RULES).forEach((key) => {
      const val = parseMetricValue(normalized[key], VITAL_RULES[key]);
      if (val !== null) {
        existing[key] = val;
        didUpdate = true;
      }
    });

    existing.date = date;
    if (didUpdate || !existing.updatedAt) {
      existing.updatedAt = new Date().toISOString();
    }
    if (didUpdate) {
      existing.source = existing.source === "apple_watch" ? "mixed" : "manual";
    }

    metricsMap[date] = existing;
    safeWriteJSON(WATCH_KEY, metricsMap);
    return { ...existing };
  }

  function getTodayWatchMetrics() {
    const date = todayKey();
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    return { ...emptyEntry(date), ...(metricsMap[date] || {}) };
  }

  function getAdjustedKcalTarget(baseKcal) {
    const today = getTodayWatchMetrics();
    const burned = Number(today.kcal) || 0;
    return {
      base: baseKcal,
      burned,
      adjusted: baseKcal + burned,
      min: Number(today.min) || 0,
      hasData: hasAnyMetric(today)
    };
  }

  /* 3. Historial reciente de los últimos N días (orden cronológico ascendente) */
  function getRecentWatchHistory(days = 7) {
    const count = Math.max(1, Math.min(90, Math.round(Number(days) || 7)));
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    const now = new Date();
    const result = [];

    for (let i = count - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setHours(12, 0, 0, 0);
      d.setDate(now.getDate() - i);
      const key = dateKeyFor(d);
      const raw = metricsMap[key];
      const entry = { ...emptyEntry(key), ...(raw || {}) };
      entry.hasData = hasAnyMetric(raw);
      result.push(entry);
    }

    return result;
  }

  /* 4. Estado de recuperación offline basado en sueño, FC reposo, HRV y SpO2 */
  function getRecoveryStatus(entry) {
    if (!entry || typeof entry !== "object") return null;

    const hasSueno = entry.sueno !== null && entry.sueno !== undefined && Number.isFinite(Number(entry.sueno));
    const hasFc = entry.fc !== null && entry.fc !== undefined && Number.isFinite(Number(entry.fc));
    const hasHrv = entry.hrv !== null && entry.hrv !== undefined && Number.isFinite(Number(entry.hrv));
    const hasSpo2 = entry.spo2 !== null && entry.spo2 !== undefined && Number.isFinite(Number(entry.spo2));

    if (!hasSueno && !hasFc && !hasHrv && !hasSpo2) return null;

    let score = 0;
    const signals = [];

    if (hasSueno) {
      const sueno = Number(entry.sueno);
      if (sueno >= 7.5) {
        score += 2;
        signals.push("sueño óptimo");
      } else if (sueno >= 6.5) {
        score += 1;
      } else if (sueno < 6) {
        score -= 2;
        signals.push("sueño corto");
      } else {
        score -= 1;
      }
    }

    if (hasHrv) {
      const hrv = Number(entry.hrv);
      if (hrv >= 60) {
        score += 2;
        signals.push("HRV alta");
      } else if (hrv >= 40) {
        score += 1;
      } else if (hrv < 30) {
        score -= 2;
        signals.push("HRV baja");
      } else {
        score -= 1;
      }
    }

    if (hasFc) {
      const fc = Number(entry.fc);
      if (fc <= 58) {
        score += 2;
        signals.push("FC baja");
      } else if (fc <= 68) {
        score += 1;
      } else if (fc >= 80) {
        score -= 2;
        signals.push("FC elevada");
      } else if (fc >= 75) {
        score -= 1;
      }
    }

    if (hasSpo2) {
      const spo2 = Number(entry.spo2);
      if (spo2 >= 97) {
        score += 1;
      } else if (spo2 < 94) {
        score -= 2;
        signals.push("SpO2 baja");
      } else if (spo2 <= 95) {
        score -= 1;
      }
    }

    if (score >= 2) {
      return {
        level: "optimal",
        label: "Óptima",
        color: "var(--accent)",
        badgeClass: "badge-accent",
        score,
        reason: signals.length ? signals.join(" · ") : "Listo para entrenar fuerte"
      };
    }

    if (score <= -2) {
      return {
        level: "rest",
        label: "Descanso",
        color: "#fb7185",
        badgeClass: "",
        score,
        reason: signals.length ? signals.join(" · ") : "Prioriza recuperación"
      };
    }

    return {
      level: "normal",
      label: "Normal",
      color: "#38bdf8",
      badgeClass: "",
      score,
      reason: signals.length ? signals.join(" · ") : "Estado estable"
    };
  }

  /* 5. Sparkline SVG ligero para tendencias de 7 días */
  function renderVitalsTrendSVG(history, metricKey, color = "#78B043", unit = "") {
    if (!Array.isArray(history) || !metricKey) return "";

    const zeroIsMissing = metricKey === "kcal" || metricKey === "min" || metricKey === "pasos";
    const points = [];
    history.forEach((item, idx) => {
      if (!item) return;
      const raw = item[metricKey];
      if (raw === null || raw === undefined || raw === "") return;
      const val = Number(raw);
      if (!Number.isFinite(val)) return;
      if (zeroIsMissing && val <= 0) return;
      points.push({ idx, date: item.date || "", val });
    });

    if (points.length < 2) return "";

    const w = 180;
    const h = 42;
    const padX = 8;
    const padTop = 7;
    const padBottom = 7;
    const plotW = w - padX * 2;
    const plotH = h - padTop - padBottom;

    const vals = points.map((p) => p.val);
    let minVal = Math.min(...vals);
    let maxVal = Math.max(...vals);
    if (minVal === maxVal) {
      minVal -= 1;
      maxVal += 1;
    }
    const range = maxVal - minVal;

    const coords = points.map((p, i) => {
      const x = padX + (i / (points.length - 1)) * plotW;
      const y = padTop + (1 - (p.val - minVal) / range) * plotH;
      return { x, y, val: p.val, date: p.date };
    });

    const linePath = coords
      .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(h - padBottom).toFixed(1)} L${coords[0].x.toFixed(1)},${(h - padBottom).toFixed(1)} Z`;

    const last = coords[coords.length - 1];
    const safeColor = escapeHtml(color);
    const safeUnit = escapeHtml(unit);
    const gradId = `bv_${escapeHtml(metricKey)}_${points.length}`;
    const lastFormatted = Number.isInteger(last.val) ? last.val : last.val.toFixed(1);

    return `
      <svg class="vitals-sparkline" viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Tendencia ${escapeHtml(metricKey)} últimos ${points.length} días">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${safeColor}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${safeColor}" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${h - padBottom}" x2="${w - padX}" y2="${h - padBottom}" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
        <path d="${areaPath}" fill="url(#${gradId})"/>
        <path d="${linePath}" fill="none" stroke="${safeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${coords.map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="2" fill="${safeColor}" fill-opacity="0.65"><title>${escapeHtml(c.date)}: ${c.val}${safeUnit}</title></circle>`).join("")}
        <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3.4" fill="${safeColor}" stroke="#0b0e14" stroke-width="1.4">
          <title>${escapeHtml(last.date)}: ${lastFormatted}${safeUnit}</title>
        </circle>
      </svg>
    `;
  }

  function formatNumber(val, suffix = "") {
    if (val === null || val === undefined || val === "") return "—";
    const num = Number(val);
    if (!Number.isFinite(num)) return "—";
    if (suffix === " pasos") return `${Math.round(num).toLocaleString("es-CO")}`;
    return `${Number.isInteger(num) ? num : num.toFixed(1)}${suffix}`;
  }

  /* 6. Renderizado de la tarjeta Apple Watch SE 3 + Signos Vitales en Progreso */
  function renderWatchCard(containerEl, baseKcal) {
    if (!containerEl) return;
    const info = getAdjustedKcalTarget(baseKcal);
    const today = getTodayWatchMetrics();
    const recovery = getRecoveryStatus(today);
    const history = getRecentWatchHistory(7);

    const moveGoal = 500;
    const exGoal = 45;
    const movePct = Math.min(1, info.burned / moveGoal);
    const exPct = Math.min(1, info.min / exGoal);

    const rOuter = 38;
    const cOuter = 2 * Math.PI * rOuter;
    const rInner = 27;
    const cInner = 2 * Math.PI * rInner;

    const moveOffset = cOuter * (1 - movePct);
    const exOffset = cInner * (1 - exPct);

    const syncLabel = today.updatedAt
      ? `Sincronizado ${new Date(today.updatedAt).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })}`
      : "Sin sincronizar hoy · Vía Atajo iOS o manual";

    const hasVitals =
      today.fc != null ||
      today.hrv != null ||
      today.spo2 != null ||
      today.sueno != null ||
      (today.pasos != null && Number(today.pasos) > 0);

    const kcalSpark = renderVitalsTrendSVG(history, "kcal", "#fb7185", " kcal");
    const fcSpark = renderVitalsTrendSVG(history, "fc", "#38bdf8", " bpm");
    const hasSparks = Boolean(kcalSpark || fcSpark);

    const recoveryBadgeHtml = recovery
      ? `<span class="badge ${recovery.badgeClass}" style="${
          recovery.level === "rest"
            ? "background:rgba(251,113,133,0.16);color:#fb7185;border-color:rgba(251,113,133,0.35);"
            : recovery.level === "normal"
            ? "background:rgba(56,189,248,0.14);color:#38bdf8;border-color:rgba(56,189,248,0.3);"
            : ""
        }" title="${escapeHtml(recovery.reason)}">Recuperación: ${escapeHtml(recovery.label)}</span>`
      : "";

    const vitalsGridHtml = `
      <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border, rgba(148,163,184,0.14));">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <span style="font-size:11.5px;font-weight:600;color:var(--text-secondary, #94a3b8);letter-spacing:0.02em;">Signos vitales · Hoy</span>
          ${recoveryBadgeHtml}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px;">
          <div class="watch-stat" style="padding:8px 10px;">
            <div class="watch-stat-label">FC reposo</div>
            <div class="watch-stat-val tabular" style="font-size:14px;color:${today.fc != null ? "#fb7185" : "var(--text-muted, #64748b)"};">${formatNumber(today.fc, " bpm")}</div>
          </div>
          <div class="watch-stat" style="padding:8px 10px;">
            <div class="watch-stat-label">HRV</div>
            <div class="watch-stat-val tabular" style="font-size:14px;color:${today.hrv != null ? "var(--accent, #4ade80)" : "var(--text-muted, #64748b)"};">${formatNumber(today.hrv, " ms")}</div>
          </div>
          <div class="watch-stat" style="padding:8px 10px;">
            <div class="watch-stat-label">SpO2</div>
            <div class="watch-stat-val tabular" style="font-size:14px;color:${today.spo2 != null ? "#38bdf8" : "var(--text-muted, #64748b)"};">${formatNumber(today.spo2, "%")}</div>
          </div>
          <div class="watch-stat" style="padding:8px 10px;">
            <div class="watch-stat-label">Sueño</div>
            <div class="watch-stat-val tabular" style="font-size:14px;color:${today.sueno != null ? "#c084fc" : "var(--text-muted, #64748b)"};">${formatNumber(today.sueno, " h")}</div>
          </div>
          <div class="watch-stat" style="padding:8px 10px;">
            <div class="watch-stat-label">Pasos</div>
            <div class="watch-stat-val tabular" style="font-size:14px;color:${today.pasos != null && today.pasos > 0 ? "#fbbf24" : "var(--text-muted, #64748b)"};">${today.pasos != null && today.pasos > 0 ? formatNumber(today.pasos, " pasos") : "—"}</div>
          </div>
        </div>
        ${hasVitals ? "" : `<p class="card-subtitle" style="margin-top:8px;font-size:11px;">Sin signos vitales hoy. Regístralos manualmente o envíalos desde tu Atajo iOS.</p>`}
      </div>
    `;

    const trendsHtml = hasSparks
      ? `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border, rgba(148,163,184,0.14));display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        ${kcalSpark ? `
          <div style="background:var(--bg-input, rgba(15,23,42,0.5));border:1px solid var(--border, rgba(148,163,184,0.14));border-radius:10px;padding:8px 10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:11px;color:var(--text-secondary, #94a3b8);font-weight:600;">Kcal activas · 7d</span>
              <span class="tabular" style="font-size:11px;color:#fb7185;font-weight:700;">${info.burned} kcal</span>
            </div>
            ${kcalSpark}
          </div>
        ` : ""}
        ${fcSpark ? `
          <div style="background:var(--bg-input, rgba(15,23,42,0.5));border:1px solid var(--border, rgba(148,163,184,0.14));border-radius:10px;padding:8px 10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:11px;color:var(--text-secondary, #94a3b8);font-weight:600;">FC reposo · 7d</span>
              <span class="tabular" style="font-size:11px;color:#38bdf8;font-weight:700;">${today.fc != null ? `${today.fc} bpm` : "—"}</span>
            </div>
            ${fcSpark}
          </div>
        ` : ""}
      </div>
      `
      : "";

    containerEl.innerHTML = `
      <div class="card-header" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
        <div>
          <h2 class="card-title">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="4"/><path d="M9 4V2h6v2"/><path d="M9 20v2h6v-2"/><path d="M12 10v2l1.5 1.5"/></svg>
            Apple Watch SE 3 · Hoy
          </h2>
          <p class="card-subtitle">${escapeHtml(syncLabel)}</p>
        </div>
        <span class="badge ${info.hasData ? "badge-accent" : ""}">
          ${info.hasData ? "Superávit ajustado" : "Esperando datos"}
        </span>
      </div>
      <div class="watch-card">
        <div class="watch-rings-wrap" aria-label="Anillos de actividad Apple Watch">
          <svg class="watch-rings-svg" viewBox="0 0 92 92">
            <!-- Tracks -->
            <circle cx="46" cy="46" r="${rOuter}" fill="none" stroke="rgba(251,113,133,0.18)" stroke-width="8"/>
            <circle cx="46" cy="46" r="${rInner}" fill="none" stroke="rgba(74,222,128,0.18)" stroke-width="8"/>
            <!-- Move ring -->
            <circle cx="46" cy="46" r="${rOuter}" fill="none" stroke="#fb7185" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="${cOuter.toFixed(2)}" stroke-dashoffset="${moveOffset.toFixed(2)}"/>
            <!-- Exercise ring -->
            <circle cx="46" cy="46" r="${rInner}" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="${cInner.toFixed(2)}" stroke-dashoffset="${exOffset.toFixed(2)}"/>
          </svg>
          <div class="watch-rings-center tabular">
            <div>${info.burned}</div>
            <div style="font-size:9px;color:var(--text-muted);font-weight:600;">kcal</div>
          </div>
        </div>

        <div class="watch-metrics-grid">
          <div class="watch-stat">
            <div class="watch-stat-label">Activas</div>
            <div class="watch-stat-val move tabular">${info.burned} kcal</div>
          </div>
          <div class="watch-stat">
            <div class="watch-stat-label">Entreno</div>
            <div class="watch-stat-val ex tabular">${info.min} min</div>
          </div>
          <div class="watch-stat">
            <div class="watch-stat-label">Meta ajustada</div>
            <div class="watch-stat-val surplus tabular">${info.adjusted} kcal</div>
          </div>
        </div>
      </div>

      ${vitalsGridHtml}
      ${trendsHtml}

      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" class="btn btn-sm" data-action="open-vitals-modal">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          Registrar signos
        </button>
        <button type="button" class="btn btn-sm" data-action="copy-shortcut-url">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copiar URL Atajo
        </button>
      </div>

      <p class="card-subtitle" style="margin-top:10px;font-size:11.5px;">
        Meta base <strong class="tabular" style="color:var(--text-primary);">${info.base} kcal</strong> +
        <strong class="tabular" style="color:#fb7185;">${info.burned} kcal</strong> activas =
        <strong class="tabular" style="color:var(--accent);">${info.adjusted} kcal</strong> para no perder el superávit.
        ${info.hasData ? "" : ` Tip Atajo iOS: <code>?kcal=450&amp;peso=62.4&amp;min=45&amp;fc=58&amp;hrv=62&amp;spo2=98&amp;sueno=7.5&amp;pasos=8400</code>`}
      </p>
    `;
  }

  /* 7. Integración opcional con Ollama local en escritorio Windows */
  let ollamaState = {
    available: false,
    model: null,
    checked: false
  };

  async function detectOllama() {
    if (ollamaState.checked) return ollamaState;
    ollamaState.checked = true;

    const isDesktopLocal =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.protocol === "file:";

    if (!isDesktopLocal || typeof fetch !== "function") {
      return ollamaState;
    }

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 1400) : null;

    try {
      const res = await fetch(`${OLLAMA_BASE}/api/tags`, {
        method: "GET",
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) return ollamaState;
      const data = await res.json();
      const models = Array.isArray(data.models) ? data.models : [];
      if (models.length > 0) {
        ollamaState.available = true;
        ollamaState.model = models[0].name;
      }
    } catch (_) {
      ollamaState.available = false;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
    return ollamaState;
  }

  async function suggestGrilledVariation(mealTitle, currentDish) {
    if (!ollamaState.available || !ollamaState.model) {
      throw new Error("Ollama local no está disponible.");
    }

    const prompt = [
      "Eres un nutricionista deportivo conciso en español.",
      `Sugiere 1 variación sencilla de plato a la plancha para la toma "${mealTitle}" (actual: "${currentDish}").`,
      "Usa SOLO estos alimentos permitidos: pollo a la plancha, carne de res magra a la plancha, salmón a la plancha (porción controlada), arroz blanco, papa cocida, avena, claras de huevo, banano, batido de proteína.",
      "Sin frituras ni grasas pesadas. Digestión ligera.",
      "Responde en máximo 3 líneas con: nombre del plato, porciones aproximadas, kcal y gramos de proteína estimados."
    ].join(" ");

    const res = await fetch(`${OLLAMA_BASE}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: ollamaState.model,
        prompt,
        stream: false
      })
    });

    if (!res.ok) {
      throw new Error(`Error de Ollama (${res.status})`);
    }
    const json = await res.json();
    return (json.response || "").trim();
  }

  /* 6. Parseo rápido de texto o URL pegada manualmente desde el iPhone/Watch */
  function parseQuickWatchText(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return {};
    const out = {};

    // Caso 1: URL completa o query string (?kcal=450&fc=62...)
    if (text.includes("=")) {
      const qIdx = text.indexOf("?");
      const qs = qIdx >= 0 ? text.slice(qIdx + 1) : text;
      const params = new URLSearchParams(qs);
      ["kcal", "min", "peso", "fc", "rhr", "hrv", "spo2", "sueno", "pasos"].forEach((k) => {
        const v = params.get(k);
        if (v !== null && v.trim() !== "") {
          if (k === "rhr") out.fc = v.trim();
          else out[k] = v.trim();
        }
      });
      if (Object.keys(out).length > 0) return out;
    }

    // Caso 2: Texto libre (ej: "450 kcal, 45 min, fc 62, hrv 58, spo2 98, sueño 7.5, 8200 pasos")
    const norm = text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const patterns = [
      { key: "kcal", re: /(\d+(?:[.,]\d+)?)\s*(?:kcal|cal)\b/ },
      { key: "min", re: /(\d+(?:[.,]\d+)?)\s*(?:min|minutos?)\b/ },
      { key: "peso", re: /(?:peso\s*[:=]?\s*)(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*kg\b/ },
      { key: "fc", re: /(?:fc|rhr|pulso|bpm|lpm)\s*[:=]?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:bpm|lpm)\b/ },
      { key: "hrv", re: /(?:hrv|vfc)\s*[:=]?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*ms\b/ },
      { key: "spo2", re: /(?:spo2|oxigeno|o2)\s*[:=]?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*%/ },
      { key: "sueno", re: /(?:sueno|sleep)\s*[:=]?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:h|hrs|horas?)\b/ },
      { key: "pasos", re: /(\d+(?:[.,]\d+)?)\s*pasos?\b|pasos?\s*[:=]?\s*(\d+(?:[.,]\d+)?)/ }
    ];

    patterns.forEach(({ key, re }) => {
      const m = norm.match(re);
      if (m) {
        const val = m[1] || m[2];
        if (val) out[key] = val.replace(",", ".");
      }
    });

    return out;
  }

  global.BuffBridge = {
    processUrlSync,
    saveManualVitals,
    parseQuickWatchText,
    getTodayWatchMetrics,
    getAdjustedKcalTarget,
    getRecentWatchHistory,
    getRecoveryStatus,
    renderVitalsTrendSVG,
    renderWatchCard,
    detectOllama,
    suggestGrilledVariation,
    getOllamaState: () => ({ ...ollamaState })
  };
})(window);
