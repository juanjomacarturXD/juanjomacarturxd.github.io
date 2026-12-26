/* ==========================================================================
   BuffApp · Sincronización en la nube con GitHub Gist privado (js/sync.js)
   100% gratis · Sin dependencias externas · Offline-first
   ========================================================================== */

(function (global) {
  "use strict";

  const SYNC_CONFIG_KEY = "buffapp_sync_config";
  const SYNC_META_KEY = "buffapp_sync_meta";
  const GIST_FILENAME = "buffapp-sync.json";
  const API_BASE = "https://api.github.com/gists";

  const DATA_KEYS = {
    RUTINAS: "rutinas_log",
    COMIDAS: "comidas_hoy",
    PESO: "peso_historial",
    WATCH: "watch_metrics",
    CONFIG: "buffapp_config"
  };

  let pushTimer = null;
  let isSyncing = false;
  let lastAutoCheckAt = 0;
  let lastStatusText = "Sin vincular";
  let listeners = {
    onDataPulled: null,
    onStatusChange: null,
    onToast: null
  };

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

  function getConfig() {
    return safeReadJSON(SYNC_CONFIG_KEY, {
      token: "",
      gistId: "",
      autoSync: true
    });
  }

  function saveConfig(cfg) {
    safeWriteJSON(SYNC_CONFIG_KEY, {
      token: (cfg.token || "").trim(),
      gistId: (cfg.gistId || "").trim(),
      autoSync: cfg.autoSync !== false
    });
  }

  function getMeta() {
    return safeReadJSON(SYNC_META_KEY, {
      localUpdatedAt: 0,
      lastSyncedAt: 0
    });
  }

  function markLocalModified() {
    const meta = getMeta();
    meta.localUpdatedAt = Date.now();
    safeWriteJSON(SYNC_META_KEY, meta);
  }

  function setStatus(text, isError = false) {
    lastStatusText = text;
    if (typeof listeners.onStatusChange === "function") {
      listeners.onStatusChange(text, isError);
    }
  }

  function toast(msg, type = "success") {
    if (typeof listeners.onToast === "function") {
      listeners.onToast(msg, type);
    }
  }

  function isLinked() {
    const cfg = getConfig();
    return !!(cfg.token && cfg.gistId);
  }

  function buildPayload() {
    const meta = getMeta();
    const updatedAt = meta.localUpdatedAt || Date.now();
    return {
      app: "BuffApp",
      version: 2,
      updatedAt,
      updatedAtISO: new Date(updatedAt).toISOString(),
      rutinas_log: safeReadJSON(DATA_KEYS.RUTINAS, {}),
      comidas_hoy: safeReadJSON(DATA_KEYS.COMIDAS, {}),
      peso_historial: safeReadJSON(DATA_KEYS.PESO, []),
      watch_metrics: safeReadJSON(DATA_KEYS.WATCH, {}),
      buffapp_config: safeReadJSON(DATA_KEYS.CONFIG, {})
    };
  }

  function applyPayload(payload) {
    if (!payload || typeof payload !== "object") return false;
    if (payload.rutinas_log && typeof payload.rutinas_log === "object") {
      safeWriteJSON(DATA_KEYS.RUTINAS, payload.rutinas_log);
    }
    if (payload.comidas_hoy && typeof payload.comidas_hoy === "object") {
      safeWriteJSON(DATA_KEYS.COMIDAS, payload.comidas_hoy);
    }
    if (Array.isArray(payload.peso_historial)) {
      safeWriteJSON(DATA_KEYS.PESO, payload.peso_historial);
    }
    if (payload.watch_metrics && typeof payload.watch_metrics === "object") {
      safeWriteJSON(DATA_KEYS.WATCH, payload.watch_metrics);
    }
    if (payload.buffapp_config && typeof payload.buffapp_config === "object") {
      safeWriteJSON(DATA_KEYS.CONFIG, payload.buffapp_config);
    }

    const remoteTs = Number(payload.updatedAt) || Date.now();
    safeWriteJSON(SYNC_META_KEY, {
      localUpdatedAt: remoteTs,
      lastSyncedAt: Date.now()
    });

    if (typeof listeners.onDataPulled === "function") {
      listeners.onDataPulled();
    }
    return true;
  }

  function getHeaders(token) {
    return {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  }

  async function createPrivateGist(token) {
    const cleanToken = (token || "").trim();
    if (!cleanToken) {
      throw new Error("Pega tu token de GitHub (permiso gist).");
    }

    setStatus("Creando nube privada...");
    const payload = buildPayload();
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: getHeaders(cleanToken),
      body: JSON.stringify({
        description: "BuffApp Cloud Sync (privado)",
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(payload, null, 2)
          }
        }
      })
    });

    if (!res.ok) {
      if (res.status === 401) throw new Error("Token inválido o expirado.");
      if (res.status === 403) throw new Error("El token no tiene permiso de Gists.");
      throw new Error(`Error al crear Gist (${res.status})`);
    }

    const data = await res.json();
    const gistId = data.id;
    saveConfig({ token: cleanToken, gistId, autoSync: true });
    const meta = getMeta();
    meta.lastSyncedAt = Date.now();
    if (!meta.localUpdatedAt) meta.localUpdatedAt = payload.updatedAt;
    safeWriteJSON(SYNC_META_KEY, meta);

    setStatus(`Sincronizado · ${new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })}`);
    return { gistId };
  }

  async function fetchRemotePayload(token, gistId) {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(gistId)}`, {
      method: "GET",
      headers: getHeaders(token),
      cache: "no-store"
    });

    if (!res.ok) {
      if (res.status === 401) throw new Error("Token inválido o expirado.");
      if (res.status === 404) throw new Error("No se encontró el Gist ID (verifica que sea correcto).");
      throw new Error(`Error de lectura (${res.status})`);
    }

    const data = await res.json();
    const file = data.files && data.files[GIST_FILENAME];
    if (!file || !file.content) {
      return null;
    }
    return JSON.parse(file.content);
  }

  /* Fusión inteligente (merge) para nunca perder datos entre iPhone, Watch y PC */
  function mergeWatchMetrics(localMap, remoteMap) {
    const out = { ...(remoteMap || {}) };
    const local = localMap || {};
    Object.keys(local).forEach((dateKey) => {
      const l = local[dateKey];
      const r = out[dateKey];
      if (!r) {
        out[dateKey] = { ...l };
        return;
      }
      const lTs = Date.parse(l.updatedAt || "") || 0;
      const rTs = Date.parse(r.updatedAt || "") || 0;
      const base = lTs >= rTs ? { ...r, ...l } : { ...l, ...r };
      // Conservar campos no nulos de ambos lados
      ["kcal", "min", "peso", "fc", "hrv", "spo2", "sueno", "pasos"].forEach((k) => {
        const lVal = l[k];
        const rVal = r[k];
        const lHas = lVal !== null && lVal !== undefined && lVal !== "" && !(k === "kcal" && Number(lVal) === 0);
        const rHas = rVal !== null && rVal !== undefined && rVal !== "" && !(k === "kcal" && Number(rVal) === 0);
        if (lHas && !rHas) base[k] = lVal;
        else if (!lHas && rHas) base[k] = rVal;
        else if (lHas && rHas) base[k] = lTs >= rTs ? lVal : rVal;
      });
      base.updatedAt = lTs >= rTs ? (l.updatedAt || r.updatedAt) : (r.updatedAt || l.updatedAt);
      out[dateKey] = base;
    });
    return out;
  }

  function mergeWeightHistory(localList, remoteList) {
    const map = new Map();
    const put = (entry) => {
      if (!entry || !entry.date) return;
      // Para registros automáticos de Apple Watch del mismo día, mantener el más reciente
      const dedupeKey = entry.source === "apple_watch" ? `watch_${entry.date}` : (entry.id || `${entry.date}_${entry.weight}_${entry.ts || 0}`);
      const prev = map.get(dedupeKey);
      if (!prev || (Number(entry.ts) || 0) >= (Number(prev.ts) || 0)) {
        map.set(dedupeKey, { ...entry });
      }
    };
    (Array.isArray(remoteList) ? remoteList : []).forEach(put);
    (Array.isArray(localList) ? localList : []).forEach(put);
    return Array.from(map.values()).sort(
      (a, b) => String(a.date).localeCompare(String(b.date)) || (Number(a.ts) || 0) - (Number(b.ts) || 0)
    );
  }

  function mergeMeals(localMap, remoteMap) {
    const out = { ...(remoteMap || {}) };
    const local = localMap || {};
    Object.keys(local).forEach((dateKey) => {
      const l = local[dateKey];
      const r = out[dateKey];
      if (!r) {
        out[dateKey] = { ...l };
        return;
      }
      const lDone = Object.values(l.done || {}).filter(Boolean).length;
      const rDone = Object.values(r.done || {}).filter(Boolean).length;
      out[dateKey] = {
        options: { ...(r.options || {}), ...(lDone >= rDone ? (l.options || {}) : {}) },
        done: lDone >= rDone ? { ...(r.done || {}), ...(l.done || {}) } : { ...(l.done || {}), ...(r.done || {}) },
        aguaMl: Math.max(Number(l.aguaMl) || 0, Number(r.aguaMl) || 0)
      };
    });
    return out;
  }

  function mergeRutinas(localLog, remoteLog, localIsNewer) {
    const l = localLog || {};
    const r = remoteLog || {};
    const histMap = new Map();
    (Array.isArray(r.history) ? r.history : []).forEach((item) => {
      if (item && item.id) histMap.set(item.id, item);
    });
    (Array.isArray(l.history) ? l.history : []).forEach((item) => {
      if (item && item.id) histMap.set(item.id, item);
    });
    const history = Array.from(histMap.values())
      .sort((a, b) => String(b.id || "").localeCompare(String(a.id || "")))
      .slice(0, 150);

    const prs = { ...(r.prs || {}) };
    Object.keys(l.prs || {}).forEach((k) => {
      const lp = l.prs[k];
      const rp = prs[k];
      if (!rp || Number(lp.kg) > Number(rp.kg)) prs[k] = lp;
    });

    return {
      completedByDay: localIsNewer ? { ...(r.completedByDay || {}), ...(l.completedByDay || {}) } : { ...(l.completedByDay || {}), ...(r.completedByDay || {}) },
      draftWeights: localIsNewer ? { ...(r.draftWeights || {}), ...(l.draftWeights || {}) } : { ...(l.draftWeights || {}), ...(r.draftWeights || {}) },
      previousWeights: localIsNewer ? { ...(r.previousWeights || {}), ...(l.previousWeights || {}) } : { ...(l.previousWeights || {}), ...(r.previousWeights || {}) },
      history,
      prs
    };
  }

  function mergePayloads(local, remote) {
    if (!remote || typeof remote !== "object") return local;
    const lTs = Number(local.updatedAt) || 0;
    const rTs = Number(remote.updatedAt) || 0;
    const localIsNewer = lTs >= rTs;
    const mergedTs = Math.max(lTs, rTs, Date.now());
    return {
      app: "BuffApp",
      version: 2,
      updatedAt: mergedTs,
      updatedAtISO: new Date(mergedTs).toISOString(),
      rutinas_log: mergeRutinas(local.rutinas_log, remote.rutinas_log, localIsNewer),
      comidas_hoy: mergeMeals(local.comidas_hoy, remote.comidas_hoy),
      peso_historial: mergeWeightHistory(local.peso_historial, remote.peso_historial),
      watch_metrics: mergeWatchMetrics(local.watch_metrics, remote.watch_metrics),
      buffapp_config: localIsNewer ? (local.buffapp_config || remote.buffapp_config || {}) : (remote.buffapp_config || local.buffapp_config || {})
    };
  }

  async function pushToRemote(token, gistId, customPayload = null) {
    const payload = customPayload || buildPayload();
    const res = await fetch(`${API_BASE}/${encodeURIComponent(gistId)}`, {
      method: "PATCH",
      headers: getHeaders(token),
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(payload, null, 2)
          }
        }
      })
    });

    if (!res.ok) {
      if (res.status === 401) throw new Error("Token inválido o expirado.");
      if (res.status === 404) throw new Error("Gist ID no encontrado.");
      throw new Error(`Error al subir datos (${res.status})`);
    }

    const meta = getMeta();
    meta.localUpdatedAt = payload.updatedAt;
    meta.lastSyncedAt = Date.now();
    safeWriteJSON(SYNC_META_KEY, meta);
    return payload.updatedAt;
  }

  /* Sincronización inteligente: fusiona local + nube para no perder ningún dato */
  async function syncNow({ forceDirection = null, silent = false } = {}) {
    const cfg = getConfig();
    if (!cfg.token || !cfg.gistId) {
      setStatus("Sin vincular");
      return { ok: false, reason: "unlinked" };
    }
    if (!navigator.onLine) {
      setStatus("Offline · se sincronizará luego");
      return { ok: false, reason: "offline" };
    }
    if (isSyncing) return { ok: false, reason: "busy" };

    isSyncing = true;
    lastAutoCheckAt = Date.now();
    setStatus("Sincronizando...");

    try {
      if (forceDirection === "push") {
        await pushToRemote(cfg.token, cfg.gistId);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Subido · ${t}`);
        if (!silent) toast("Progreso subido a tu nube GitHub");
        return { ok: true, action: "push" };
      }

      const remote = await fetchRemotePayload(cfg.token, cfg.gistId);
      const local = buildPayload();
      const localTs = Number(getMeta().localUpdatedAt) || 0;
      const remoteTs = remote ? Number(remote.updatedAt) || 0 : 0;

      if (forceDirection === "pull") {
        if (!remote) throw new Error("El Gist aún no contiene datos de BuffApp.");
        applyPayload(remote);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Descargado · ${t}`);
        if (!silent) toast("Progreso descargado desde tu nube GitHub");
        return { ok: true, action: "pull" };
      }

      if (!remote) {
        await pushToRemote(cfg.token, cfg.gistId, local);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Sincronizado · ${t}`);
        if (!silent) toast("Datos iniciales subidos a tu nube");
        return { ok: true, action: "push" };
      }

      // Si ambos tienen exactamente el mismo timestamp, no hay nada que fusionar
      if (localTs === remoteTs && localTs > 0) {
        const meta = getMeta();
        meta.lastSyncedAt = Date.now();
        safeWriteJSON(SYNC_META_KEY, meta);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Al día · ${t}`);
        if (!silent) toast("Tus datos ya están al día");
        return { ok: true, action: "noop" };
      }

      // Fusionar local + nube (conserva Watch de iPhone y entreno/comidas de PC)
      const merged = mergePayloads(local, remote);
      applyPayload(merged);
      await pushToRemote(cfg.token, cfg.gistId, merged);

      const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
      setStatus(`Sincronizado · ${t}`);
      if (!silent) toast("Sincronizado con tu nube GitHub");
      return { ok: true, action: "merge" };
    } catch (err) {
      setStatus(err.message || "Error de sincronización", true);
      if (!silent) toast(err.message || "Error al sincronizar", "error");
      return { ok: false, error: err.message };
    } finally {
      isSyncing = false;
    }
  }

  function syncAfterWatchImport() {
    clearTimeout(pushTimer);
    markLocalModified();
    if (!isLinked()) return Promise.resolve({ ok: false, reason: "unlinked" });
    return syncNow({ forceDirection: null, silent: false });
  }

  function schedulePush() {
    markLocalModified();
    const cfg = getConfig();
    if (!cfg.autoSync || !cfg.token || !cfg.gistId) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncNow({ forceDirection: null, silent: true });
    }, 1500);
  }

  function disconnect() {
    clearTimeout(pushTimer);
    localStorage.removeItem(SYNC_CONFIG_KEY);
    setStatus("Desvinculado");
  }

  function maybeAutoSyncOnReturn() {
    const c = getConfig();
    if (!c.autoSync || !c.token || !c.gistId || !navigator.onLine) return;
    if (Date.now() - lastAutoCheckAt < 15000) return;
    syncNow({ silent: true });
  }

  function init(callbacks = {}, options = {}) {
    listeners = { ...listeners, ...callbacks };
    const cfg = getConfig();
    if (cfg.token && cfg.gistId) {
      const meta = getMeta();
      if (meta.lastSyncedAt) {
        const t = new Date(meta.lastSyncedAt).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Última sync: ${t}`);
      } else {
        setStatus("Vinculado · pendiente de sync");
      }
      if (!options.skipInitialAutoSync && cfg.autoSync && navigator.onLine) {
        syncNow({ silent: true });
      }
    } else {
      setStatus("Sin vincular");
    }

    window.addEventListener("online", maybeAutoSyncOnReturn);
    window.addEventListener("focus", maybeAutoSyncOnReturn);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") maybeAutoSyncOnReturn();
    });
  }

  global.BuffSync = {
    init,
    getConfig,
    saveConfig,
    isLinked,
    createPrivateGist,
    syncNow,
    syncAfterWatchImport,
    schedulePush,
    markLocalModified,
    disconnect,
    getStatus: () => lastStatusText
  };
})(window);
