




















































(() => {
  let chain = Promise.resolve(),
    queued = 0,
    pendingGraphics = false,
    previewGraphics = false,
    graphicsMenuId = null,
    cancelDialog = null,
    generation = 0,
    cacheKey = "",
    cache = {},
    locale = {};
  const text = (key, fallback) => locale[key] || fallback;
  const save = () => {
    try {
      if (cacheKey) localStorage.setItem(cacheKey, JSON.stringify(cache));
    } catch {}
  };
  const valid = (section) =>
    section &&
    typeof section.label === "string" &&
    Array.isArray(section.rows) &&
    section.rows.length <= 200 &&
    section.rows.every(
      (row) =>
        row &&
        Number.isInteger(row.id) &&
        typeof row.label === "string" &&
        Array.isArray(row.options) &&
        row.options.length <= 100 &&
        row.options.every(
          (value) => typeof value === "string" || Number.isFinite(value),
        ) &&
        Number.isFinite(row.value),
    );
  const record = (id, data) => {
    if (valid(data)) {
      cache[id] = data;
      save();
    }
  };

  async function send(name, data = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(),
      ["gtaPreview", "gtaDiscard"].includes(name) ? 120000 : 30000);
    try {
      const response = await fetch(
        `https://${GetParentResourceName()}/${name}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=UTF-8" },
          body: JSON.stringify(data),
          signal: controller.signal,
        },
      );
      if (!response.ok)
        throw new Error(
          text("err_transport", "The menu service is unavailable."),
        );
      const result = await response.json();
      if (result.preview === true) previewGraphics = true;
      if (!result.ok)
        throw new Error(
          result.error ||
            text("err_action", "The action could not be completed."),
        );
      const value = result.data || {};
      if (name === "ready") {
        locale = value.locale || {};
        pendingGraphics = value.pendingGraphics === true;
        previewGraphics = value.graphicsPreview === true;
        if (previewGraphics) setTimeout(() =>
          window.FwPauseRequest("gtaPreviewResolve").catch(() => {}), 0);
        window.rumbleBoot = value;
        window.dispatchEvent(new CustomEvent("rumble:boot", { detail: value }));
        cacheKey = `${GetParentResourceName()}:confirmed-settings:v3:${value.cacheVersion || "default"}`;
        try {
          cache = JSON.parse(localStorage.getItem(cacheKey) || "{}");
        } catch {
          cache = {};
        }
        if (!cache || typeof cache !== "object" || Array.isArray(cache))
          cache = {};
        for (const [id, section] of Object.entries(cache)) {
          if (valid(section) && window.FwPauseSettingsCache) {
            window.FwPauseSettingsCache[id] = {
              ...section,
              rows: section.rows.map((row) => ({ ...row, locked: true })),
            };
          } else delete cache[id];
        }
      }
      if (name === "gtaCategory") record(data.menuId, value);
      if (name === "gtaSet" || name === "gtaStep") {
        pendingGraphics ||= value.pending === true;
        if (value.pending) graphicsMenuId = data.menuId;
        delete cache[data.menuId];
        save();
      }
      if (name === "gtaApply" || name === "gtaDiscard") {
        pendingGraphics = false;
        previewGraphics = false;
        graphicsMenuId = null;
        cache = {};
        save();
        window.dispatchEvent(new Event("rumble:graphicsResolved"));
      }
      if (name === "gtaPreview") previewGraphics = value.preview === true;
      return value;
    } catch (error) {
      if (error.name === "AbortError")
        throw new Error(
          text(
            "err_timeout",
            "The game did not respond. Close and reopen settings to retry.",
          ),
        );
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  function chooseGraphics(preview = false, error = "", allowCancel = false) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (choice) => {
        if (settled) return;
        settled = true;
        cancelDialog = null;
        window.dispatchEvent(new Event("rumble:graphicsDismiss"));
        resolve(choice);
      };
      const choices = preview
        ? (allowCancel ? ["keep", "revert", "cancel"] : ["keep", "revert"])
        : ["apply", "discard", "cancel"];
      const title = error || (preview
        ? text("graphics_preview_active", "Preview active. Inspect the game, then Keep or Revert.")
        : text("graphics_unsaved", "You have unapplied graphics changes."));

      cancelDialog = () => finish("cancel");
      window.dispatchEvent(new CustomEvent("rumble:graphicsPrompt", {
        detail: {
          title,
          preview,
          allowCancel,
          choices: choices.map((choice) => ({
            value: choice,
            label: text("graphics_" + choice, choice[0].toUpperCase() + choice.slice(1)),
          })),
          resolve: finish,
        },
      }));
    });
  }

  async function resolvePreview(error = "", allowCancel = false) {
    while (previewGraphics) {
      const choice = await chooseGraphics(true, error, allowCancel);
      if (choice === "cancel") return { cancelled: true };
      try {
        return await send(choice === "keep" ? "gtaApply" : "gtaDiscard");
      } catch (failure) {
        error = failure.message;
      }
    }
    return {};
  }

  window.FwPauseRequest = (name, data = {}) => {
    const leaving =
      name === "close" ||
      (name === "action" && !["settings", "hudSettings"].includes(data.id));
    const ordered =
      leaving ||
      [
        "action",
        "gtaSet",
        "gtaStep",
        "gtaApply",
        "gtaPreview",
        "gtaPreviewResolve",
        "gtaDiscard",
        "setting",
        "graphicsSetState",
        "gtaCategory",
        "keyCategories",
        "keyCategory",
        "keyRebind",
      ].includes(name);
    if (!ordered) return send(name, data);
    if (queued >= 16)
      return Promise.reject(
        new Error(text("err_action", "Please wait for the current action.")),
      );
    queued++;
    const requestGeneration = generation;
    const task = chain
      .then(async () => {
        if (requestGeneration !== generation) throw new Error(text("err_settings_closed", "Settings closed."));
        const switchingSection = ["keyCategories", "keyCategory", "keyRebind"].includes(name)
          || (["gtaCategory", "gtaSet", "gtaStep"].includes(name)
            && graphicsMenuId !== null && data.menuId !== graphicsMenuId);
        if ((leaving || switchingSection) && previewGraphics) {
          const choice = await resolvePreview("", true);
          if (choice.cancelled) {
            if (switchingSection) throw new Error(text("err_apply_first", "Resolve graphics changes first."));
            return choice;
          }
        }
        if ((leaving || switchingSection) && pendingGraphics) {
          const choice = await chooseGraphics();
          if (choice === "cancel") {
            if (switchingSection) throw new Error(text("err_apply_first", "Resolve graphics changes first."));
            return { cancelled: true };
          }
          await send(choice === "apply" ? "gtaApply" : "gtaDiscard");
        }
        if (name === "gtaSet" || name === "gtaStep") return send(name, data);
        if (name === "gtaPreviewResolve") {
          if (previewGraphics) await send("action", { id: "settings" });
          return resolvePreview();
        }
        if (name === "gtaPreview") {
          try { await send(name, data); }
          catch (error) {
            if (!previewGraphics) throw error;
            return resolvePreview(error.message);
          }
          return resolvePreview();
        }
        if (name === "action" && ["settings", "hudSettings"].includes(data.id))
          await window.FwPauseCaptureBackdrop?.();
        return send(name, data);
      })
      .finally(() => queued--);
    chain = task.catch(() => {});
    return task;
  };
  window.addEventListener("message", (event) => {
    if (event.data?.type === "close") {
      generation++;
      cancelDialog?.();
      pendingGraphics = previewGraphics;
      if (!previewGraphics) graphicsMenuId = null;
    }
    if (event.data?.type !== "clearMenuCache") return;
    cache = {};
    save();
    if (window.FwPauseSettingsCache)
      for (const key of Object.keys(window.FwPauseSettingsCache))
        delete window.FwPauseSettingsCache[key];
    location.reload();
  });
})();

