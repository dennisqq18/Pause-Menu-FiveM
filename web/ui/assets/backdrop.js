




















































(() => {
  let renderer,
    canvas,
    inFlight,
    captured = false;
  const realGame = typeof window.GetParentResourceName === "function";
  async function capture() {
    if (
      !realGame ||
      captured ||
      window.rumbleBoot?.backdrop?.enabled === false ||
      document.querySelector(".st")
    )
      return;
    if (inFlight) return inFlight;
    inFlight = (async () => {
      try {
        const { GameRender } = await import("./game-render.js");
        renderer ||= new GameRender();
        canvas ||= document.createElement("canvas");
        canvas.style.cssText =
          "position:fixed;left:-2000px;top:0;width:960px;height:540px;pointer-events:none";
        if (!canvas.isConnected) document.body.appendChild(canvas);
        renderer.setZoom(0.5);
        renderer.setTargetFps(30);
        renderer.renderToTarget(canvas);
        const start = renderer.framesRendered();
        const deadline = performance.now() + 900;
        while (performance.now() < deadline) {
          await new Promise((resolve) => setTimeout(resolve, 34));
          if (renderer.framesRendered() < start + 2) continue;
          const ctx = canvas.getContext("2d");
          const pixels = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height,
          ).data;
          let light = 0;
          for (let n = 0; n < pixels.length; n += 1604)
            light += pixels[n] + pixels[n + 1] + pixels[n + 2];
          if (light < 60) continue; 
          document.documentElement.style.setProperty(
            "--fw-world",
            `url("${canvas.toDataURL("image/jpeg", 0.85)}")`,
          );
          document.documentElement.classList.add("fw-world-ready");
          captured = true;
          return;
        }
      } catch (error) {
        console.warn("[rumble-pausemenu] Scene capture:", error.message);
      } finally {
        renderer?.stop();
        canvas?.remove();
      }
    })().finally(() => {
      inFlight = null;
    });
    return inFlight;
  }
  window.FwPauseCaptureBackdrop = capture;
  if (realGame) {
    let menuOpen = false;
    new MutationObserver(() => {
      const open = !!document.querySelector(".qm");
      if (open === menuOpen) return;
      menuOpen = open;
      if (!open) captured = false;
      if (open) {
        capture();
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();










