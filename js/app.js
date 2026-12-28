/* ==========================================================================
   BuffApp · Lógica principal y persistencia local (js/app.js)
   Claves localStorage: rutinas_log, comidas_hoy, peso_historial, watch_metrics
   ========================================================================== */

(() => {
  "use strict";

  const {
    ATHLETIC_300M,
    FREE_WEIGHT_PLATES,
    EQUIPMENT_LIST,
    ACCENT_THEMES,
    ROUTINES,
    ALLOWED_FOODS,
    INGREDIENT_STORE_MAP,
    SALMON_LABEL,
    MEAL_SLOTS
  } = window.BuffData;

  const KEYS = {
    RUTINAS: "rutinas_log",
    COMIDAS: "comidas_hoy",
    PESO: "peso_historial",
    WATCH: "watch_metrics",
    CONFIG: "buffapp_config"
  };

  /* ========================================================================
     1. UTILIDADES
     ======================================================================== */
  function toDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function todayKey() {
    return toDateKey(new Date());
  }

  function parseDateKey(key) {
    const [y, m, d] = String(key).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function formatHumanDate(key) {
    if (!key) return "";
    if (key === todayKey()) {
      return "Hoy · " + parseDateKey(key).toLocaleDateString("es-CO", { day: "numeric", month: "short" });
    }
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (key === toDateKey(yesterday)) {
      return "Ayer · " + parseDateKey(key).toLocaleDateString("es-CO", { day: "numeric", month: "short" });
    }
    return parseDateKey(key).toLocaleDateString("es-CO", { weekday: "short", day: "numeric", month: "short" });
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (s) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[s]));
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
      showToast("No se pudo guardar en localStorage", "error");
    }
  }

  function getEquipmentLabel(id) {
    return (EQUIPMENT_LIST.find((e) => e.id === id) || {}).name || "Peso corporal";
  }

  /* Toast */
  let toastTimer = null;
  function showToast(msg, type = "success") {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.className = "toast show " + (type === "error" ? "error" : "success");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  }

  /* ========================================================================
     2. ESTADO PERSISTENTE (localStorage)
     ======================================================================== */
  function defaultConfig() {
    const eq = {};
    EQUIPMENT_LIST.forEach((e) => { eq[e.id] = true; });
    return {
      equipment: eq,
      equipmentPanelOpen: true,
      hideUnavailable: false,
      selectedDayId: "dia_1",
      accent: "leaf",
      targets: {
        kcal: 2750,
        protein: 170,
        gainKg: 15
      }
    };
  }

  function defaultRutinasLog() {
    return {
      completedByDay: {},
      draftWeights: {},
      previousWeights: {},
      history: []
    };
  }

  let config = { ...defaultConfig(), ...safeReadJSON(KEYS.CONFIG, {}) };
  config.equipment = { ...defaultConfig().equipment, ...(config.equipment || {}) };
  config.targets = { ...defaultConfig().targets, ...(config.targets || {}) };

  let rutinasLog = { ...defaultRutinasLog(), ...safeReadJSON(KEYS.RUTINAS, {}) };
  rutinasLog.completedByDay = rutinasLog.completedByDay || {};
  rutinasLog.draftWeights = rutinasLog.draftWeights || {};
  rutinasLog.previousWeights = rutinasLog.previousWeights || {};
  rutinasLog.history = Array.isArray(rutinasLog.history) ? rutinasLog.history : [];

  let comidasHoy = safeReadJSON(KEYS.COMIDAS, {});
  let pesoHistorial = safeReadJSON(KEYS.PESO, []);
  if (!Array.isArray(pesoHistorial)) pesoHistorial = [];

  let currentMealDate = todayKey();
  let chartMode = "focus";
  let selectedFeeling = "";
  let chartPointsCache = [];

  function saveConfig() {
    safeWriteJSON(KEYS.CONFIG, config);
    if (window.BuffSync) window.BuffSync.schedulePush();
  }
  function saveRutinas() {
    safeWriteJSON(KEYS.RUTINAS, rutinasLog);
    if (window.BuffSync) window.BuffSync.schedulePush();
  }
  function saveComidas() {
    safeWriteJSON(KEYS.COMIDAS, comidasHoy);
    if (window.BuffSync) window.BuffSync.schedulePush();
  }
  function savePesos() {
    safeWriteJSON(KEYS.PESO, pesoHistorial);
    if (window.BuffSync) window.BuffSync.schedulePush();
  }

  function reloadPesosFromStorage() {
    const fresh = safeReadJSON(KEYS.PESO, []);
    pesoHistorial = Array.isArray(fresh) ? fresh : [];
  }

  /* ========================================================================
     3. TEMA DE ACENTO PERSONALIZABLE (Leaf-green por defecto)
     ======================================================================== */
  function applyAccent(accentId) {
    const valid = ACCENT_THEMES.find((t) => t.id === accentId) ? accentId : "leaf";
    config.accent = valid;
    if (valid === "leaf") {
      document.documentElement.removeAttribute("data-accent");
    } else {
      document.documentElement.setAttribute("data-accent", valid);
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", "#0b0e14");
  }

  function renderAccentSwatches() {
    const wrap = document.getElementById("accent-swatches");
    if (!wrap) return;
    wrap.innerHTML = ACCENT_THEMES.map((t) => `
      <button type="button"
        class="accent-swatch ${config.accent === t.id ? "active" : ""}"
        data-accent-id="${t.id}"
        title="${escapeHtml(t.name)}"
        aria-label="${escapeHtml(t.name)}"
        style="background:${t.color};">
      </button>
    `).join("");

    wrap.querySelectorAll("[data-accent-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyAccent(btn.dataset.accentId);
        saveConfig();
        renderAccentSwatches();
        if (document.getElementById("tab-progress").classList.contains("active")) {
          drawWeightChart();
        }
        showToast("Color de acento actualizado");
      });
    });
  }

  /* ========================================================================
     4. NAVEGACIÓN INFERIOR (3 PESTAÑAS: Rutina, Nutrición, Progreso)
     ======================================================================== */
  const navBtns = document.querySelectorAll(".nav-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(targetId) {
    navBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === targetId));
    tabPanels.forEach((p) => p.classList.toggle("active", p.id === targetId));
    if (targetId === "tab-progress") {
      reloadPesosFromStorage();
      renderProgressModule();
      requestAnimationFrame(drawWeightChart);
    } else if (targetId === "tab-meals") {
      renderMealsModule();
    } else {
      renderWorkoutModule();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  /* ========================================================================
     5. MÓDULO 1: RUTINA (4 DÍAS + FILTRADO POR EQUIPO + OVERLOAD)
     ======================================================================== */
  function resolveExercise(ex) {
    const hasRequired = ex.eq.every((id) => !!config.equipment[id]);
    if (hasRequired) {
      return {
        resolvedKey: ex.id,
        name: ex.name,
        eq: ex.eq,
        note: ex.note,
        unavailable: false,
        originalName: ex.name
      };
    }

    // Buscar variante sugerida con el equipo activo
    for (let i = 0; i < (ex.alternatives || []).length; i++) {
      const alt = ex.alternatives[i];
      if (alt.eq.every((id) => !!config.equipment[id])) {
        return {
          resolvedKey: `${ex.id}_alt_${i}`,
          name: alt.name,
          eq: alt.eq,
          note: alt.note,
          unavailable: true,
          missingEq: ex.eq.filter((id) => !config.equipment[id]),
          originalName: ex.name
        };
      }
    }

    return {
      resolvedKey: `${ex.id}_bw`,
      name: `${ex.name} (Adaptado sin equipo)`,
      eq: [],
      note: "Realiza con pausa de 2 segundos y control excéntrico.",
      unavailable: true,
      missingEq: ex.eq.filter((id) => !config.equipment[id]),
      originalName: ex.name
    };
  }

  function renderEquipmentPanel() {
    const card = document.getElementById("equipment-card");
    const toggleBtn = document.getElementById("btn-toggle-equipment");
    card.classList.toggle("collapsed", !config.equipmentPanelOpen);
    toggleBtn.setAttribute("aria-expanded", String(config.equipmentPanelOpen));

    const activeCount = EQUIPMENT_LIST.filter((e) => !!config.equipment[e.id]).length;
    document.getElementById("equipment-count-badge").textContent = `${activeCount}/${EQUIPMENT_LIST.length}`;

    const grid = document.getElementById("equipment-grid");
    grid.innerHTML = EQUIPMENT_LIST.map((eq) => {
      const checked = !!config.equipment[eq.id];
      return `
        <label class="eq-chip ${checked ? "active" : ""}">
          <input type="checkbox" data-eq-id="${eq.id}" ${checked ? "checked" : ""} />
          <span>${escapeHtml(eq.name)}</span>
        </label>
      `;
    }).join("");

    grid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.eqId;
        config.equipment[id] = cb.checked;
        saveConfig();
        renderEquipmentPanel();
        renderWorkoutExercises();
        renderTreadmillBanner();
        showToast(
          cb.checked
            ? `${getEquipmentLabel(id)} activado`
            : `Adaptado sin ${getEquipmentLabel(id)}`
        );
      });
    });

    const hideToggle = document.getElementById("toggle-hide-unavailable");
    if (hideToggle) {
      hideToggle.checked = !!config.hideUnavailable;
    }

    const specStrip = document.getElementById("equipment-spec-strip");
    if (specStrip && ATHLETIC_300M && FREE_WEIGHT_PLATES) {
      const discsText = FREE_WEIGHT_PLATES.items.map((d) => `${d.count}×${d.kg} kg`).join(" · ");
      specStrip.innerHTML = `
        <div><strong>${escapeHtml(ATHLETIC_300M.model)}</strong> · ${ATHLETIC_300M.totalKg} kg (${ATHLETIC_300M.plates} placas de ${ATHLETIC_300M.stepKg} kg: 5 → 55 kg)</div>
        <div><strong>Pesos libres:</strong> Mancuernas ajustables + Barra Z curva · Discos: ${escapeHtml(discsText)} (${FREE_WEIGHT_PLATES.totalKg} kg total)</div>
      `;
    }
  }

  /* Regla de placas para Athletic Advanced 300M (5 a 55 kg en múltiplos de 5 kg) */
  function getPlateInfo(rawVal) {
    if (rawVal === undefined || rawVal === null || String(rawVal).trim() === "") return null;
    const kg = parseFloat(String(rawVal).replace(",", "."));
    if (!Number.isFinite(kg) || kg <= 0) return null;

    const step = (ATHLETIC_300M && ATHLETIC_300M.stepKg) || 5;
    const maxKg = (ATHLETIC_300M && ATHLETIC_300M.totalKg) || 55;
    const maxPlates = (ATHLETIC_300M && ATHLETIC_300M.plates) || 11;

    if (kg >= maxKg) {
      const extra = Number((kg - maxKg).toFixed(1));
      return {
        plate: maxPlates,
        kg,
        isMaxed: true,
        isMicro: extra > 0,
        label: extra > 0
          ? `Placa ${maxPlates} (${maxKg} kg) + ${extra} kg microcarga · TOPE`
          : `Placa ${maxPlates} = ${maxKg} kg · TOPE`
      };
    }

    const basePlate = Math.max(1, Math.floor(kg / step));
    const baseKg = basePlate * step;
    const rem = Number((kg - baseKg).toFixed(1));

    if (kg < step) {
      return {
        plate: 0,
        kg,
        isMaxed: false,
        isMicro: true,
        label: `Menor a Placa 1 (5 kg) · usa mancuernas/discos`
      };
    }

    if (rem === 0) {
      return {
        plate: basePlate,
        kg,
        isMaxed: false,
        isMicro: false,
        label: `Placa ${basePlate} = ${baseKg} kg`
      };
    }

    return {
      plate: basePlate,
      kg,
      isMaxed: false,
      isMicro: true,
      label: `Placa ${basePlate} (${baseKg} kg) + ${rem} kg microcarga`
    };
  }

  document.getElementById("btn-toggle-equipment").addEventListener("click", () => {
    config.equipmentPanelOpen = !config.equipmentPanelOpen;
    saveConfig();
    renderEquipmentPanel();
  });

  const hideUnavailableCb = document.getElementById("toggle-hide-unavailable");
  if (hideUnavailableCb) {
    hideUnavailableCb.addEventListener("change", () => {
      config.hideUnavailable = hideUnavailableCb.checked;
      saveConfig();
      renderWorkoutExercises();
    });
  }

  /* Rotación automática según la última sesión guardada en rutinas_log */
  function getSuggestedNextDayId() {
    const last = Array.isArray(rutinasLog.history) && rutinasLog.history.length
      ? rutinasLog.history[0]
      : null;
    if (!last || !last.dayId) return ROUTINES[0].id;
    const idx = ROUTINES.findIndex((d) => d.id === last.dayId);
    if (idx < 0) return ROUTINES[0].id;
    return ROUTINES[(idx + 1) % ROUTINES.length].id;
  }

  function renderDayPills() {
    const container = document.getElementById("day-pills");
    const nextDayId = getSuggestedNextDayId();
    container.innerHTML = ROUTINES.map((day) => {
      const isNext = day.id === nextDayId;
      return `
      <button type="button" class="day-pill ${config.selectedDayId === day.id ? "active" : ""} ${isNext ? "suggested" : ""}" data-day-id="${day.id}">
        <span class="dp-kicker">${escapeHtml(day.kicker)}${isNext ? ` · <span class="dp-next">Siguiente</span>` : ""}</span>
        <span class="dp-name">${escapeHtml(day.short)}</span>
      </button>
    `;
    }).join("");

    container.querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.selectedDayId = btn.dataset.dayId;
        saveConfig();
        renderDayPills();
        renderWorkoutExercises();
      });
    });
  }

  function renderTreadmillBanner() {
    const box = document.getElementById("treadmill-banner-container");
    if (config.equipment.caminadora) {
      box.innerHTML = `
        <div class="info-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><circle cx="12" cy="5" r="2"/><path d="m9 20 3-6 3 2v4"/><path d="m6 13 3-3 3 2 4-4"/><path d="M2 20h20"/></svg>
          <div>
            <strong>Caminadora · Sin cardio extenuante</strong>
            Usa <b>5 min de calentamiento suave</b> antes de entrenar o <b>10 min máx de caminata digestiva</b> después de comer para proteger la ganancia de masa.
          </div>
        </div>
      `;
    } else {
      box.innerHTML = `
        <div class="info-banner muted">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;margin-top:2px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <div>
            <strong>Caminadora desactivada</strong>
            Realiza 5 min de movilidad articular suave (hombros, cadera y rodillas) antes de empezar.
          </div>
        </div>
      `;
    }
  }

  function formatRest(sec) {
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return s === 0 ? `${m}:00 min` : `${m}:${String(s).padStart(2, "0")} min`;
    }
    return `${sec} seg`;
  }

  function renderWorkoutExercises() {
    const day = ROUTINES.find((d) => d.id === config.selectedDayId) || ROUTINES[0];
    document.getElementById("workout-day-title").textContent = day.title;
    document.getElementById("workout-day-focus").textContent = day.focus;

    const dayChecks = rutinasLog.completedByDay[day.id] || {};
    const total = day.exercises.length;
    const doneCount = day.exercises.filter((ex) => !!dayChecks[ex.id]).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById("workout-progress-badge").textContent = `${doneCount}/${total} completados`;
    document.getElementById("workout-progress-bar").style.width = `${pct}%`;

    const lastSession = rutinasLog.history.find((h) => h.dayId === day.id);
    const lastLabel = document.getElementById("last-session-label");
    if (lastSession) {
      lastLabel.textContent = `Última sesión: ${formatHumanDate(lastSession.date)} (${lastSession.completed}/${lastSession.total} ejercicios).`;
    } else {
      lastLabel.textContent = "Guarda la sesión para fijar tus pesos como referencia anterior.";
    }

    const list = document.getElementById("exercise-list");
    const items = day.exercises
      .map((ex) => ({ ex, resolved: resolveExercise(ex) }))
      .filter(({ resolved }) => !(config.hideUnavailable && resolved.unavailable));

    if (!items.length) {
      list.innerHTML = `<div class="card empty-state">Todos los ejercicios de este día requieren equipo desmarcado. Desactiva "Ocultar no disponibles" para ver las variantes sugeridas.</div>`;
      return;
    }

    list.innerHTML = items.map(({ ex, resolved }) => {
      const isDone = !!dayChecks[ex.id];
      const prevVal = rutinasLog.previousWeights[resolved.resolvedKey];
      const draftVal = rutinasLog.draftWeights[resolved.resolvedKey] ?? "";
      const eqBadges = resolved.eq.length
        ? resolved.eq.map((id) => `<span class="badge">${escapeHtml(getEquipmentLabel(id))}</span>`).join("")
        : `<span class="badge badge-sky">Peso corporal</span>`;

      const unavailBanner = resolved.unavailable
        ? `<div style="font-size:11.5px;color:#fbbf24;background:var(--amber-soft);border:1px solid var(--amber-border);border-radius:9px;padding:6px 9px;">
             <strong>Equipo no disponible:</strong> ${escapeHtml(resolved.originalName)} → Variante sugerida con equipo activo.
           </div>`
        : "";

      const isMF = !!ex.isMultifuerza && !resolved.unavailable;
      const activeWeightVal = draftVal !== "" ? draftVal : prevVal;
      const plateInfo = isMF ? getPlateInfo(activeWeightVal) : null;
      const isMaxed = !!(plateInfo && plateInfo.isMaxed);

      let progressionTip = "";
      if (isMF && isMaxed) {
        progressionTip = `<div class="overload-tip maxed"><strong>Tope 55 kg (Placa 11):</strong> cambia a variante <b>unilateral</b> (1 brazo/pierna), añade <b>pausa isométrica de 2–3 s</b> o usa tempo lento <b>4-1-1</b> para seguir progresando.</div>`;
      } else if (isMF && ex.isIsolation) {
        progressionTip = `<div class="overload-tip"><strong>Aislamiento (salto 5 kg):</strong> sube primero <b>reps/tempo</b> o agrega microcarga (<b>disco 1.5 o 2.5 kg</b>) sobre el bloque superior / pin.</div>`;
      }

      const prevText = (() => {
        if (prevVal === undefined || prevVal === "") return "Anterior: —";
        if (isMF) {
          const p = getPlateInfo(prevVal);
          return p && p.plate > 0 && !p.isMicro
            ? `Anterior: Placa ${p.plate} (${prevVal} kg)`
            : `Anterior: ${prevVal} kg`;
        }
        return `Anterior: ${escapeHtml(prevVal)} kg`;
      })();

      return `
        <article class="exercise-card ${isDone ? "done" : ""} ${resolved.unavailable ? "unavailable" : ""}" data-ex-id="${ex.id}">
          <div class="ex-top">
            <div style="min-width:0;">
              <h3 class="ex-name">${escapeHtml(resolved.name)}</h3>
              <div class="ex-badges">
                ${eqBadges}
                ${isMF ? `<span class="badge badge-accent">5–55 kg · Placas 5 kg</span>` : ""}
                ${resolved.unavailable ? `<span class="badge badge-amber">Equipo no disponible</span>` : ""}
              </div>
            </div>
            <div class="ex-actions-top">
              <button type="button" class="btn-preview" data-action="open-preview" data-ex-id="${ex.id}" data-ex-name="${escapeHtml(resolved.name)}" aria-label="Ver guía visual del ejercicio">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Guía
              </button>
              <button type="button" class="check-circle ${isDone ? "checked" : ""}" data-action="toggle-done" data-ex-id="${ex.id}" aria-label="Marcar ejercicio completado">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </button>
            </div>
          </div>

          ${unavailBanner}

          <div class="ex-metrics">
            <div>
              <div class="ex-metric-label">Series</div>
              <div class="ex-metric-val tabular">${ex.sets}</div>
            </div>
            <div>
              <div class="ex-metric-label">Reps</div>
              <div class="ex-metric-val tabular">${escapeHtml(ex.reps)}</div>
            </div>
            <div>
              <div class="ex-metric-label">Descanso</div>
              <div class="ex-metric-val tabular">${formatRest(ex.rest)}</div>
            </div>
          </div>

          <p class="ex-note">${escapeHtml(resolved.note)}</p>
          ${progressionTip}

          <div class="ex-controls">
            <div class="weight-field">
              <div class="weight-field-head">
                <label class="field-label" style="margin:0;">${isMF ? "Peso (placas 300M)" : "Peso levantado"}</label>
                <span class="prev-val tabular">${prevText}</span>
              </div>
              <div class="${isMF ? "plate-row" : ""}">
                ${isMF ? `<button type="button" class="plate-stepper tabular" data-action="plate-step" data-delta="-5" data-weight-key="${escapeHtml(resolved.resolvedKey)}" aria-label="Bajar 1 placa (−5 kg)">−5</button>` : ""}
                <div class="weight-input-wrap" style="flex:1;min-width:0;">
                  <input type="text" inputmode="decimal" placeholder="${prevVal !== undefined && prevVal !== "" ? escapeHtml(prevVal) : (isMF ? "5" : "0")}" value="${escapeHtml(draftVal)}" data-weight-key="${escapeHtml(resolved.resolvedKey)}" data-is-mf="${isMF ? "1" : "0"}" />
                  <span class="weight-unit">kg</span>
                </div>
                ${isMF ? `<button type="button" class="plate-stepper tabular" data-action="plate-step" data-delta="5" data-weight-key="${escapeHtml(resolved.resolvedKey)}" aria-label="Subir 1 placa (+5 kg)">+5</button>` : ""}
              </div>
              ${isMF ? `<div class="plate-info tabular ${plateInfo && plateInfo.isMicro ? "micro" : ""}" data-plate-label="${escapeHtml(resolved.resolvedKey)}">${plateInfo ? escapeHtml(plateInfo.label) : "Niveles: Placa 1 (5 kg) a Placa 11 (55 kg)"}</div>` : ""}
            </div>

            <div class="rest-quick-row">
              <span class="rest-quick-label">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/></svg>
                Descanso
              </span>
              <div class="rest-quick-btns">
                ${[60, 90, 120].map((sec) => `
                  <button type="button"
                    class="rest-chip tabular ${ex.rest === sec ? "recommended" : ""}"
                    data-action="start-timer"
                    data-seconds="${sec}"
                    data-label="${escapeHtml(resolved.name)}">
                    ${sec}s
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    list.querySelectorAll('[data-action="toggle-done"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.exId;
        if (!rutinasLog.completedByDay[day.id]) rutinasLog.completedByDay[day.id] = {};
        rutinasLog.completedByDay[day.id][exId] = !rutinasLog.completedByDay[day.id][exId];
        saveRutinas();
        renderWorkoutExercises();
      });
    });

    list.querySelectorAll("input[data-weight-key]").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.dataset.weightKey;
        const val = input.value.replace(",", ".").trim();
        rutinasLog.draftWeights[key] = val;
        saveRutinas();
        if (input.dataset.isMf === "1") {
          const infoEl = list.querySelector(`[data-plate-label="${key}"]`);
          const p = getPlateInfo(val);
          if (infoEl) {
            infoEl.textContent = p ? p.label : "Niveles: Placa 1 (5 kg) a Placa 11 (55 kg)";
            infoEl.className = "plate-info tabular" + (p && p.isMicro ? " micro" : "");
          }
        }
      });
    });

    list.querySelectorAll('[data-action="plate-step"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.weightKey;
        const delta = parseInt(btn.dataset.delta, 10) || 0;
        const raw = rutinasLog.draftWeights[key] ?? rutinasLog.previousWeights[key] ?? "";
        let current = parseFloat(String(raw).replace(",", "."));
        if (!Number.isFinite(current) || current <= 0) current = 0;
        // Ajustar al múltiplo de 5 kg más cercano entre 5 y 55 kg (Placa 1 a 11)
        const base = Math.round(current / 5) * 5;
        const next = Math.max(5, Math.min(55, (current === 0 && delta > 0) ? 5 : base + delta));
        rutinasLog.draftWeights[key] = String(next);
        saveRutinas();
        renderWorkoutExercises();
      });
    });

    list.querySelectorAll('[data-action="start-timer"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        startRestTimer(parseInt(btn.dataset.seconds, 10) || 90, btn.dataset.label || "Descanso");
      });
    });

    list.querySelectorAll('[data-action="open-preview"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        openExercisePreview(btn.dataset.exId, btn.dataset.exName);
      });
    });
  }

  /* Modal de Preview Visual del Ejercicio (con Pausar / 0.5× Lento) */
  const previewModal = document.getElementById("preview-modal");
  function applyPreviewSpeed(svgEl, slowMode) {
    if (!svgEl) return;
    const anims = svgEl.querySelectorAll("animate, animateTransform, animateMotion");
    anims.forEach((el) => {
      if (!el.dataset.baseDur) {
        const rawDur = el.getAttribute("dur") || "3s";
        el.dataset.baseDur = rawDur;
      }
      const baseNum = parseFloat(el.dataset.baseDur);
      if (Number.isFinite(baseNum) && baseNum > 0) {
        const nextDur = slowMode ? baseNum * 2 : baseNum;
        el.setAttribute("dur", `${nextDur.toFixed(2).replace(/\.00$/, "")}s`);
      }
    });
  }

  function setPreviewPaused(svgEl, paused) {
    if (!svgEl) return;
    svgEl.classList.toggle("is-paused", paused);
    try {
      if (paused && typeof svgEl.pauseAnimations === "function") svgEl.pauseAnimations();
      else if (!paused && typeof svgEl.unpauseAnimations === "function") svgEl.unpauseAnimations();
    } catch (_) { /* noop */ }
  }

  function openExercisePreview(exId, title) {
    if (!window.BuffPreviews || !previewModal) return;
    const preview = window.BuffPreviews.getPreview(exId, title);
    const bodyEl = document.getElementById("preview-modal-body");
    document.getElementById("preview-modal-title").textContent = title || "Guía del ejercicio";
    bodyEl.innerHTML = window.BuffPreviews.renderPreviewHTML(preview, title);

    const svgEl = bodyEl.querySelector(".buff-preview-svg");
    const playBtn = bodyEl.querySelector('[data-action="toggle-preview-play"]');
    const speedBtn = bodyEl.querySelector('[data-action="toggle-preview-speed"]');

    const prefersReduced = typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isPaused = prefersReduced;
    let isSlow = false;

    if (prefersReduced && svgEl) {
      setPreviewPaused(svgEl, true);
    }

    if (playBtn) {
      playBtn.setAttribute("aria-pressed", String(isPaused));
      playBtn.classList.toggle("active", isPaused);
      playBtn.textContent = isPaused ? "Reanudar" : "Pausar";
      playBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        setPreviewPaused(svgEl, isPaused);
        playBtn.setAttribute("aria-pressed", String(isPaused));
        playBtn.classList.toggle("active", isPaused);
        playBtn.textContent = isPaused ? "Reanudar" : "Pausar";
      });
    }

    if (speedBtn) {
      speedBtn.setAttribute("aria-pressed", "false");
      speedBtn.addEventListener("click", () => {
        isSlow = !isSlow;
        applyPreviewSpeed(svgEl, isSlow);
        speedBtn.setAttribute("aria-pressed", String(isSlow));
        speedBtn.classList.toggle("active", isSlow);
        speedBtn.textContent = isSlow ? "1× Normal" : "0.5× Lento";
      });
    }

    previewModal.classList.add("open");
  }
  function closePreviewModal() {
    if (previewModal) previewModal.classList.remove("open");
  }
  const btnClosePreview = document.getElementById("btn-close-preview");
  if (btnClosePreview) btnClosePreview.addEventListener("click", closePreviewModal);
  if (previewModal) {
    previewModal.addEventListener("click", (e) => {
      if (e.target === previewModal) closePreviewModal();
    });
  }

  document.getElementById("btn-reset-today-checks").addEventListener("click", () => {
    const day = ROUTINES.find((d) => d.id === config.selectedDayId);
    if (!day) return;
    rutinasLog.completedByDay[day.id] = {};
    saveRutinas();
    renderWorkoutExercises();
    showToast("Marcas del día limpiadas");
  });

  document.getElementById("btn-finish-session").addEventListener("click", () => {
    const day = ROUTINES.find((d) => d.id === config.selectedDayId);
    if (!day) return;
    const dayChecks = rutinasLog.completedByDay[day.id] || {};
    const recordedWeights = [];
    let newPRs = 0;
    if (!rutinasLog.prs || typeof rutinasLog.prs !== "object") rutinasLog.prs = {};

    day.exercises.forEach((ex) => {
      const resolved = resolveExercise(ex);
      const draft = rutinasLog.draftWeights[resolved.resolvedKey];
      if (draft !== undefined && draft !== "") {
        rutinasLog.previousWeights[resolved.resolvedKey] = draft;
        recordedWeights.push({ name: resolved.name, kg: draft });

        const numKg = parseFloat(String(draft).replace(",", "."));
        if (Number.isFinite(numKg) && numKg > 0) {
          const prevPR = rutinasLog.prs[resolved.resolvedKey];
          if (!prevPR || numKg > Number(prevPR.kg)) {
            rutinasLog.prs[resolved.resolvedKey] = {
              name: resolved.name,
              kg: numKg,
              date: todayKey()
            };
            newPRs++;
          }
        }
        delete rutinasLog.draftWeights[resolved.resolvedKey];
      }
    });

    const completedCount = day.exercises.filter((ex) => !!dayChecks[ex.id]).length;
    if (completedCount === 0 && recordedWeights.length === 0) {
      showToast("Marca ejercicios o ingresa un peso antes de guardar", "error");
      return;
    }

    rutinasLog.history.unshift({
      id: `ws_${Date.now()}`,
      date: todayKey(),
      dayId: day.id,
      dayName: day.short,
      completed: completedCount,
      total: day.exercises.length,
      weightsLogged: recordedWeights
    });

    if (rutinasLog.history.length > 150) rutinasLog.history.length = 150;
    rutinasLog.completedByDay[day.id] = {};
    // Avanzar automáticamente al siguiente día de la rotación
    const nextDayId = getSuggestedNextDayId();
    const nextDay = ROUTINES.find((d) => d.id === nextDayId);
    config.selectedDayId = nextDayId;
    saveConfig();
    saveRutinas();
    renderDayPills();
    renderWorkoutExercises();
    const nextLabel = nextDay ? ` · Próximo: ${nextDay.short}` : "";
    showToast(
      newPRs > 0
        ? `¡${newPRs} nuevo${newPRs > 1 ? "s PRs" : " PR"} en ${day.short}!${nextLabel}`
        : `Sesión ${day.short} guardada (${recordedWeights.length} pesos)${nextLabel}`
    );
  });

  function renderWorkoutModule() {
    renderEquipmentPanel();
    renderDayPills();
    renderTreadmillBanner();
    renderWorkoutExercises();
  }

  /* ========================================================================
     6. TEMPORIZADOR DE DESCANSO CON VIBRACIÓN + CHIME
     ======================================================================== */
  let timerInterval = null;
  let timerTotal = 90;
  let timerRemaining = 0;
  let timerRunning = false;

  function playAlert() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        [880, 1174.66].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.14);
          gain.gain.setValueAtTime(0.0001, now + i * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.14 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.14);
          osc.stop(now + i * 0.14 + 0.38);
        });
      }
    } catch (_) { /* noop */ }
    if (typeof navigator.vibrate === "function") {
      navigator.vibrate([150, 70, 150]);
    }
  }

  function updateTimerUI() {
    const bar = document.getElementById("rest-timer-bar");
    const display = document.getElementById("timer-display");
    const prog = document.getElementById("timer-progress-bar");
    const icon = document.getElementById("timer-toggle-icon");

    const mins = Math.floor(timerRemaining / 60);
    const secs = timerRemaining % 60;
    display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const pct = timerTotal > 0 ? Math.max(0, Math.min(100, (timerRemaining / timerTotal) * 100)) : 0;
    prog.style.width = `${pct}%`;

    icon.innerHTML = timerRunning
      ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
      : `<polygon points="5 3 19 12 5 21 5 3"/>`;

    bar.classList.toggle("visible", timerRemaining > 0 || timerInterval !== null);
  }

  function startRestTimer(seconds, label) {
    clearInterval(timerInterval);
    timerTotal = Math.max(10, seconds);
    timerRemaining = timerTotal;
    timerRunning = true;
    document.getElementById("timer-ex-label").textContent = `${label} · ${timerTotal}s`;
    updateTimerUI();

    timerInterval = setInterval(() => {
      if (!timerRunning) return;
      timerRemaining--;
      if (timerRemaining <= 0) {
        timerRemaining = 0;
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
        updateTimerUI();
        playAlert();
        showToast("Descanso terminado · Siguiente serie");
        setTimeout(() => {
          if (timerRemaining === 0 && timerInterval === null) {
            document.getElementById("rest-timer-bar").classList.remove("visible");
          }
        }, 2400);
        return;
      }
      updateTimerUI();
    }, 1000);
  }

  document.getElementById("btn-timer-plus").addEventListener("click", () => {
    timerRemaining += 15;
    timerTotal = Math.max(timerTotal, timerRemaining);
    updateTimerUI();
  });

  document.getElementById("btn-timer-toggle").addEventListener("click", () => {
    if (!timerInterval && timerRemaining <= 0) return;
    timerRunning = !timerRunning;
    updateTimerUI();
  });

  document.getElementById("btn-timer-stop").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerRemaining = 0;
    document.getElementById("rest-timer-bar").classList.remove("visible");
  });

  /* ========================================================================
     7. MÓDULO 2: NUTRICIÓN FRACCIONADA (5 TOMAS + ROTAR MENÚ + OLLAMA)
     ======================================================================== */
  function ensureMealDay(dateKey) {
    if (!comidasHoy[dateKey]) {
      comidasHoy[dateKey] = { options: {}, done: {} };
    }
    return comidasHoy[dateKey];
  }

  function countSalmonThisWeek(refDateKey) {
    const ref = parseDateKey(refDateKey);
    const dow = (ref.getDay() + 6) % 7;
    const monday = new Date(ref);
    monday.setDate(ref.getDate() - dow);

    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const log = comidasHoy[toDateKey(d)];
      if (!log) continue;
      MEAL_SLOTS.forEach((slot) => {
        if (log.done && log.done[slot.id]) {
          const idx = (log.options && log.options[slot.id]) || 0;
          const opt = slot.options[idx % slot.options.length];
          if (opt && opt.isSalmon) count++;
        }
      });
    }
    return count;
  }

  function renderAllowedFoods() {
    const wrap = document.getElementById("allowed-foods-strip");
    if (!wrap) return;
    wrap.innerHTML = ALLOWED_FOODS.map((f) => {
      const storeTag = f.store
        ? ` <span style="opacity:0.72;font-weight:500;">· ${escapeHtml(f.store)}</span>`
        : "";
      return `<span class="badge ${f.highlight ? "badge-amber" : ""}">${escapeHtml(f.name)}${storeTag}</span>`;
    }).join("");
  }

  function renderMealsModule() {
    document.getElementById("meal-date-label").textContent = formatHumanDate(currentMealDate);
    const dayLog = ensureMealDay(currentMealDate);

    let doneMeals = 0;
    let eatenKcal = 0;
    let eatenProt = 0;
    let plannedKcal = 0;
    let plannedProt = 0;

    const mealHtml = MEAL_SLOTS.map((slot) => {
      const optIdx = (dayLog.options[slot.id] ?? 0) % slot.options.length;
      const opt = slot.options[optIdx];
      const isDone = !!dayLog.done[slot.id];

      plannedKcal += opt.kcal;
      plannedProt += opt.prot;
      if (isDone) {
        doneMeals++;
        eatenKcal += opt.kcal;
        eatenProt += opt.prot;
      }

      return `
        <article class="meal-card ${isDone ? "completed" : ""}">
          <div class="meal-head">
            <div class="meal-meta">
              <span class="meal-time tabular">${escapeHtml(slot.time)}</span>
              <h3 class="meal-title">${escapeHtml(slot.title)}</h3>
            </div>
            <button type="button" class="check-circle ${isDone ? "checked" : ""}" data-action="toggle-meal" data-slot-id="${slot.id}" aria-label="Marcar toma completada">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </button>
          </div>

          ${opt.isSalmon ? `<div style="margin-bottom:6px;"><span class="badge badge-amber">${escapeHtml(SALMON_LABEL)}</span></div>` : ""}

          <div class="meal-option-name">${escapeHtml(opt.name)}</div>
          <div class="meal-ingredients">
            ${opt.ingredients.map((ing) => `<span class="ing-tag">${escapeHtml(ing)}</span>`).join("")}
          </div>

          <div class="meal-foot">
            <div class="meal-macros tabular">
              <span><strong>${opt.kcal}</strong> kcal</span>
              <span><strong>${opt.prot} g</strong> proteína</span>
              <span style="color:var(--text-muted);">Opción ${optIdx + 1}/${slot.options.length}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-action="rotate-meal" data-slot-id="${slot.id}">
              <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
              Rotar menú
            </button>
          </div>
        </article>
      `;
    }).join("");

    document.getElementById("meal-list").innerHTML = mealHtml;

    // Ajustar meta calórica visualmente si hay datos de Apple Watch hoy
    const isToday = currentMealDate === todayKey();
    const watchAdj = isToday && window.BuffBridge
      ? window.BuffBridge.getAdjustedKcalTarget(config.targets.kcal)
      : { base: config.targets.kcal, burned: 0, adjusted: config.targets.kcal, hasData: false };

    const targetKcal = Math.max(1, watchAdj.adjusted);
    const targetProt = Math.max(1, config.targets.protein);
    const kcalPct = Math.min(100, Math.round((eatenKcal / targetKcal) * 100));
    const protPct = Math.min(100, Math.round((eatenProt / targetProt) * 100));

    document.getElementById("meals-done-badge").textContent = `${doneMeals}/5 tomas`;
    document.getElementById("kcal-summary-text").innerHTML =
      `${eatenKcal} <span>/ ${targetKcal} kcal${watchAdj.burned > 0 ? ` (+${watchAdj.burned} Watch)` : ""}</span>`;
    document.getElementById("prot-summary-text").innerHTML = `${eatenProt}g <span>/ ${targetProt}g</span>`;
    document.getElementById("kcal-progress-bar").style.width = `${kcalPct}%`;
    document.getElementById("prot-progress-bar").style.width = `${protPct}%`;
    document.getElementById("planned-macros-text").textContent = `${plannedKcal} kcal · ${plannedProt}g P`;

    const salmonCount = countSalmonThisWeek(currentMealDate);
    const sBadge = document.getElementById("salmon-week-badge");
    sBadge.textContent = `Salmón esta semana: ${salmonCount}/3`;
    sBadge.className = "badge tabular " + (salmonCount > 3 ? "badge-danger" : "badge-amber");

    // Tracker de hidratación (agua)
    const aguaMl = Math.max(0, Number(dayLog.aguaMl) || 0);
    const waterGoalMl = 3000;
    const waterPct = Math.min(100, Math.round((aguaMl / waterGoalMl) * 100));
    const hText = document.getElementById("hydration-text");
    const hBar = document.getElementById("hydration-bar");
    if (hText) hText.textContent = `${(aguaMl / 1000).toFixed(2)} / ${(waterGoalMl / 1000).toFixed(1)} L`;
    if (hBar) hBar.style.width = `${waterPct}%`;

    document.querySelectorAll('[data-action="toggle-meal"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const slotId = btn.dataset.slotId;
        dayLog.done[slotId] = !dayLog.done[slotId];
        saveComidas();
        renderMealsModule();
      });
    });

    document.querySelectorAll('[data-action="rotate-meal"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const slotId = btn.dataset.slotId;
        const slot = MEAL_SLOTS.find((s) => s.id === slotId);
        const cur = dayLog.options[slotId] ?? 0;
        dayLog.options[slotId] = (cur + 1) % slot.options.length;
        saveComidas();
        renderMealsModule();
      });
    });
  }

  document.getElementById("btn-meal-prev-day").addEventListener("click", () => {
    const d = parseDateKey(currentMealDate);
    d.setDate(d.getDate() - 1);
    currentMealDate = toDateKey(d);
    renderMealsModule();
  });

  document.getElementById("btn-meal-next-day").addEventListener("click", () => {
    const d = parseDateKey(currentMealDate);
    d.setDate(d.getDate() + 1);
    currentMealDate = toDateKey(d);
    renderMealsModule();
  });

  /* Hidratación (+250 ml / −250 ml) */
  function adjustWater(deltaMl) {
    const dayLog = ensureMealDay(currentMealDate);
    const current = Math.max(0, Number(dayLog.aguaMl) || 0);
    dayLog.aguaMl = Math.max(0, Math.min(8000, current + deltaMl));
    saveComidas();
    renderMealsModule();
  }
  const btnWaterPlus = document.getElementById("btn-water-plus");
  const btnWaterMinus = document.getElementById("btn-water-minus");
  if (btnWaterPlus) btnWaterPlus.addEventListener("click", () => adjustWater(250));
  if (btnWaterMinus) btnWaterMinus.addEventListener("click", () => adjustWater(-250));

  /* Lista de compras semanal (7 días) agrupada por D1 y Jumbo (Bogotá) */
  const shoppingModal = document.getElementById("shopping-modal");
  let activeStoreFilter = "all";

  function getIngredientStore(name) {
    const list = Array.isArray(INGREDIENT_STORE_MAP) ? INGREDIENT_STORE_MAP : [];
    for (const rule of list) {
      if (rule && rule.pattern instanceof RegExp && rule.pattern.test(name)) {
        return rule.store || "Jumbo";
      }
    }
    return "Jumbo";
  }

  function buildWeeklyShoppingItems() {
    const dayLog = ensureMealDay(currentMealDate);
    const counts = new Map();
    MEAL_SLOTS.forEach((slot) => {
      const optIdx = (dayLog.options[slot.id] ?? 0) % slot.options.length;
      const opt = slot.options[optIdx];
      (opt.ingredients || []).forEach((ing) => {
        counts.set(ing, (counts.get(ing) || 0) + 7);
      });
    });
    return Array.from(counts.entries()).map(([name, times]) => ({
      name,
      times,
      store: getIngredientStore(name)
    }));
  }

  function renderShoppingList() {
    const listEl = document.getElementById("shopping-list");
    if (!listEl) return;
    const allItems = buildWeeklyShoppingItems();
    const filtered = activeStoreFilter === "all"
      ? allItems
      : allItems.filter((it) => it.store === activeStoreFilter);

    const groups = activeStoreFilter === "all"
      ? ["D1", "Jumbo"]
      : [activeStoreFilter];

    const html = groups.map((store) => {
      const items = filtered.filter((it) => it.store === store);
      if (!items.length) return "";
      const badgeClass = store === "D1" ? "store-badge-d1" : "store-badge-jumbo";
      return `
        <div class="store-group-header">
          <span class="badge ${badgeClass}">${store}</span>
          <span class="tabular" style="font-size:11px;color:var(--text-muted);">${items.length} ${items.length === 1 ? "producto" : "productos"}</span>
        </div>
        ${items.map((it) => `
          <div class="shopping-item">
            <label>
              <input type="checkbox" style="accent-color:var(--accent);width:15px;height:15px;" />
              <span>${escapeHtml(it.name)}</span>
            </label>
            <span class="badge tabular">${it.times}× / sem</span>
          </div>
        `).join("")}
      `;
    }).join("");

    listEl.innerHTML = html || `<div class="empty-state" style="padding:14px;">Sin ingredientes para ${escapeHtml(activeStoreFilter)} en el menú actual.</div>`;
  }

  function openShoppingModal() {
    if (!shoppingModal) return;
    activeStoreFilter = "all";
    document.querySelectorAll("#store-tabs .store-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.store === "all");
    });
    renderShoppingList();
    shoppingModal.classList.add("open");
  }

  document.querySelectorAll("#store-tabs .store-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeStoreFilter = tab.dataset.store || "all";
      document.querySelectorAll("#store-tabs .store-tab").forEach((b) => {
        b.classList.toggle("active", b === tab);
      });
      renderShoppingList();
    });
  });

  const btnOpenShopping = document.getElementById("btn-open-shopping");
  const btnCloseShopping = document.getElementById("btn-close-shopping");
  const btnCopyShopping = document.getElementById("btn-copy-shopping");
  if (btnOpenShopping) btnOpenShopping.addEventListener("click", openShoppingModal);
  if (btnCloseShopping) btnCloseShopping.addEventListener("click", () => shoppingModal.classList.remove("open"));
  if (shoppingModal) {
    shoppingModal.addEventListener("click", (e) => {
      if (e.target === shoppingModal) shoppingModal.classList.remove("open");
    });
  }
  if (btnCopyShopping) {
    btnCopyShopping.addEventListener("click", async () => {
      const items = buildWeeklyShoppingItems();
      const d1 = items.filter((i) => i.store === "D1");
      const jumbo = items.filter((i) => i.store === "Jumbo");
      const sections = [];
      if (d1.length) sections.push("D1:\n" + d1.map((it) => `- ${it.name} (${it.times}x)`).join("\n"));
      if (jumbo.length) sections.push("Jumbo:\n" + jumbo.map((it) => `- ${it.name} (${it.times}x)`).join("\n"));
      const text = "Lista de compras semanal (BuffApp · Bogotá):\n\n" + sections.join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        showToast("Lista D1 y Jumbo copiada");
      } catch (_) {
        showToast("No se pudo copiar automáticamente", "error");
      }
    });
  }

  /* Integración opcional con Ollama local */
  async function initOllamaFeature() {
    if (!window.BuffBridge) return;
    const info = await window.BuffBridge.detectOllama();
    const bar = document.getElementById("ollama-bar");
    const modelLabel = document.getElementById("ollama-model-label");
    if (info.available && bar) {
      bar.classList.add("active");
      if (modelLabel) modelLabel.textContent = info.model;
    }
  }

  const ollamaBtn = document.getElementById("btn-ollama-suggest");
  if (ollamaBtn) {
    ollamaBtn.addEventListener("click", async () => {
      const output = document.getElementById("ollama-output");
      if (!output || !window.BuffBridge) return;
      ollamaBtn.disabled = true;
      const origText = ollamaBtn.textContent;
      ollamaBtn.textContent = "Pensando...";
      output.classList.add("show");
      output.textContent = "Consultando modelo local en Ollama...";

      try {
        const lunchSlot = MEAL_SLOTS.find((s) => s.id === "almuerzo") || MEAL_SLOTS[0];
        const dayLog = ensureMealDay(currentMealDate);
        const curOpt = lunchSlot.options[(dayLog.options[lunchSlot.id] ?? 0) % lunchSlot.options.length];
        const suggestion = await window.BuffBridge.suggestGrilledVariation(lunchSlot.title, curOpt.name);
        output.textContent = suggestion || "Sin respuesta del modelo local.";
      } catch (err) {
        output.textContent = `No se pudo generar sugerencia: ${err.message}`;
      } finally {
        ollamaBtn.disabled = false;
        ollamaBtn.textContent = origText;
      }
    });
  }

  /* ========================================================================
     8. MÓDULO 3: PROGRESO, APPLE WATCH, BARRA +15 KG Y GRÁFICA CANVAS
     ======================================================================== */
  function getSortedWeights() {
    return [...pesoHistorial].sort(
      (a, b) => String(a.date).localeCompare(String(b.date)) || (a.ts || 0) - (b.ts || 0)
    );
  }

  function computeMovingAverage(sorted) {
    return sorted.map((entry, idx) => {
      const curTime = parseDateKey(entry.date).getTime();
      const windowItems = [];
      for (let j = idx; j >= 0; j--) {
        const t = parseDateKey(sorted[j].date).getTime();
        if ((curTime - t) / 86400000 <= 6.01) {
          windowItems.push(sorted[j].weight);
        } else {
          break;
        }
      }
      const avg = windowItems.reduce((s, v) => s + v, 0) / windowItems.length;
      return Number(avg.toFixed(2));
    });
  }

  function renderProgressModule() {
    const sorted = getSortedWeights();
    const movingAvgs = computeMovingAverage(sorted);
    const startW = sorted.length ? sorted[0].weight : null;
    const curW = sorted.length ? sorted[sorted.length - 1].weight : null;
    const curAvg = movingAvgs.length ? movingAvgs[movingAvgs.length - 1] : null;
    const goalGain = Number(config.targets.gainKg) || 15;
    const targetW = startW !== null ? startW + goalGain : null;
    const gained = startW !== null && curW !== null ? curW - startW : 0;
    const remaining = targetW !== null && curW !== null ? Math.max(0, targetW - curW) : goalGain;
    const goalPct = startW !== null ? Math.max(0, Math.min(100, Math.round((gained / goalGain) * 100))) : 0;

    document.getElementById("kpi-grid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Peso actual</div>
        <div class="kpi-value tabular">${curW !== null ? `${curW.toFixed(1)} kg` : "—"}</div>
        <div class="kpi-sub tabular">${startW !== null ? `Inicial: ${startW.toFixed(1)} kg` : "Registra tu primer peso"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Ganancia acumulada</div>
        <div class="kpi-value accent tabular">${startW !== null ? `${gained >= 0 ? "+" : ""}${gained.toFixed(1)} kg` : "—"}</div>
        <div class="kpi-sub tabular">Meta: +${goalGain} kg (${targetW !== null ? targetW.toFixed(1) + " kg" : "—"})</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Promedio móvil</div>
        <div class="kpi-value tabular" style="color:#7dd3fc;">${curAvg !== null ? `${curAvg.toFixed(1)} kg` : "—"}</div>
        <div class="kpi-sub tabular">${startW !== null ? `Faltan ${remaining.toFixed(1)} kg` : "Últimos 7 días"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Sesiones guardadas</div>
        <div class="kpi-value tabular">${rutinasLog.history.length}</div>
        <div class="kpi-sub">Entrenos en casa</div>
      </div>
    `;

    // Barra visual de progreso hacia +15 kg
    document.getElementById("goal-progress-text").textContent = startW !== null
      ? `${gained >= 0 ? "+" : ""}${gained.toFixed(1)} / +${goalGain} kg (${goalPct}%)`
      : `0.0 / +${goalGain} kg (0%)`;
    document.getElementById("goal-progress-bar").style.width = `${goalPct}%`;
    document.getElementById("goal-progress-sub").textContent = startW !== null
      ? `Inicio ${startW.toFixed(1)} kg → Meta ${targetW.toFixed(1)} kg`
      : "Registra tu peso inicial para activar la barra de progreso.";

    // Racha y resumen semanal (js/calendar.js)
    const streakCard = document.getElementById("streak-card");
    const watchMap = safeReadJSON(KEYS.WATCH, {});
    if (streakCard && window.BuffCalendar) {
      const streak = window.BuffCalendar.computeStreak(rutinasLog.history, comidasHoy, watchMap);
      const week = window.BuffCalendar.getWeeklySummary(rutinasLog.history, comidasHoy, watchMap);
      streakCard.innerHTML = `
        <div class="streak-strip">
          <div class="streak-item">
            <div class="streak-label">Racha actual</div>
            <div class="streak-val accent tabular">${streak.current} ${streak.current === 1 ? "día" : "días"}</div>
          </div>
          <div class="streak-item">
            <div class="streak-label">Mejor racha</div>
            <div class="streak-val tabular">${streak.best} d</div>
          </div>
          <div class="streak-item">
            <div class="streak-label">Entrenos (sem)</div>
            <div class="streak-val tabular">${week.workouts}/4</div>
          </div>
          <div class="streak-item">
            <div class="streak-label">Días activos</div>
            <div class="streak-val tabular">${week.activeDays}/7</div>
          </div>
        </div>
      `;
    }

    // Tarjeta Apple Watch SE 3 + Signos Vitales
    if (window.BuffBridge) {
      const watchCardEl = document.getElementById("watch-card");
      window.BuffBridge.renderWatchCard(watchCardEl, config.targets.kcal);
      const openVitBtn = watchCardEl.querySelector('[data-action="open-vitals-modal"]');
      if (openVitBtn) openVitBtn.addEventListener("click", openVitalsModal);
      const copyShortcutBtn = watchCardEl.querySelector('[data-action="copy-shortcut-url"]');
      if (copyShortcutBtn) copyShortcutBtn.addEventListener("click", copyShortcutUrl);
    }

    // Calendario mensual interactivo (js/calendar.js)
    if (window.BuffCalendar) {
      window.BuffCalendar.renderCalendar(
        document.getElementById("calendar-container"),
        document.getElementById("calendar-detail"),
        {
          rutinasHistory: rutinasLog.history,
          comidasMap: comidasHoy,
          pesoHistorial,
          watchMap,
          mealSlots: MEAL_SLOTS
        }
      );
    }

    // Récords Personales (PRs)
    const prList = document.getElementById("pr-list");
    const prBadge = document.getElementById("pr-count-badge");
    const prEntries = Object.values(rutinasLog.prs || {}).sort((a, b) => Number(b.kg) - Number(a.kg));
    if (prBadge) prBadge.textContent = `${prEntries.length} ${prEntries.length === 1 ? "PR" : "PRs"}`;
    if (prList) {
      if (!prEntries.length) {
        prList.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:12px;">Guarda una sesión con pesos en Rutina para registrar tus PRs automáticamente.</div>`;
      } else {
        prList.innerHTML = prEntries.map((pr) => `
          <div class="pr-item">
            <div style="min-width:0;">
              <div class="pr-name">${escapeHtml(pr.name)}</div>
              <div style="font-size:10.5px;color:var(--text-muted);">${escapeHtml(formatHumanDate(pr.date))}</div>
            </div>
            <div class="pr-val tabular">${Number(pr.kg)} kg</div>
          </div>
        `).join("");
      }
    }

    const dateInput = document.getElementById("input-weight-date");
    if (dateInput && !dateInput.value) dateInput.value = todayKey();

    // Historial de pesos
    document.getElementById("weight-count-subtitle").textContent =
      `${sorted.length} ${sorted.length === 1 ? "registro guardado" : "registros guardados"} localmente`;
    const wList = document.getElementById("weight-history-list");
    if (!sorted.length) {
      wList.innerHTML = `<div class="empty-state">Aún no hay registros de peso. Ingresa tu peso arriba o sincroniza con Apple Watch SE 3.</div>`;
    } else {
      wList.innerHTML = [...sorted].reverse().map((entry) => `
        <div class="history-item">
          <div class="history-item-main" style="min-width:0;">
            <div>
              <strong class="tabular">${Number(entry.weight).toFixed(1)} kg</strong>
              <span class="h-date">${escapeHtml(formatHumanDate(entry.date))}</span>
              ${entry.source === "apple_watch" ? `<span class="badge badge-rose" style="margin-left:6px;padding:1px 6px;font-size:10px;">Watch SE 3</span>` : ""}
            </div>
            ${entry.note ? `<div class="history-item-note">${escapeHtml(entry.note)}</div>` : ""}
          </div>
          <button type="button" class="delete-btn" data-del-weight="${escapeHtml(entry.id)}" title="Eliminar registro">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
          </button>
        </div>
      `).join("");

      wList.querySelectorAll("[data-del-weight]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.delWeight;
          pesoHistorial = pesoHistorial.filter((e) => e.id !== id);
          savePesos();
          renderProgressModule();
          drawWeightChart();
          showToast("Registro eliminado");
        });
      });
    }

    // Historial de entrenos
    const wsList = document.getElementById("workout-history-list");
    if (!rutinasLog.history.length) {
      wsList.innerHTML = `<div class="empty-state">Cuando guardes una sesión en Rutina, verás tu progreso aquí.</div>`;
    } else {
      wsList.innerHTML = rutinasLog.history.slice(0, 12).map((ws) => `
        <div class="history-item">
          <div class="history-item-main" style="min-width:0;">
            <div>
              <strong>${escapeHtml(ws.dayName)}</strong>
              <span class="h-date">${escapeHtml(formatHumanDate(ws.date))}</span>
            </div>
            <div class="history-item-note tabular">
              ${ws.completed}/${ws.total} ejercicios · ${(ws.weightsLogged || []).length} pesos guardados
            </div>
          </div>
          <span class="badge badge-accent tabular">${ws.total ? Math.round((ws.completed / ws.total) * 100) : 0}%</span>
        </div>
      `).join("");
    }
  }

  function getCSSVar(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }

  function drawWeightChart() {
    const canvas = document.getElementById("weightChart");
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const accent = getCSSVar("--accent", "#4ade80");
    const accentRgb = getCSSVar("--accent-rgb", "74, 222, 128");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const pad = { top: 24, right: 20, bottom: 32, left: 48 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    ctx.clearRect(0, 0, W, H);
    chartPointsCache = [];

    const sorted = getSortedWeights();
    if (!sorted.length) {
      ctx.fillStyle = "#667085";
      ctx.font = "500 13px -apple-system, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Registra tu primer peso para visualizar tu evolución (+15 kg)", W / 2, H / 2);
      return;
    }

    const movingAvgs = computeMovingAverage(sorted);
    const startW = sorted[0].weight;
    const targetW = startW + (Number(config.targets.gainKg) || 15);
    const vals = sorted.map((e) => e.weight).concat(movingAvgs);

    let minY = Math.min(...vals);
    let maxY = Math.max(...vals);
    if (chartMode === "goal") {
      maxY = Math.max(maxY, targetW);
      minY = Math.min(minY, startW - 1);
      const span = Math.max(4, maxY - minY);
      minY -= span * 0.08;
      maxY += span * 0.1;
    } else {
      const span = Math.max(2, maxY - minY);
      minY -= span * 0.35;
      maxY += span * 0.35;
    }

    const yToPx = (v) => pad.top + ((maxY - v) / (maxY - minY)) * plotH;
    const xToPx = (i) => sorted.length === 1
      ? pad.left + plotW / 2
      : pad.left + (i / (sorted.length - 1)) * plotW;

    // Líneas guía
    ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
    ctx.lineWidth = 1;
    ctx.font = "500 11px -apple-system, Segoe UI, sans-serif";
    ctx.fillStyle = "#7a8496";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    for (let i = 0; i <= 4; i++) {
      const val = minY + ((maxY - minY) / 4) * i;
      const y = yToPx(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();
      ctx.fillText(val.toFixed(1), pad.left - 8, y);
    }

    // Línea de meta (+15 kg)
    if (targetW >= minY && targetW <= maxY) {
      const ty = yToPx(targetW);
      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.78)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(pad.left, ty);
      ctx.lineTo(W - pad.right, ty);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#fbbf24";
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.font = "600 10.5px -apple-system, Segoe UI, sans-serif";
      ctx.fillText(`Meta ${targetW.toFixed(1)} kg`, W - pad.right, ty - 4);
    }

    // Relleno degradado bajo la curva
    if (sorted.length > 1) {
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, `rgba(${accentRgb}, 0.28)`);
      grad.addColorStop(1, `rgba(${accentRgb}, 0.0)`);

      ctx.beginPath();
      ctx.moveTo(xToPx(0), pad.top + plotH);
      sorted.forEach((e, i) => ctx.lineTo(xToPx(i), yToPx(e.weight)));
      ctx.lineTo(xToPx(sorted.length - 1), pad.top + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Promedio móvil
    if (sorted.length > 1) {
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.88)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      movingAvgs.forEach((avg, i) => {
        const x = xToPx(i), y = yToPx(avg);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Curva real de peso
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    sorted.forEach((e, i) => {
      const x = xToPx(i), y = yToPx(e.weight);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Puntos
    sorted.forEach((e, i) => {
      const x = xToPx(i), y = yToPx(e.weight);
      ctx.beginPath();
      ctx.arc(x, y, sorted.length === 1 ? 6 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#0b0e14";
      ctx.stroke();

      chartPointsCache.push({ x, y, date: e.date, weight: e.weight, avg: movingAvgs[i] });
    });

    // Etiquetas eje X
    ctx.fillStyle = "#7a8496";
    ctx.font = "500 10.5px -apple-system, Segoe UI, sans-serif";
    ctx.textBaseline = "top";
    const idxs = sorted.length === 1
      ? [0]
      : sorted.length === 2
        ? [0, 1]
        : [0, Math.floor((sorted.length - 1) / 2), sorted.length - 1];

    idxs.forEach((idx) => {
      const x = xToPx(idx);
      ctx.textAlign = idx === 0 && sorted.length > 1 ? "left" : (idx === sorted.length - 1 && sorted.length > 1 ? "right" : "center");
      const txt = parseDateKey(sorted[idx].date).toLocaleDateString("es-CO", { day: "numeric", month: "short" });
      ctx.fillText(txt, x, pad.top + plotH + 9);
    });
  }

  // Tooltip interactivo
  const weightCanvas = document.getElementById("weightChart");
  const chartTooltip = document.getElementById("chart-tooltip");
  function handleChartPointer(clientX) {
    if (!chartPointsCache.length) return;
    const rect = weightCanvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    let nearest = chartPointsCache[0];
    let minDist = Math.abs(mx - nearest.x);
    for (const p of chartPointsCache) {
      const d = Math.abs(mx - p.x);
      if (d < minDist) { minDist = d; nearest = p; }
    }
    chartTooltip.innerHTML = `
      <div style="font-weight:700;color:var(--accent);">${Number(nearest.weight).toFixed(1)} kg</div>
      <div style="color:#7dd3fc;">Prom. móvil: ${Number(nearest.avg).toFixed(1)} kg</div>
      <div style="color:#9aa4b8;">${escapeHtml(formatHumanDate(nearest.date))}</div>
    `;
    const left = Math.max(8, Math.min(rect.width - 140, nearest.x - 62));
    const top = Math.max(8, nearest.y - 68);
    chartTooltip.style.left = `${left}px`;
    chartTooltip.style.top = `${top}px`;
    chartTooltip.style.opacity = "1";
  }

  weightCanvas.addEventListener("mousemove", (e) => handleChartPointer(e.clientX));
  weightCanvas.addEventListener("touchstart", (e) => { if (e.touches[0]) handleChartPointer(e.touches[0].clientX); }, { passive: true });
  weightCanvas.addEventListener("touchmove", (e) => { if (e.touches[0]) handleChartPointer(e.touches[0].clientX); }, { passive: true });
  weightCanvas.addEventListener("mouseleave", () => { chartTooltip.style.opacity = "0"; });

  document.querySelectorAll("#chart-scale-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      chartMode = btn.dataset.mode;
      document.querySelectorAll("#chart-scale-toggle button").forEach((b) => b.classList.toggle("active", b === btn));
      drawWeightChart();
    });
  });

  window.addEventListener("resize", () => {
    if (document.getElementById("tab-progress").classList.contains("active")) {
      drawWeightChart();
    }
  });

  // Pills de sensación rápida
  document.querySelectorAll(".feeling-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const tag = pill.dataset.tag;
      if (selectedFeeling === tag) {
        selectedFeeling = "";
        pill.classList.remove("active");
      } else {
        selectedFeeling = tag;
        document.querySelectorAll(".feeling-pill").forEach((p) => p.classList.toggle("active", p === pill));
      }
    });
  });

  // Formulario de registro de peso
  document.getElementById("weight-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const rawW = document.getElementById("input-weight-kg").value.replace(",", ".");
    const weight = parseFloat(rawW);
    const date = document.getElementById("input-weight-date").value || todayKey();
    const noteText = document.getElementById("input-weight-notes").value.trim();

    if (!Number.isFinite(weight) || weight < 25 || weight > 250) {
      showToast("Ingresa un peso válido entre 25 y 250 kg", "error");
      return;
    }

    const fullNote = [selectedFeeling, noteText].filter(Boolean).join(" · ");
    pesoHistorial.push({
      id: `w_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      date,
      weight: Number(weight.toFixed(1)),
      note: fullNote,
      source: "manual",
      ts: Date.now()
    });

    savePesos();
    document.getElementById("input-weight-kg").value = "";
    document.getElementById("input-weight-notes").value = "";
    selectedFeeling = "";
    document.querySelectorAll(".feeling-pill").forEach((p) => p.classList.remove("active"));
    renderProgressModule();
    drawWeightChart();
    showToast(`Peso registrado: ${weight.toFixed(1)} kg`);
  });

  /* ========================================================================
     9. MODAL DE CONFIGURACIÓN + EXPORTAR / IMPORTAR RESPALDO JSON
     ======================================================================== */
  const modal = document.getElementById("settings-modal");
  function openModal() {
    document.getElementById("meta-kcal").value = config.targets.kcal;
    document.getElementById("meta-prot").value = config.targets.protein;
    document.getElementById("meta-gain").value = config.targets.gainKg;
    if (window.BuffSync) {
      const sc = window.BuffSync.getConfig();
      const tokenEl = document.getElementById("sync-token");
      const gistEl = document.getElementById("sync-gist-id");
      const autoEl = document.getElementById("sync-auto-toggle");
      if (tokenEl) tokenEl.value = sc.token || "";
      if (gistEl) gistEl.value = sc.gistId || "";
      if (autoEl) autoEl.checked = sc.autoSync !== false;
      updateSyncUI(window.BuffSync.getStatus(), false);
    }
    renderAccentSwatches();
    modal.classList.add("open");
  }
  function closeModal() { modal.classList.remove("open"); }

  document.getElementById("btn-open-settings").addEventListener("click", openModal);
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.getElementById("btn-save-targets").addEventListener("click", () => {
    const k = parseInt(document.getElementById("meta-kcal").value, 10);
    const p = parseInt(document.getElementById("meta-prot").value, 10);
    const g = parseFloat(document.getElementById("meta-gain").value);
    if (!Number.isFinite(k) || k < 1200 || !Number.isFinite(p) || p < 40 || !Number.isFinite(g) || g < 1) {
      showToast("Verifica que los valores de meta sean válidos", "error");
      return;
    }
    config.targets = { kcal: k, protein: p, gainKg: g };
    saveConfig();
    closeModal();
    renderMealsModule();
    renderProgressModule();
    drawWeightChart();
    showToast("Metas actualizadas");
  });

  function exportJSON() {
    const payload = {
      app: "BuffApp",
      version: 2,
      exportedAt: new Date().toISOString(),
      rutinas_log: rutinasLog,
      comidas_hoy: comidasHoy,
      peso_historial: pesoHistorial,
      watch_metrics: safeReadJSON(KEYS.WATCH, {}),
      buffapp_config: config
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `buffapp-respaldo-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Respaldo JSON exportado");
  }

  const fileInput = document.getElementById("json-file-input");
  function triggerImport() {
    fileInput.value = "";
    fileInput.click();
  }

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object") throw new Error("Formato inválido");

        // Soporte BuffApp v2
        if (parsed.rutinas_log || parsed.comidas_hoy || parsed.peso_historial || parsed.watch_metrics) {
          if (parsed.rutinas_log) {
            rutinasLog = { ...defaultRutinasLog(), ...parsed.rutinas_log };
            saveRutinas();
          }
          if (parsed.comidas_hoy) {
            comidasHoy = parsed.comidas_hoy;
            saveComidas();
          }
          if (Array.isArray(parsed.peso_historial)) {
            pesoHistorial = parsed.peso_historial;
            savePesos();
          }
          if (parsed.watch_metrics && typeof parsed.watch_metrics === "object") {
            safeWriteJSON(KEYS.WATCH, parsed.watch_metrics);
          }
          if (parsed.buffapp_config && typeof parsed.buffapp_config === "object") {
            config = {
              ...defaultConfig(),
              ...parsed.buffapp_config,
              equipment: { ...defaultConfig().equipment, ...(parsed.buffapp_config.equipment || {}) },
              targets: { ...defaultConfig().targets, ...(parsed.buffapp_config.targets || {}) }
            };
            saveConfig();
            applyAccent(config.accent);
          }
        } else if (parsed.data && typeof parsed.data === "object") {
          // Migración desde respaldo anterior PulsoFit v1
          const d = parsed.data;
          if (Array.isArray(d.weightEntries)) {
            pesoHistorial = d.weightEntries;
            savePesos();
          }
          if (Array.isArray(d.workoutHistory)) {
            rutinasLog.history = d.workoutHistory;
          }
          if (d.previousWeights) rutinasLog.previousWeights = d.previousWeights;
          saveRutinas();
          if (d.mealLogs) {
            comidasHoy = d.mealLogs;
            saveComidas();
          }
          if (d.targets) {
            config.targets = { ...defaultConfig().targets, ...d.targets };
            saveConfig();
          }
        } else {
          throw new Error("Sin datos compatibles");
        }

        renderWorkoutModule();
        renderMealsModule();
        renderProgressModule();
        drawWeightChart();
        closeModal();
        showToast("Respaldo JSON importado con éxito");
      } catch (_) {
        showToast("Archivo JSON no válido", "error");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-export-quick").addEventListener("click", exportJSON);
  document.getElementById("btn-export-modal").addEventListener("click", exportJSON);
  document.getElementById("btn-export-progress").addEventListener("click", exportJSON);
  document.getElementById("btn-import-modal").addEventListener("click", triggerImport);
  document.getElementById("btn-import-progress").addEventListener("click", triggerImport);

  document.getElementById("btn-wipe-data").addEventListener("click", () => {
    if (!confirm("¿Seguro que deseas borrar todos los registros locales de BuffApp?")) return;
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    config = defaultConfig();
    rutinasLog = defaultRutinasLog();
    comidasHoy = {};
    pesoHistorial = [];
    applyAccent(config.accent);
    renderWorkoutModule();
    renderMealsModule();
    renderProgressModule();
    drawWeightChart();
    closeModal();
    showToast("Datos restablecidos");
  });

  /* Modal de registro manual de Signos Vitales / Apple Watch */
  const vitalsModal = document.getElementById("vitals-modal");
  function openVitalsModal() {
    if (!vitalsModal || !window.BuffBridge) return;
    const today = window.BuffBridge.getTodayWatchMetrics();
    document.getElementById("vit-kcal").value = today.kcal || "";
    document.getElementById("vit-min").value = today.min || "";
    document.getElementById("vit-fc").value = today.fc ?? "";
    document.getElementById("vit-hrv").value = today.hrv ?? "";
    document.getElementById("vit-spo2").value = today.spo2 ?? "";
    document.getElementById("vit-sueno").value = today.sueno ?? "";
    document.getElementById("vit-pasos").value = today.pasos ?? "";
    vitalsModal.classList.add("open");
  }
  function closeVitalsModal() {
    if (vitalsModal) vitalsModal.classList.remove("open");
  }
  const btnCloseVitals = document.getElementById("btn-close-vitals");
  if (btnCloseVitals) btnCloseVitals.addEventListener("click", closeVitalsModal);
  if (vitalsModal) {
    vitalsModal.addEventListener("click", (e) => {
      if (e.target === vitalsModal) closeVitalsModal();
    });
  }

  const btnVitParse = document.getElementById("btn-vit-parse");
  if (btnVitParse) {
    btnVitParse.addEventListener("click", () => {
      if (!window.BuffBridge) return;
      const raw = document.getElementById("vit-quick-text").value;
      const parsed = window.BuffBridge.parseQuickWatchText(raw);
      const keys = Object.keys(parsed);
      if (!keys.length) {
        showToast("No se detectaron valores válidos en el texto", "error");
        return;
      }
      if (parsed.kcal !== undefined) document.getElementById("vit-kcal").value = parsed.kcal;
      if (parsed.min !== undefined) document.getElementById("vit-min").value = parsed.min;
      if (parsed.fc !== undefined) document.getElementById("vit-fc").value = parsed.fc;
      if (parsed.hrv !== undefined) document.getElementById("vit-hrv").value = parsed.hrv;
      if (parsed.spo2 !== undefined) document.getElementById("vit-spo2").value = parsed.spo2;
      if (parsed.sueno !== undefined) document.getElementById("vit-sueno").value = parsed.sueno;
      if (parsed.pasos !== undefined) document.getElementById("vit-pasos").value = parsed.pasos;
      showToast(`Detectados ${keys.length} dato${keys.length > 1 ? "s" : ""}. Pulsa Guardar.`);
    });
  }

  const vitalsForm = document.getElementById("vitals-form");
  if (vitalsForm) {
    vitalsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!window.BuffBridge) return;
      window.BuffBridge.saveManualVitals(todayKey(), {
        kcal: document.getElementById("vit-kcal").value,
        min: document.getElementById("vit-min").value,
        fc: document.getElementById("vit-fc").value,
        hrv: document.getElementById("vit-hrv").value,
        spo2: document.getElementById("vit-spo2").value,
        sueno: document.getElementById("vit-sueno").value,
        pasos: document.getElementById("vit-pasos").value
      });
      if (window.BuffSync) window.BuffSync.schedulePush();
      closeVitalsModal();
      renderProgressModule();
      renderMealsModule();
      showToast("Signos vitales guardados");
    });
  }

  async function copyShortcutUrl() {
    const base = window.location.origin + window.location.pathname;
    const url = `${base}?kcal=450&peso=62.4&min=45&fc=62&hrv=58&spo2=98&sueno=7.5&pasos=8200`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("URL de Atajo iOS copiada");
    } catch (_) {
      showToast("No se pudo copiar la URL", "error");
    }
  }

  /* ========================================================================
     10. SINCRONIZACIÓN NUBE (GITHUB GIST PRIVADO)
     ======================================================================== */
  function reloadAllFromStorage() {
    config = { ...defaultConfig(), ...safeReadJSON(KEYS.CONFIG, {}) };
    config.equipment = { ...defaultConfig().equipment, ...(config.equipment || {}) };
    config.targets = { ...defaultConfig().targets, ...(config.targets || {}) };

    rutinasLog = { ...defaultRutinasLog(), ...safeReadJSON(KEYS.RUTINAS, {}) };
    rutinasLog.completedByDay = rutinasLog.completedByDay || {};
    rutinasLog.draftWeights = rutinasLog.draftWeights || {};
    rutinasLog.previousWeights = rutinasLog.previousWeights || {};
    rutinasLog.history = Array.isArray(rutinasLog.history) ? rutinasLog.history : [];

    comidasHoy = safeReadJSON(KEYS.COMIDAS, {});
    const freshWeights = safeReadJSON(KEYS.PESO, []);
    pesoHistorial = Array.isArray(freshWeights) ? freshWeights : [];

    // Sincronizar día sugerido si llegó un historial más reciente desde la nube
    if (rutinasLog.history.length > 0) {
      config.selectedDayId = getSuggestedNextDayId();
    }

    applyAccent(config.accent);
    renderWorkoutModule();
    renderMealsModule();
    renderProgressModule();
    if (document.getElementById("tab-progress").classList.contains("active")) {
      drawWeightChart();
    }
  }

  function updateSyncUI(text, isError = false) {
    const linked = window.BuffSync ? window.BuffSync.isLinked() : false;
    const statusEl = document.getElementById("sync-status-text");
    const badgeEl = document.getElementById("sync-badge");
    const dotEl = document.getElementById("top-sync-dot");

    if (statusEl) statusEl.textContent = text || (linked ? "Vinculado" : "Sin vincular");
    if (badgeEl) {
      badgeEl.textContent = isError ? "Error" : linked ? "Vinculado" : "Offline";
      badgeEl.className = "badge " + (isError ? "badge-danger" : linked ? "badge-accent" : "");
    }
    if (dotEl) {
      dotEl.className = "sync-dot " + (isError ? "error" : linked ? "online" : "");
    }
  }

  const btnSyncQuick = document.getElementById("btn-sync-quick");
  if (btnSyncQuick) {
    btnSyncQuick.addEventListener("click", () => {
      if (!window.BuffSync || !window.BuffSync.isLinked()) {
        openModal();
        showToast("Configura tu token y Gist ID para activar la nube");
        return;
      }
      window.BuffSync.syncNow({ silent: false });
    });
  }

  const btnSyncConnect = document.getElementById("btn-sync-connect");
  if (btnSyncConnect) {
    btnSyncConnect.addEventListener("click", async () => {
      if (!window.BuffSync) return;
      const token = (document.getElementById("sync-token").value || "").trim();
      const gistId = (document.getElementById("sync-gist-id").value || "").trim();
      const autoSync = !!document.getElementById("sync-auto-toggle").checked;

      if (!token) {
        showToast("Ingresa tu token de GitHub (permiso gist)", "error");
        return;
      }

      btnSyncConnect.disabled = true;
      try {
        if (!gistId) {
          const created = await window.BuffSync.createPrivateGist(token);
          document.getElementById("sync-gist-id").value = created.gistId;
          window.BuffSync.saveConfig({ token, gistId: created.gistId, autoSync });
          showToast("Nube creada. Copia el Gist ID para usarlo en tu otro dispositivo.");
        } else {
          window.BuffSync.saveConfig({ token, gistId, autoSync });
          await window.BuffSync.syncNow({ silent: false });
        }
      } catch (err) {
        updateSyncUI(err.message, true);
        showToast(err.message || "No se pudo vincular", "error");
      } finally {
        btnSyncConnect.disabled = false;
      }
    });
  }

  const btnSyncPull = document.getElementById("btn-sync-pull");
  if (btnSyncPull) {
    btnSyncPull.addEventListener("click", () => {
      if (window.BuffSync) window.BuffSync.syncNow({ forceDirection: "pull", silent: false });
    });
  }

  const btnSyncPush = document.getElementById("btn-sync-push");
  if (btnSyncPush) {
    btnSyncPush.addEventListener("click", () => {
      if (window.BuffSync) window.BuffSync.syncNow({ forceDirection: "push", silent: false });
    });
  }

  const btnSyncDisconnect = document.getElementById("btn-sync-disconnect");
  if (btnSyncDisconnect) {
    btnSyncDisconnect.addEventListener("click", () => {
      if (!window.BuffSync) return;
      window.BuffSync.disconnect();
      document.getElementById("sync-token").value = "";
      document.getElementById("sync-gist-id").value = "";
      showToast("Nube desvinculada de este dispositivo");
    });
  }

  const syncAutoToggle = document.getElementById("sync-auto-toggle");
  if (syncAutoToggle) {
    syncAutoToggle.addEventListener("change", () => {
      if (!window.BuffSync) return;
      const sc = window.BuffSync.getConfig();
      window.BuffSync.saveConfig({ ...sc, autoSync: syncAutoToggle.checked });
    });
  }

  /* ========================================================================
     11. REGISTRO SERVICE WORKER (100% OFFLINE)
     ======================================================================== */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* silenciar en entornos sin HTTPS/localhost */
      });
    });
  }

  /* ========================================================================
     12. INICIALIZACIÓN
     ======================================================================== */
  applyAccent(config.accent);

  // Procesar parámetros del Atajo iOS / Apple Watch SE 3 antes de renderizar
  let hadWatchUrlSync = false;
  if (window.BuffBridge) {
    const syncRes = window.BuffBridge.processUrlSync();
    if (syncRes && syncRes.synced) {
      hadWatchUrlSync = true;
      reloadPesosFromStorage();
      setTimeout(() => showToast(syncRes.message || "Sincronizado con Apple Watch SE 3"), 250);
    }
  }

  // Seleccionar automáticamente el día que toca según el último registro guardado
  if (Array.isArray(rutinasLog.history) && rutinasLog.history.length > 0) {
    config.selectedDayId = getSuggestedNextDayId();
  }

  document.getElementById("input-weight-date").value = todayKey();
  renderAllowedFoods();
  renderWorkoutModule();
  renderMealsModule();
  renderProgressModule();
  initOllamaFeature();

  if (window.BuffSync) {
    window.BuffSync.init(
      {
        onDataPulled: reloadAllFromStorage,
        onStatusChange: updateSyncUI,
        onToast: showToast
      },
      { skipInitialAutoSync: hadWatchUrlSync }
    );
    // Si llegaron datos del Watch por URL, fusionar y subir DE INMEDIATO a GitHub Gist
    if (hadWatchUrlSync) {
      window.BuffSync.syncAfterWatchImport();
    }
  }
})();
