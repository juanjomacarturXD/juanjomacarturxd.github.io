/* ==========================================================================
   BuffApp · Calendario mensual, rachas y detalle diario (js/calendar.js)
   100% offline · Sin dependencias externas
   ========================================================================== */

(function (global) {
  "use strict";

  const STYLE_ID = "buff-calendar-styles";
  const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

  let state = {
    viewYear: new Date().getFullYear(),
    viewMonth: new Date().getMonth(),
    selectedDate: todayKey()
  };

  /* ------------------------------------------------------------------------
     Utilidades de fecha y seguridad
     ------------------------------------------------------------------------ */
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
    const parts = String(key || "").split("-").map(Number);
    return new Date(parts[0] || 2025, (parts[1] || 1) - 1, parts[2] || 1);
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function capitalize(str) {
    const s = String(str || "");
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function formatMonthYear(year, month) {
    const d = new Date(year, month, 1);
    return capitalize(d.toLocaleDateString("es-CO", { month: "long", year: "numeric" }));
  }

  function formatFullDate(dateKey) {
    const d = parseDateKey(dateKey);
    return capitalize(
      d.toLocaleDateString("es-CO", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    );
  }

  function hasValidNumber(val) {
    if (val === null || val === undefined || val === "") return false;
    const n = Number(val);
    return Number.isFinite(n) && n > 0;
  }

  function getWatchHr(entry) {
    if (!entry) return null;
    if (hasValidNumber(entry.fc)) return Number(entry.fc);
    if (hasValidNumber(entry.rhr)) return Number(entry.rhr);
    return null;
  }

  function hasWatchData(entry) {
    if (!entry || typeof entry !== "object") return false;
    return (
      hasValidNumber(entry.kcal) ||
      hasValidNumber(entry.min) ||
      getWatchHr(entry) !== null ||
      hasValidNumber(entry.hrv) ||
      hasValidNumber(entry.spo2) ||
      hasValidNumber(entry.sueno) ||
      hasValidNumber(entry.pasos)
    );
  }

  function resolveMealSlots(ctx) {
    if (ctx && Array.isArray(ctx.mealSlots) && ctx.mealSlots.length) {
      return ctx.mealSlots;
    }
    if (global.BuffData && Array.isArray(global.BuffData.MEAL_SLOTS)) {
      return global.BuffData.MEAL_SLOTS;
    }
    return [];
  }

  function getNutritionSummary(dateKey, comidasMap, mealSlots) {
    const map = comidasMap && typeof comidasMap === "object" ? comidasMap : {};
    const log = map[dateKey];
    const slots = Array.isArray(mealSlots) ? mealSlots : [];
    const totalSlots = slots.length || 5;

    if (!log || typeof log !== "object") {
      return {
        doneCount: 0,
        totalSlots,
        kcal: 0,
        prot: 0,
        aguaMl: 0,
        hasNutritionDot: false,
        hasAnyData: false
      };
    }

    const doneObj = log.done && typeof log.done === "object" ? log.done : {};
    const optionsObj = log.options && typeof log.options === "object" ? log.options : {};

    let doneCount = 0;
    let kcal = 0;
    let prot = 0;

    if (slots.length > 0) {
      slots.forEach((slot) => {
        if (doneObj[slot.id]) {
          doneCount++;
          const opts = Array.isArray(slot.options) ? slot.options : [];
          if (opts.length > 0) {
            const idx = (Number(optionsObj[slot.id]) || 0) % opts.length;
            const opt = opts[idx >= 0 ? idx : 0];
            if (opt) {
              kcal += Number(opt.kcal) || 0;
              prot += Number(opt.prot) || 0;
            }
          }
        }
      });
    } else {
      Object.keys(doneObj).forEach((k) => {
        if (doneObj[k]) doneCount++;
      });
    }

    const aguaMl = hasValidNumber(log.aguaMl) ? Math.round(Number(log.aguaMl)) : 0;

    return {
      doneCount,
      totalSlots,
      kcal: Math.round(kcal),
      prot: Math.round(prot),
      aguaMl,
      hasNutritionDot: doneCount >= 3,
      hasAnyData: doneCount > 0 || aguaMl > 0
    };
  }

  function groupWorkoutsByDate(rutinasHistory) {
    const map = Object.create(null);
    const list = Array.isArray(rutinasHistory) ? rutinasHistory : [];
    list.forEach((session) => {
      if (!session || !session.date) return;
      if (!map[session.date]) map[session.date] = [];
      map[session.date].push(session);
    });
    return map;
  }

  function groupWeightsByDate(pesoHistorial) {
    const map = Object.create(null);
    const list = Array.isArray(pesoHistorial) ? pesoHistorial : [];
    list.forEach((entry) => {
      if (!entry || !entry.date) return;
      if (!map[entry.date]) map[entry.date] = [];
      map[entry.date].push(entry);
    });
    return map;
  }

  function isDayActive(dateKey, workoutMap, comidasMap, watchMap) {
    if (workoutMap[dateKey] && workoutMap[dateKey].length > 0) return true;
    const nutr = getNutritionSummary(dateKey, comidasMap, resolveMealSlots(null));
    if (nutr.doneCount >= 3) return true;
    if (watchMap && hasWatchData(watchMap[dateKey])) return true;
    return false;
  }

  /* ------------------------------------------------------------------------
     API de rachas y resumen semanal
     ------------------------------------------------------------------------ */
  function computeStreak(rutinasHistory, comidasMap, watchMap) {
    const workoutMap = groupWorkoutsByDate(rutinasHistory);
    const cMap = comidasMap && typeof comidasMap === "object" ? comidasMap : {};
    const wMap = watchMap && typeof watchMap === "object" ? watchMap : {};

    const activeDatesSet = new Set();

    Object.keys(workoutMap).forEach((d) => {
      if (workoutMap[d].length > 0) activeDatesSet.add(d);
    });
    Object.keys(cMap).forEach((d) => {
      const nutr = getNutritionSummary(d, cMap, resolveMealSlots(null));
      if (nutr.doneCount >= 3) activeDatesSet.add(d);
    });
    Object.keys(wMap).forEach((d) => {
      if (hasWatchData(wMap[d])) activeDatesSet.add(d);
    });

    const today = new Date();
    const todayStr = toDateKey(today);
    const activeToday = activeDatesSet.has(todayStr);

    // Racha actual: si hoy aún no tiene actividad, permite continuar desde ayer
    let current = 0;
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!activeToday) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDatesSet.has(toDateKey(cursor))) {
      current++;
      cursor.setDate(cursor.getDate() - 1);
    }

    // Mejor racha histórica
    let best = 0;
    const sorted = Array.from(activeDatesSet).sort();
    let run = 0;
    let prevDate = null;
    sorted.forEach((key) => {
      const curDate = parseDateKey(key);
      if (prevDate) {
        const diffDays = Math.round((curDate.getTime() - prevDate.getTime()) / 86400000);
        run = diffDays === 1 ? run + 1 : 1;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prevDate = curDate;
    });

    return { current, best, activeToday };
  }

  function getWeeklySummary(rutinasHistory, comidasMap, watchMap) {
    const workoutMap = groupWorkoutsByDate(rutinasHistory);
    const cMap = comidasMap && typeof comidasMap === "object" ? comidasMap : {};
    const wMap = watchMap && typeof watchMap === "object" ? watchMap : {};
    const mealSlots = resolveMealSlots(null);

    const ref = new Date();
    const dow = (ref.getDay() + 6) % 7; // Lunes = 0
    const monday = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - dow);

    let workouts = 0;
    let mealDaysComplete = 0;
    let activeDays = 0;
    let totalWatchKcal = 0;
    let watchKcalDays = 0;
    let totalWatchMin = 0;
    let totalSteps = 0;

    let startDate = "";
    let endDate = "";

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const key = toDateKey(d);
      if (i === 0) startDate = key;
      if (i === 6) endDate = key;

      const dayWorkouts = workoutMap[key] ? workoutMap[key].length : 0;
      workouts += dayWorkouts;

      const nutr = getNutritionSummary(key, cMap, mealSlots);
      if (nutr.doneCount >= 3) mealDaysComplete++;

      const watch = wMap[key];
      if (watch && typeof watch === "object") {
        if (hasValidNumber(watch.kcal)) {
          totalWatchKcal += Number(watch.kcal);
          watchKcalDays++;
        }
        if (hasValidNumber(watch.min)) {
          totalWatchMin += Number(watch.min);
        }
        if (hasValidNumber(watch.pasos)) {
          totalSteps += Math.round(Number(watch.pasos));
        }
      }

      if (isDayActive(key, workoutMap, cMap, wMap)) {
        activeDays++;
      }
    }

    return {
      startDate,
      endDate,
      workouts,
      mealDaysComplete,
      activeDays,
      avgWatchKcal: watchKcalDays > 0 ? Math.round(totalWatchKcal / watchKcalDays) : 0,
      totalWatchKcal: Math.round(totalWatchKcal),
      totalWatchMin: Math.round(totalWatchMin),
      totalSteps
    };
  }

  /* ------------------------------------------------------------------------
     Inyección de estilos offline (usa tokens existentes de BuffApp)
     ------------------------------------------------------------------------ */
  function ensureStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .bcal-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bcal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .bcal-nav-group {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .bcal-month-label {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--text-primary);
        letter-spacing: -0.01em;
        min-width: 122px;
        text-align: center;
      }
      .bcal-btn {
        appearance: none;
        background: var(--bg-input);
        color: var(--text-primary);
        border: 1px solid var(--border);
        border-radius: 9px;
        padding: 5px 9px;
        font-size: 12px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        line-height: 1.2;
        transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
      }
      .bcal-btn:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .bcal-btn:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
      .bcal-btn-icon {
        width: 30px;
        height: 30px;
        padding: 0;
        display: grid;
        place-items: center;
      }
      .bcal-weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 4px;
        text-align: center;
        font-size: 11px;
        font-weight: 600;
        color: var(--text-muted);
        padding: 2px 0;
      }
      .bcal-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 4px;
      }
      .bcal-cell {
        appearance: none;
        position: relative;
        min-height: 42px;
        padding: 5px 2px 6px;
        background: var(--bg-input);
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--text-secondary);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;
      }
      .bcal-cell:hover {
        border-color: var(--text-muted);
        color: var(--text-primary);
      }
      .bcal-cell.is-empty {
        background: transparent;
        border-color: transparent;
        cursor: default;
        pointer-events: none;
      }
      .bcal-cell.is-today {
        color: var(--accent);
        box-shadow: inset 0 0 0 1px rgba(74, 222, 128, 0.4);
      }
      .bcal-cell.is-selected {
        background: rgba(74, 222, 128, 0.12);
        border-color: var(--accent);
        color: var(--text-primary);
      }
      .bcal-dots {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        min-height: 6px;
      }
      .bcal-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .bcal-dot.workout { background: var(--accent); }
      .bcal-dot.nutrition { background: #38bdf8; }
      .bcal-dot.watch { background: #fb7185; }
      .bcal-dot.weight { background: #fbbf24; }
      .bcal-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 10px 14px;
        padding-top: 4px;
        font-size: 11px;
        color: var(--text-muted);
      }
      .bcal-legend-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .bcal-detail {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bcal-detail-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .bcal-detail-date {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: var(--text-primary);
      }
      .bcal-today-pill {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--accent);
        border: 1px solid var(--accent);
        background: rgba(74, 222, 128, 0.1);
        border-radius: 999px;
        padding: 2px 8px;
      }
      .bcal-section {
        background: var(--bg-input);
        border: 1px solid var(--border);
        border-radius: 11px;
        padding: 9px 11px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .bcal-section-title {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11.5px;
        font-weight: 700;
        color: var(--text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .bcal-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 12.5px;
        color: var(--text-primary);
      }
      .bcal-row-muted {
        color: var(--text-secondary);
        font-size: 11.5px;
      }
      .bcal-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .bcal-pill {
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 4px 8px;
        font-size: 11.5px;
        color: var(--text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .bcal-pill strong {
        color: var(--text-primary);
        font-weight: 700;
      }
      .bcal-empty {
        text-align: center;
        padding: 18px 12px;
        border: 1px dashed var(--border);
        border-radius: 11px;
        color: var(--text-muted);
        font-size: 12.5px;
      }
    `;
    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------------
     Renderizado del panel de detalle diario
     ------------------------------------------------------------------------ */
  function renderDayDetail(detailEl, dateKey, ctx) {
    if (!detailEl) return;
    ensureStyles();

    const workoutMap = groupWorkoutsByDate(ctx.rutinasHistory);
    const weightMap = groupWeightsByDate(ctx.pesoHistorial);
    const watchMap = ctx.watchMap && typeof ctx.watchMap === "object" ? ctx.watchMap : {};
    const mealSlots = resolveMealSlots(ctx);

    const sessions = workoutMap[dateKey] || [];
    const nutr = getNutritionSummary(dateKey, ctx.comidasMap, mealSlots);
    const weights = weightMap[dateKey] || [];
    const watch = watchMap[dateKey];
    const hasWatch = hasWatchData(watch);

    const isToday = dateKey === todayKey();
    const sections = [];

    if (sessions.length > 0) {
      const itemsHtml = sessions.map((s) => {
        const completed = Number(s.completed) || 0;
        const total = Number(s.total) || 0;
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
        const weightsCount = Array.isArray(s.weightsLogged) ? s.weightsLogged.length : 0;
        const label = s.dayName || s.dayId || "Entreno";
        return `
          <div class="bcal-row">
            <strong>${escapeHtml(label)}</strong>
            <span class="bcal-row-muted tabular">${pct}% (${completed}/${total}) · ${weightsCount} ${weightsCount === 1 ? "peso" : "pesos"}</span>
          </div>
        `;
      }).join("");
      sections.push(`
        <div class="bcal-section">
          <div class="bcal-section-title"><span class="bcal-dot workout"></span>Entrenos completados</div>
          ${itemsHtml}
        </div>
      `);
    }

    if (nutr.hasAnyData) {
      const pills = [
        `<span class="bcal-pill"><strong>${nutr.doneCount}/${nutr.totalSlots}</strong> tomas</span>`
      ];
      if (nutr.kcal > 0) pills.push(`<span class="bcal-pill"><strong>${nutr.kcal}</strong> kcal</span>`);
      if (nutr.prot > 0) pills.push(`<span class="bcal-pill"><strong>${nutr.prot} g</strong> proteína</span>`);
      if (nutr.aguaMl > 0) {
        const liters = nutr.aguaMl >= 1000
          ? `${(nutr.aguaMl / 1000).toFixed(1).replace(/\.0$/, "")} L`
          : `${nutr.aguaMl} ml`;
        pills.push(`<span class="bcal-pill"><strong>${escapeHtml(liters)}</strong> agua</span>`);
      }
      sections.push(`
        <div class="bcal-section">
          <div class="bcal-section-title"><span class="bcal-dot nutrition"></span>Nutrición</div>
          <div class="bcal-pills">${pills.join("")}</div>
        </div>
      `);
    }

    if (weights.length > 0) {
      const rows = weights.map((w) => {
        const kg = Number(w.weight);
        const val = Number.isFinite(kg) ? `${kg.toFixed(1)} kg` : "—";
        const note = w.note ? escapeHtml(w.note) : (w.source === "apple_watch" ? "Apple Watch" : "Manual");
        return `
          <div class="bcal-row">
            <strong class="tabular">${escapeHtml(val)}</strong>
            <span class="bcal-row-muted">${note}</span>
          </div>
        `;
      }).join("");
      sections.push(`
        <div class="bcal-section">
          <div class="bcal-section-title"><span class="bcal-dot weight"></span>Peso corporal</div>
          ${rows}
        </div>
      `);
    }

    if (hasWatch) {
      const pills = [];
      if (hasValidNumber(watch.kcal)) pills.push(`<span class="bcal-pill"><strong>${Math.round(Number(watch.kcal))}</strong> kcal activas</span>`);
      if (hasValidNumber(watch.min)) pills.push(`<span class="bcal-pill"><strong>${Math.round(Number(watch.min))}</strong> min</span>`);
      const hr = getWatchHr(watch);
      if (hr !== null) pills.push(`<span class="bcal-pill">FC <strong>${Math.round(hr)}</strong> lpm</span>`);
      if (hasValidNumber(watch.hrv)) pills.push(`<span class="bcal-pill">HRV <strong>${Math.round(Number(watch.hrv))}</strong> ms</span>`);
      if (hasValidNumber(watch.spo2)) pills.push(`<span class="bcal-pill">SpO2 <strong>${Math.round(Number(watch.spo2))}%</strong></span>`);
      if (hasValidNumber(watch.sueno)) pills.push(`<span class="bcal-pill">Sueño <strong>${Number(watch.sueno).toFixed(1).replace(/\.0$/, "")} h</strong></span>`);
      if (hasValidNumber(watch.pasos)) pills.push(`<span class="bcal-pill"><strong>${Math.round(Number(watch.pasos)).toLocaleString("es-CO")}</strong> pasos</span>`);
      sections.push(`
        <div class="bcal-section">
          <div class="bcal-section-title"><span class="bcal-dot watch"></span>Apple Watch / Signos vitales</div>
          <div class="bcal-pills">${pills.join("")}</div>
        </div>
      `);
    }

    detailEl.innerHTML = `
      <div class="bcal-detail">
        <div class="bcal-detail-head">
          <h3 class="bcal-detail-date">${escapeHtml(formatFullDate(dateKey))}</h3>
          ${isToday ? `<span class="bcal-today-pill">Hoy</span>` : ""}
        </div>
        ${sections.length > 0
          ? sections.join("")
          : `<div class="bcal-empty">Sin registros guardados para este día.</div>`
        }
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Renderizado del calendario mensual interactivo
     ------------------------------------------------------------------------ */
  function renderCalendar(containerEl, detailEl, ctx) {
    if (!containerEl) return;
    ensureStyles();

    const safeCtx = ctx && typeof ctx === "object" ? ctx : {};
    const workoutMap = groupWorkoutsByDate(safeCtx.rutinasHistory);
    const weightMap = groupWeightsByDate(safeCtx.pesoHistorial);
    const comidasMap = safeCtx.comidasMap && typeof safeCtx.comidasMap === "object" ? safeCtx.comidasMap : {};
    const watchMap = safeCtx.watchMap && typeof safeCtx.watchMap === "object" ? safeCtx.watchMap : {};
    const mealSlots = resolveMealSlots(safeCtx);

    const year = state.viewYear;
    const month = state.viewMonth;
    const todayStr = todayKey();

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Lunes = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cellsHtml = [];
    for (let i = 0; i < startOffset; i++) {
      cellsHtml.push(`<div class="bcal-cell is-empty" aria-hidden="true"></div>`);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const hasWorkoutDot = !!(workoutMap[dateKey] && workoutMap[dateKey].length > 0);
      const nutr = getNutritionSummary(dateKey, comidasMap, mealSlots);
      const hasWatchDot = hasWatchData(watchMap[dateKey]);
      const hasWeightDot = !!(weightMap[dateKey] && weightMap[dateKey].length > 0);

      const classes = ["bcal-cell"];
      if (dateKey === todayStr) classes.push("is-today");
      if (dateKey === state.selectedDate) classes.push("is-selected");

      const dots = [];
      if (hasWorkoutDot) dots.push(`<span class="bcal-dot workout" title="Entreno"></span>`);
      if (nutr.hasNutritionDot) dots.push(`<span class="bcal-dot nutrition" title="Nutrición 3+/5"></span>`);
      if (hasWatchDot) dots.push(`<span class="bcal-dot watch" title="Watch / Signos vitales"></span>`);
      if (hasWeightDot) dots.push(`<span class="bcal-dot weight" title="Peso registrado"></span>`);

      cellsHtml.push(`
        <button type="button"
          class="${classes.join(" ")}"
          data-cal-date="${escapeHtml(dateKey)}"
          aria-label="${escapeHtml(formatFullDate(dateKey))}"
          aria-pressed="${dateKey === state.selectedDate ? "true" : "false"}">
          <span>${day}</span>
          <span class="bcal-dots">${dots.join("")}</span>
        </button>
      `);
    }

    containerEl.innerHTML = `
      <div class="bcal-wrap">
        <div class="bcal-header">
          <div class="bcal-nav-group">
            <button type="button" class="bcal-btn bcal-btn-icon" data-cal-nav="prev" aria-label="Mes anterior">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div class="bcal-month-label">${escapeHtml(formatMonthYear(year, month))}</div>
            <button type="button" class="bcal-btn bcal-btn-icon" data-cal-nav="next" aria-label="Mes siguiente">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
          <button type="button" class="bcal-btn" data-cal-nav="today">Hoy</button>
        </div>

        <div class="bcal-weekdays" aria-hidden="true">
          ${WEEKDAYS.map((d) => `<div>${d}</div>`).join("")}
        </div>

        <div class="bcal-grid" role="grid" aria-label="${escapeHtml(formatMonthYear(year, month))}">
          ${cellsHtml.join("")}
        </div>

        <div class="bcal-legend">
          <span class="bcal-legend-item"><span class="bcal-dot workout"></span>Entreno</span>
          <span class="bcal-legend-item"><span class="bcal-dot nutrition"></span>Nutrición (3+)</span>
          <span class="bcal-legend-item"><span class="bcal-dot watch"></span>Watch / Vitales</span>
          <span class="bcal-legend-item"><span class="bcal-dot weight"></span>Peso</span>
        </div>
      </div>
    `;

    // Bind navigation
    const prevBtn = containerEl.querySelector('[data-cal-nav="prev"]');
    const nextBtn = containerEl.querySelector('[data-cal-nav="next"]');
    const todayBtn = containerEl.querySelector('[data-cal-nav="today"]');

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.viewMonth === 0) {
          state.viewMonth = 11;
          state.viewYear--;
        } else {
          state.viewMonth--;
        }
        renderCalendar(containerEl, detailEl, safeCtx);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.viewMonth === 11) {
          state.viewMonth = 0;
          state.viewYear++;
        } else {
          state.viewMonth++;
        }
        renderCalendar(containerEl, detailEl, safeCtx);
      });
    }

    if (todayBtn) {
      todayBtn.addEventListener("click", () => {
        const now = new Date();
        state.viewYear = now.getFullYear();
        state.viewMonth = now.getMonth();
        state.selectedDate = toDateKey(now);
        renderCalendar(containerEl, detailEl, safeCtx);
        if (typeof safeCtx.onSelectDate === "function") {
          safeCtx.onSelectDate(state.selectedDate);
        }
      });
    }

    // Bind day selection
    containerEl.querySelectorAll("[data-cal-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dateKey = btn.dataset.calDate;
        if (!dateKey) return;
        state.selectedDate = dateKey;
        renderCalendar(containerEl, detailEl, safeCtx);
        if (typeof safeCtx.onSelectDate === "function") {
          safeCtx.onSelectDate(dateKey);
        }
      });
    });

    // Update detail panel
    renderDayDetail(detailEl, state.selectedDate, safeCtx);
  }

  global.BuffCalendar = {
    computeStreak,
    getWeeklySummary,
    renderCalendar
  };
})(window);
