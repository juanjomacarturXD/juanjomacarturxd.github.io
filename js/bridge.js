/* ==========================================================================
   BuffApp · Puente Apple Watch SE 3 + Ollama Local (js/bridge.js)
   ========================================================================== */

(function (global) {
  "use strict";

  const WATCH_KEY = "watch_metrics";
  const WEIGHT_KEY = "peso_historial";
  const OLLAMA_BASE = "http://localhost:11434";

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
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

  /* 1. Leer parámetros URL (?kcal=450&peso=62.4&min=45) desde Atajo iOS */
  function processUrlSync() {
    const params = new URLSearchParams(window.location.search);
    const rawKcal = params.get("kcal");
    const rawPeso = params.get("peso");
    const rawMin = params.get("min");

    if (rawKcal === null && rawPeso === null && rawMin === null) {
      return { synced: false };
    }

    const date = todayKey();
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    const existing = metricsMap[date] || { date, kcal: 0, min: 0, updatedAt: null };

    let didUpdate = false;
    const summary = {};

    if (rawKcal !== null && rawKcal.trim() !== "") {
      const kcal = Math.round(parseFloat(rawKcal.replace(",", ".")));
      if (Number.isFinite(kcal) && kcal >= 0 && kcal <= 5000) {
        existing.kcal = kcal;
        summary.kcal = kcal;
        didUpdate = true;
      }
    }

    if (rawMin !== null && rawMin.trim() !== "") {
      const min = Math.round(parseFloat(rawMin.replace(",", ".")));
      if (Number.isFinite(min) && min >= 0 && min <= 1440) {
        existing.min = min;
        summary.min = min;
        didUpdate = true;
      }
    }

    if (rawPeso !== null && rawPeso.trim() !== "") {
      const peso = parseFloat(rawPeso.replace(",", "."));
      if (Number.isFinite(peso) && peso >= 25 && peso <= 250) {
        const rounded = Number(peso.toFixed(1));
        existing.peso = rounded;
        summary.peso = rounded;

        const history = safeReadJSON(WEIGHT_KEY, []);
        const list = Array.isArray(history) ? history : [];
        // Si ya existe un registro automático del Watch hoy, actualizarlo en vez de duplicar
        const idx = list.findIndex((item) => item.date === date && item.source === "apple_watch");
        const entry = {
          id: idx >= 0 ? list[idx].id : `w_watch_${Date.now()}`,
          date,
          weight: rounded,
          note: "Apple Watch SE 3",
          source: "apple_watch",
          ts: Date.now()
        };
        if (idx >= 0) list[idx] = entry;
        else list.push(entry);

        safeWriteJSON(WEIGHT_KEY, list);
        didUpdate = true;
      }
    }

    if (didUpdate) {
      existing.date = date;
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

  function getTodayWatchMetrics() {
    const date = todayKey();
    const metricsMap = safeReadJSON(WATCH_KEY, {});
    return metricsMap[date] || { date, kcal: 0, min: 0, peso: null, updatedAt: null };
  }

  function getAdjustedKcalTarget(baseKcal) {
    const today = getTodayWatchMetrics();
    const burned = Number(today.kcal) || 0;
    return {
      base: baseKcal,
      burned,
      adjusted: baseKcal + burned,
      min: Number(today.min) || 0,
      hasData: !!today.updatedAt || burned > 0 || (Number(today.min) || 0) > 0
    };
  }

  /* Renderizado de la tarjeta de anillos Apple Watch SE 3 en Progreso */
  function renderWatchCard(containerEl, baseKcal) {
    if (!containerEl) return;
    const info = getAdjustedKcalTarget(baseKcal);
    const today = getTodayWatchMetrics();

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
      : "Sin sincronizar hoy · Vía Atajo iOS";

    containerEl.innerHTML = `
      <div class="card-header" style="margin-bottom:10px;flex-wrap:wrap;">
        <div>
          <h2 class="card-title">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="4"/><path d="M9 4V2h6v2"/><path d="M9 20v2h6v-2"/><path d="M12 10v2l1.5 1.5"/></svg>
            Apple Watch SE 3 · Hoy
          </h2>
          <p class="card-subtitle">${syncLabel}</p>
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
      <p class="card-subtitle" style="margin-top:10px;font-size:11.5px;">
        Meta base <strong class="tabular" style="color:var(--text-primary);">${info.base} kcal</strong> +
        <strong class="tabular" style="color:#fb7185;">${info.burned} kcal</strong> activas =
        <strong class="tabular" style="color:var(--accent);">${info.adjusted} kcal</strong> para no perder el superávit.
        ${info.hasData ? "" : ` Tip Atajo iOS: abre <code>?kcal=450&amp;peso=62.4&amp;min=45</code>`}
      </p>
    `;
  }

  /* 2. Integración opcional con Ollama local en escritorio Windows */
  let ollamaState = {
    available: false,
    model: null,
    checked: false
  };

  async function detectOllama() {
    if (ollamaState.checked) return ollamaState;
    ollamaState.checked = true;

    // Solo intentar en localhost/127.0.0.1 o file/desktop sin bloquear la UI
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

  global.BuffBridge = {
    processUrlSync,
    getTodayWatchMetrics,
    getAdjustedKcalTarget,
    renderWatchCard,
    detectOllama,
    suggestGrilledVariation,
    getOllamaState: () => ({ ...ollamaState })
  };
})(window);
