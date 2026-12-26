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

  async function pushToRemote(token, gistId) {
    const payload = buildPayload();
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

  /* Sincronización inteligente: compara updatedAt local vs nube */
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
      const localMeta = getMeta();
      const localTs = Number(localMeta.localUpdatedAt) || 0;
      const remoteTs = remote ? Number(remote.updatedAt) || 0 : 0;

      if (forceDirection === "pull") {
        if (!remote) throw new Error("El Gist aún no contiene datos de BuffApp.");
        applyPayload(remote);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Descargado · ${t}`);
        if (!silent) toast("Progreso descargado desde tu nube GitHub");
        return { ok: true, action: "pull" };
      }

      if (!remote || localTs > remoteTs) {
        await pushToRemote(cfg.token, cfg.gistId);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Sincronizado · ${t}`);
        if (!silent) toast("Sincronizado con tu nube (subido)");
        return { ok: true, action: "push" };
      }

      if (remoteTs > localTs) {
        applyPayload(remote);
        const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
        setStatus(`Actualizado · ${t}`);
        if (!silent) toast("Progreso actualizado desde otro dispositivo");
        return { ok: true, action: "pull" };
      }

      const meta = getMeta();
      meta.lastSyncedAt = Date.now();
      safeWriteJSON(SYNC_META_KEY, meta);
      const t = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
      setStatus(`Al día · ${t}`);
      if (!silent) toast("Tus datos ya están al día");
      return { ok: true, action: "noop" };
    } catch (err) {
      setStatus(err.message || "Error de sincronización", true);
      if (!silent) toast(err.message || "Error al sincronizar", "error");
      return { ok: false, error: err.message };
    } finally {
      isSyncing = false;
    }
  }

  function schedulePush() {
    markLocalModified();
    const cfg = getConfig();
    if (!cfg.autoSync || !cfg.token || !cfg.gistId) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncNow({ forceDirection: "push", silent: true });
    }, 2200);
  }

  function disconnect() {
    clearTimeout(pushTimer);
    localStorage.removeItem(SYNC_CONFIG_KEY);
    setStatus("Desvinculado");
  }

  function init(callbacks = {}) {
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
      if (cfg.autoSync && navigator.onLine) {
        syncNow({ silent: true });
      }
    } else {
      setStatus("Sin vincular");
    }

    window.addEventListener("online", () => {
      const c = getConfig();
      if (c.autoSync && c.token && c.gistId) {
        syncNow({ silent: true });
      }
    });
  }

  global.BuffSync = {
    init,
    getConfig,
    saveConfig,
    isLinked,
    createPrivateGist,
    syncNow,
    schedulePush,
    markLocalModified,
    disconnect,
    getStatus: () => lastStatusText
  };
})(window);
