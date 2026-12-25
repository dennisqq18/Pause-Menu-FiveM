



















































(() => {
  let boot = {};
  window.addEventListener("rumble:boot", (e) => {
    boot = e.detail || {};
    document.documentElement.lang = boot.localeCode || "en";
    document.documentElement.dir = /^(ar|he|fa|ur)(-|$)/.test(
      boot.localeCode || "",
    )
      ? "rtl"
      : "ltr";
  });
  window.addEventListener("message", (e) => {
    if (e.data?.type === "nativePrompt") {
      document.documentElement.classList.toggle(
        "rumble-native-prompt",
        e.data.on === true,
      );
    }
    if (e.data?.type === "close") {
      document.documentElement.classList.remove("rumble-native-prompt");
    }
    if (e.data?.type === "bridgeUnavailable") {
      window.dispatchEvent(new Event("rumble:bridgeUnavailable"));
    }
  });
  
  window.addEventListener(
    "keydown",
    (e) => {
      const dialog =
        document.querySelector(".rumble-modal") ||
        document.querySelector('[aria-modal="true"]');
      if (!dialog) return;
      
      if (dialog.querySelector("#rumble-graphics-title")) return;
      if (e.key !== "Tab") return;
      const elements = [
        ...dialog.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), [tabindex="0"]',
        ),
      ];
      if (!elements.length) return;
      const index = elements.indexOf(document.activeElement);
      e.preventDefault();
      elements[
        (index + (e.shiftKey ? -1 : 1) + elements.length) % elements.length
      ].focus();
    },
    true,
  );
  
  const held = new Map();
  const mapping = {
    0: "Enter",
    1: "Escape",
    4: "q",
    5: "e",
    12: "ArrowUp",
    13: "ArrowDown",
    14: "ArrowLeft",
    15: "ArrowRight",
  };
  let controllerTimer = 0;

  const pollController = () => {
    const menuActive = document.querySelector(".qm, .st, .rumble-modal");
    if (
      !boot.controller ||
      document.hidden ||
      document.documentElement.classList.contains("rumble-native-prompt") ||
      !menuActive
    ) {
      held.clear();
      controllerTimer = window.setTimeout(pollController, 250);
      return;
    }

    const pad = [...(navigator.getGamepads?.() || [])].find(Boolean);
    if (!pad) {
      held.clear();
      controllerTimer = window.setTimeout(pollController, 120);
      return;
    }

    const now = performance.now();
    let inputActive = false;
    for (const [index, key] of Object.entries(mapping)) {
      if (!pad.buttons[index]?.pressed) {
        held.delete(index);
        continue;
      }
      inputActive = true;
      if (held.has(index) && Number(index) < 12) continue;
      if (held.has(index) && now - held.get(index) < 220) continue;
      held.set(index, now);
      const dialog = document.querySelector('.rumble-modal, [aria-modal="true"]');
      if (dialog && key === "Enter") {
        if (dialog.contains(document.activeElement)) document.activeElement?.click();
        continue;
      }
      if (dialog && key.startsWith("Arrow")) {
        const list = [...dialog.querySelectorAll("button:not(:disabled)")],
          at = list.indexOf(document.activeElement);
        if (list.length) {
          list[
            (at +
              (key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1) +
              list.length) %
              list.length
          ]?.focus();
        }
        continue;
      }
      window.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    }

    controllerTimer = window.setTimeout(pollController, inputActive ? 50 : 90);
  };

  controllerTimer = window.setTimeout(pollController, 90);
  window.addEventListener("pagehide", () => window.clearTimeout(controllerTimer), { once: true });
})();










