import { R, ReactDOM, p } from "./vendor.js";

const { useCallback, useEffect, useRef, useState } = R;

const COPY = {
  ro: {
    mic: "TEST MICROFON", output: "TEST CĂȘTI",
    micInput: "INTRARE MICROFON", micDevice: "Microfon", defaultInput: "Dispozitiv implicit",
    startMic: "Pornește testul microfonului", stopMic: "Oprește testul",
    testHeadphones: "Redă sunet de test", micActive: "MICROFON ACTIV · ASCULTARE LOCALĂ",
    idle: "INACTIV", headphonesHint: "Folosește căști pentru a evita ecoul. Alege microfonul căștilor dacă Windows folosește alt dispozitiv. Vocea este redată doar local.",
    permission: "Permite accesul la microfon pentru interfața FiveM.",
    micUnavailable: "Microfonul nu este disponibil în acest client NUI.",
    micDenied: "Accesul la microfon a fost refuzat. Verifică permisiunile FiveM/Windows.",
    micError: "Nu am putut porni testul microfonului.", outputDone: "Sunetul de test a fost redat.",
    searchSettings: "Caută în setări…", noSettings: "Nu există setări care corespund căutării.",
  },
  en: {
    mic: "MICROPHONE TEST", output: "HEADPHONE TEST",
    micInput: "MICROPHONE INPUT", micDevice: "Microphone", defaultInput: "Default device",
    startMic: "Start microphone test", stopMic: "Stop test",
    testHeadphones: "Play test sound", micActive: "MICROPHONE ACTIVE · LOCAL MONITOR",
    idle: "IDLE", headphonesHint: "Use headphones to avoid echo. Select your headset microphone if Windows is using another input. Audio stays local.",
    permission: "Allow microphone access for the FiveM interface.",
    micUnavailable: "Microphone access is unavailable in this NUI client.",
    micDenied: "Microphone access was denied. Check FiveM/Windows permissions.",
    micError: "Could not start microphone test.", outputDone: "The test tone was played.",
    searchSettings: "Search settings…", noSettings: "No settings match your search.",
  },
};

const localeOf = (boot) => String(boot?.localeCode || "en").toLowerCase().split("-")[0];
const textFor = (boot, key) => COPY[localeOf(boot)]?.[key] || COPY.en[key] || key;

function SettingsSearch({ list, boot }) {
  const t = (key) => textFor(boot, key);
  const [query, setQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  useEffect(() => {
    if (!list?.isConnected) return;
    const applyFilter = () => {
      const normalized = query.trim().toLocaleLowerCase();
      const rows = [...list.querySelectorAll(".st-row")];
      let matched = 0;

      rows.forEach((row) => {
        const wrapper = row.parentElement || row;
        const content = (wrapper.textContent || row.textContent || "").toLocaleLowerCase();
        const visible = !normalized || content.includes(normalized);
        wrapper.hidden = !visible;
        if (visible) matched += 1;
      });

      setMatchCount((current) => current === matched ? current : matched);
    };

    applyFilter();
    const observer = new MutationObserver(applyFilter);
    observer.observe(list, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      list.querySelectorAll(".st-row").forEach((row) => {
        const wrapper = row.parentElement || row;
        wrapper.hidden = false;
      });
    };
  }, [list, query]);

  return p.jsxs("div", {
    className: "rumble-settings-search-host",
    children: [
      p.jsxs("label", {
        className: "rumble-settings-search",
        children: [
          p.jsx("svg", {
            className: "rumble-settings-search-icon",
            viewBox: "0 0 24 24",
            "aria-hidden": "true",
            focusable: "false",
            children: p.jsxs("g", {
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                p.jsx("circle", { cx: 10.8, cy: 10.8, r: 6.7 }, "search-circle"),
                p.jsx("path", { d: "m16 16 4.2 4.2" }, "search-handle"),
              ],
            }),
          }),
          p.jsx("input", {
            type: "search",
            autoComplete: "off",
            spellCheck: false,
            placeholder: t("searchSettings"),
            "aria-label": t("searchSettings"),
            value: query,
            onChange: (event) => setQuery(event.target.value),
          }),
        ],
      }),
      query.trim() && matchCount === 0 && p.jsx("p", {
        className: "rumble-settings-search-empty",
        role: "status",
        children: t("noSettings"),
      }),
    ],
  });
}

function VoicePanel({ boot }) {
  const t = (key) => textFor(boot, key);
  const [status, setStatus] = useState(t("idle"));
  const [statusState, setStatusState] = useState("idle");
  const [running, setRunning] = useState(false);
  const [inputDevices, setInputDevices] = useState([]);
  const [selectedInputId, setSelectedInputId] = useState("");
  const barsRef = useRef(null);
  const voiceRef = useRef(null);
  const generationRef = useRef(0);
  const bootRef = useRef(boot);
  bootRef.current = boot;

  const cleanSession = useCallback((session) => {
    if (!session) return;
    cancelAnimationFrame(session.raf || 0);
    cancelAnimationFrame(session.outputRaf || 0);
    window.clearTimeout(session.timeout || 0);
    try { session.stream?.getTracks().forEach((track) => track.stop()); } catch {}
    try {
      session.source?.disconnect();
      session.analyser?.disconnect();
      session.gain?.disconnect();
    } catch {}
    for (const oscillator of session.oscillators || []) {
      try { oscillator.stop(); oscillator.disconnect(); } catch {}
    }
    if (session.context && session.context.state !== "closed") {
      session.context.close().catch(() => {});
    }
  }, []);

  const stop = useCallback(() => {
    generationRef.current += 1;
    const session = voiceRef.current;
    voiceRef.current = null;
    cleanSession(session);
    setRunning(false);
    setStatus(textFor(bootRef.current, "idle"));
    setStatusState("idle");
    barsRef.current?.querySelectorAll("i").forEach((bar) => bar.style.setProperty("--bar-level", ".08"));
  }, [cleanSession]);

  useEffect(() => {
    const stopWhenHidden = () => { if (document.hidden) stop(); };
    window.addEventListener("pagehide", stop);
    document.addEventListener("visibilitychange", stopWhenHidden);
    return () => {
      window.removeEventListener("pagehide", stop);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      const session = voiceRef.current;
      voiceRef.current = null;
      cleanSession(session);
    };
  }, [stop, cleanSession]);

  const startMicrophone = async () => {
    if (voiceRef.current?.stream) {
      stop();
      return;
    }
    if (voiceRef.current) {
      const previousSession = voiceRef.current;
      voiceRef.current = null;
      cleanSession(previousSession);
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus(t("micUnavailable"));
      setStatusState("error");
      return;
    }

    const generation = ++generationRef.current;
    let pendingStream = null;
    let pendingContext = null;
    const requestedDeviceId = selectedInputId;
    setStatus(t("permission"));
    setStatusState("waiting");

    try {
      const audioOptions = {
        echoCancellation: { ideal: true },
        noiseSuppression: { ideal: true },
        autoGainControl: { ideal: true },
        sampleRate: { ideal: 48000 },
        channelCount: { ideal: 1 },
        ...(requestedDeviceId ? { deviceId: { exact: requestedDeviceId } } : {}),
      };
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: audioOptions });
      } catch (captureError) {
        if (!requestedDeviceId || !["OverconstrainedError", "NotFoundError"].includes(captureError?.name)) {
          throw captureError;
        }
        setSelectedInputId("");
        const { deviceId, ...fallbackAudio } = audioOptions;
        stream = await navigator.mediaDevices.getUserMedia({ audio: fallbackAudio });
      }
      pendingStream = stream;
      const devices = typeof navigator.mediaDevices.enumerateDevices === "function"
        ? await navigator.mediaDevices.enumerateDevices().catch(() => [])
        : [];
      const microphones = devices
        .filter((device) => device.kind === "audioinput")
        .map((device, index) => ({
          id: device.deviceId,
          label: device.label || `${t("micDevice")} ${index + 1}`,
        }));
      setInputDevices(microphones);
      if (generation !== generationRef.current || !barsRef.current?.isConnected) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error(t("micUnavailable"));
      let context;
      try {
        context = new AudioContextClass({ latencyHint: "interactive", sampleRate: 48000 });
      } catch {
        context = new AudioContextClass({ latencyHint: "interactive" });
      }
      pendingContext = context;
      if (context.state === "suspended") await context.resume();
      if (generation !== generationRef.current || !barsRef.current?.isConnected) {
        stream.getTracks().forEach((track) => track.stop());
        pendingStream = null;
        await context.close().catch(() => {});
        pendingContext = null;
        return;
      }

      const source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.72;

      const gain = context.createGain();
      gain.gain.setValueAtTime(0.86, context.currentTime);

      // Keep the monitoring path clean. The analyser is a parallel branch,
      // not an audio effect in the signal path.
      source.connect(analyser);
      source.connect(gain);
      gain.connect(context.destination);

      const session = {
        stream, context, source, analyser, gain,
        oscillators: [], raf: 0, outputRaf: 0, timeout: 0,
      };
      voiceRef.current = session;
      pendingContext = null;
      stream.getAudioTracks().forEach((track) => {
        track.addEventListener("ended", () => {
          if (voiceRef.current === session) stop();
        }, { once: true });
      });

      const bars = [...(barsRef.current?.querySelectorAll("i") || [])];
      const samples = new Uint8Array(analyser.fftSize);
      const animate = () => {
        if (voiceRef.current !== session || !barsRef.current?.isConnected) return;
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const sample of samples) {
          const delta = (sample - 128) / 128;
          sum += delta * delta;
        }
        const level = Math.min(1, Math.sqrt(sum / samples.length) * 4.8);
        const time = performance.now() * 0.004;
        bars.forEach((bar, index) => {
          const ripple = Math.abs(Math.sin((index / bars.length) * Math.PI * 2 + time));
          bar.style.setProperty("--bar-level", String(Math.max(0.07, level * (0.35 + ripple * 0.85))));
        });
        session.raf = requestAnimationFrame(animate);
      };
      animate();
      pendingStream = null;
      setRunning(true);
      setStatus(t("micActive"));
      setStatusState("active");
    } catch (error) {
      pendingStream?.getTracks().forEach((track) => track.stop());
      if (pendingContext && pendingContext.state !== "closed") {
        await pendingContext.close().catch(() => {});
      }
      if (generation !== generationRef.current || !barsRef.current?.isConnected) return;
      const denied = error?.name === "NotAllowedError" || error?.name === "SecurityError";
      setStatus(denied ? t("micDenied") : (error?.message || t("micError")));
      setStatusState("error");
      setRunning(false);
    }
  };

  const testHeadphones = async () => {
    const generation = generationRef.current;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error(t("micUnavailable"));

      let session = voiceRef.current;
      if (!session) {
        const context = new AudioContextClass({ latencyHint: "interactive" });
        if (context.state === "suspended") await context.resume();
        if (generation !== generationRef.current || !barsRef.current?.isConnected) {
          await context.close().catch(() => {});
          return;
        }
        session = { context, oscillators: [], stream: null, raf: 0, outputRaf: 0, timeout: 0 };
        voiceRef.current = session;
      } else if (session.context.state === "suspended") {
        await session.context.resume();
        if (generation !== generationRef.current || !barsRef.current?.isConnected) return;
      }

      const context = session.context;
      const startAt = context.currentTime + 0.03;
      [523.25, 659.25, 783.99].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const toneGain = context.createGain();
        const start = startAt + index * 0.28;
        const end = start + 0.26;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        toneGain.gain.setValueAtTime(0.0001, start);
        toneGain.gain.exponentialRampToValueAtTime(0.045, start + 0.035);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, end);
        oscillator.connect(toneGain);
        toneGain.connect(context.destination);
        oscillator.onended = () => {
          try { oscillator.disconnect(); toneGain.disconnect(); } catch {}
        };
        oscillator.start(start);
        oscillator.stop(end + 0.01);
        session.oscillators.push(oscillator);
      });

      setStatus(t("outputDone"));
      setStatusState("active");
      const bars = [...(barsRef.current?.querySelectorAll("i") || [])];
      const outputUntil = performance.now() + 920;
      const animateOutput = () => {
        if (voiceRef.current !== session || !barsRef.current?.isConnected) return;
        const active = performance.now() < outputUntil;
        const time = performance.now() * 0.018;
        bars.forEach((bar, index) => {
          const wave = Math.abs(Math.sin(index * 0.48 + time));
          bar.style.setProperty("--bar-level", String(active ? 0.16 + wave * 0.78 : 0.08));
        });
        if (active) session.outputRaf = requestAnimationFrame(animateOutput);
      };
      animateOutput();

      window.clearTimeout(session.timeout);
      session.timeout = window.setTimeout(() => {
        if (voiceRef.current !== session) return;
        if (session.stream) {
          setStatus(t("micActive"));
          setStatusState("active");
        } else {
          stop();
        }
      }, 1100);
    } catch (error) {
      if (generation !== generationRef.current || !barsRef.current?.isConnected) return;
      setStatus(error?.message || t("micError"));
      setStatusState("error");
    }
  };

  return p.jsxs("section", {
    className: "rumble-voice-panel",
    children: [
      p.jsxs("div", {
        className: "rumble-voice-panel__head",
        children: [
          p.jsxs("div", { children: [p.jsx("span", { className: "rumble-eyebrow", children: "RUMBLE / AUDIO TOOLS" }), p.jsxs("h3", { children: [t("mic"), " & ", t("output")] })] }),
          p.jsx("span", { className: "rumble-voice-status", "data-state": statusState, children: status }),
        ],
      }),
      p.jsxs("label", {
        className: "rumble-voice-device",
        children: [
          p.jsx("span", { children: t("micInput") }),
          p.jsxs("select", {
            value: selectedInputId,
            disabled: running,
            onChange: (event) => setSelectedInputId(event.target.value),
            children: [
              p.jsx("option", { value: "", children: t("defaultInput") }),
              ...inputDevices.map((device) => p.jsx("option", {
                value: device.id,
                children: device.label,
              }, device.id || device.label)),
            ],
          }),
        ],
      }),
      p.jsxs("div", {
        className: "rumble-voice-visual",
        children: [
          p.jsx("div", { className: "rumble-voice-bars", "aria-hidden": "true", ref: barsRef, children: Array.from({ length: 28 }, (_, index) => p.jsx("i", { style: { "--bar-level": ".08" } }, index)) }),
          p.jsx("span", { className: "rumble-voice-visual__label", children: "MIC INPUT" }),
        ],
      }),
      p.jsxs("div", {
        className: "rumble-voice-actions",
        children: [
          !running
            ? p.jsx("button", { type: "button", className: "rumble-voice-primary", onClick: startMicrophone, children: t("startMic") })
            : p.jsx("button", { type: "button", className: "rumble-voice-stop", onClick: stop, children: t("stopMic") }),
          p.jsx("button", { type: "button", className: "rumble-voice-secondary", onClick: testHeadphones, children: t("testHeadphones") }),
        ],
      }),
      p.jsx("p", { className: "rumble-voice-help", children: t("headphonesHint") }),
      p.jsx("p", { className: "rumble-voice-error", role: "status", "aria-live": "polite", children: statusState === "error" ? status : t("permission") }),
    ],
  });
}


function GraphicsPrompt({ dialog }) {
  const buttonsRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const buttons = () => [...(buttonsRef.current?.querySelectorAll("button") || [])];
    buttons()[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        dialog.resolve(dialog.preview && !dialog.allowCancel ? "revert" : "cancel");
        return;
      }
      if (event.key !== "Tab") return;
      const items = buttons();
      if (!items.length) return;
      const activeIndex = items.indexOf(document.activeElement);
      event.preventDefault();
      items[(activeIndex + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      previous?.focus?.();
    };
  }, [dialog]);

  return p.jsxs("div", {
    className: `rumble-modal${dialog.preview ? " rumble-preview-modal" : ""}`,
    role: "dialog",
    "aria-modal": true,
    "aria-labelledby": "rumble-graphics-title",
    children: [
      p.jsx("h2", { id: "rumble-graphics-title", children: dialog.title }),
      p.jsx("div", {
        ref: buttonsRef,
        children: dialog.choices.map((choice) => p.jsx("button", {
          type: "button",
          onClick: () => dialog.resolve(choice.value),
          children: choice.label,
        }, choice.value)),
      }),
    ],
  });
}

function BridgeUnavailable({ boot, onDismiss }) {
  const [error, setError] = useState("");
  const buttonsRef = useRef(null);
  const locale = boot?.locale || {};
  const label = (key, fallback) => locale[key] || fallback;

  useEffect(() => {
    const previous = document.activeElement;
    const buttons = () => [...(buttonsRef.current?.querySelectorAll("button") || [])];
    buttons().at(-1)?.focus();
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      buttons().at(-1)?.click();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      previous?.focus?.();
    };
  }, []);

  const resume = async () => {
    try {
      await request("action", { id: "resume" });
      onDismiss();
    } catch (failure) {
      setError(failure?.message || "Could not resume the game.");
    }
  };

  return p.jsxs("section", {
    className: "rumble-modal",
    role: "alertdialog",
    "aria-modal": true,
    children: [
      p.jsx("p", { children: label("bridge_unavailable", "The native menu bridge did not respond.") }),
      error && p.jsx("p", { role: "alert", children: error }),
      p.jsxs("div", {
        ref: buttonsRef,
        children: [
          p.jsx("button", { type: "button", onClick: () => window.location.reload(), children: label("bridge_retry", "Retry") }),
          p.jsx("button", { type: "button", onClick: resume, children: label("menu_resume", "Resume") }),
        ],
      }),
    ],
  });
}

function SettingsToolsApp() {
  const [view, setView] = useState(null);
  const [boot, setBoot] = useState(window.rumbleBoot || {});
  const [graphicsDialog, setGraphicsDialog] = useState(null);
  const [bridgeUnavailable, setBridgeUnavailable] = useState(false);
  const [targets, setTargets] = useState({ search: null, voice: null, list: null, info: null });
  const localeCode = localeOf(boot);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.data?.type === "open") setView(event.data.view || null);
      if (event.data?.type === "close") {
        setView(null);
        setGraphicsDialog(null);
        setBridgeUnavailable(false);
      }
    };
    const onBoot = (event) => setBoot(event.detail || {});
    const onGraphicsPrompt = (event) => setGraphicsDialog(event.detail || null);
    const onGraphicsDismiss = () => setGraphicsDialog(null);
    const onBridgeUnavailable = () => setBridgeUnavailable(true);
    window.addEventListener("message", onMessage);
    window.addEventListener("rumble:boot", onBoot);
    window.addEventListener("rumble:graphicsPrompt", onGraphicsPrompt);
    window.addEventListener("rumble:graphicsDismiss", onGraphicsDismiss);
    window.addEventListener("rumble:bridgeUnavailable", onBridgeUnavailable);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("rumble:boot", onBoot);
      window.removeEventListener("rumble:graphicsPrompt", onGraphicsPrompt);
      window.removeEventListener("rumble:graphicsDismiss", onGraphicsDismiss);
      window.removeEventListener("rumble:bridgeUnavailable", onBridgeUnavailable);
    };
  }, []);

  useEffect(() => {
    if (view !== "settings") {
      setTargets({ search: null, voice: null, list: null, info: null });
      return;
    }

    let searchHost = null;
    let voiceHost = null;
    let searchList = null;
    let voiceInfo = null;
    let queued = false;
    let active = true;
    let syncFrame = 0;
    const isVoiceSelected = () => Boolean(
      document.querySelector('.st-tab[data-section="voice"][aria-selected="true"]')
    );

    const sync = () => {
      queued = false;
      syncFrame = 0;
      if (!active) return;
      const list = document.querySelector(".st-list");
      const info = document.querySelector(".st-info");
      const voiceSelected = document.querySelector('.st-tab[data-section="voice"][aria-selected="true"]');
      const displaySelected = document.querySelector('.st-tab[data-section="display"][aria-selected="true"]');
      const activeRow = list?.querySelector(".st-row.is-active");
      const activeLabel = activeRow?.querySelector(".st-label")?.textContent?.trim() || "";
      const targetSetting = !!displaySelected && /(?:target|reticle|crosshair)/i.test(activeLabel);
      const targetValue = activeRow?.querySelector(".st-value")?.textContent?.trim().toLowerCase() || "";
      const targetStyle = /complex/.test(targetValue) ? "complex" : /hybrid/.test(targetValue) ? "hybrid" : "simple";
      const emblem = info?.querySelector(".st-emblem");
      if (emblem) {
        emblem.classList.toggle("rumble-target-preview-active", targetSetting);
        if (targetSetting) {
          if (emblem.dataset.rumbleTargetStyle !== targetStyle) {
            emblem.dataset.rumbleTargetStyle = targetStyle;
          }
        } else if (emblem.hasAttribute("data-rumble-target-style")) {
          delete emblem.dataset.rumbleTargetStyle;
        }
      }

      if (list) {
        if (!searchHost || searchHost.parentElement !== list) {
          searchHost?.remove();
          searchHost = document.createElement("div");
          searchHost.className = "rumble-settings-search-host";
          list.insertBefore(searchHost, list.firstChild);
          searchList = list;
        }
      } else {
        searchHost?.remove();
        searchHost = null;
        searchList = null;
      }

      if (voiceSelected && info) {
        if (!voiceHost || voiceHost.parentElement !== info) {
          voiceHost?.remove();
          voiceHost = document.createElement("div");
          voiceHost.className = "rumble-voice-react-host";
          info.appendChild(voiceHost);
          voiceInfo = info;
        }
        info.classList.add("rumble-voice-active");
        info.querySelector(".st-emblem")?.setAttribute("data-rumble-voice-hidden", "true");
      } else {
        voiceHost?.remove();
        voiceHost = null;
        if (voiceInfo) {
          voiceInfo.classList.remove("rumble-voice-active");
          voiceInfo.querySelector('.st-emblem[data-rumble-voice-hidden="true"]')?.removeAttribute("data-rumble-voice-hidden");
        }
        voiceInfo = null;
      }

      setTargets((current) => {
        if (current.search === searchHost && current.voice === voiceHost && current.list === searchList && current.info === voiceInfo) return current;
        return { search: searchHost, voice: voiceHost, list: searchList, info: voiceInfo };
      });
    };

    const scheduleSync = () => {
      if (!active || queued) return;
      queued = true;
      syncFrame = requestAnimationFrame(sync);
    };

    const observer = new MutationObserver(scheduleSync);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-selected", "class"],
    });
    sync();

    return () => {
      active = false;
      observer.disconnect();
      if (syncFrame) cancelAnimationFrame(syncFrame);
      searchHost?.remove();
      voiceHost?.remove();
      if (voiceInfo) {
        voiceInfo.classList.remove("rumble-voice-active");
        voiceInfo.querySelector('.st-emblem[data-rumble-voice-hidden="true"]')?.removeAttribute("data-rumble-voice-hidden");
      }
      document.querySelector(".st-emblem.rumble-target-preview-active")?.classList.remove("rumble-target-preview-active");
      document.querySelector(".st-emblem[data-rumble-target-style]")?.removeAttribute("data-rumble-target-style");
    };
  }, [view]);

  const showSettingsPortals = view === "settings";
  const portals = [];
  if (showSettingsPortals && targets.search && targets.list) {
    portals.push(ReactDOM.createPortal(p.jsx(SettingsSearch, { list: targets.list, boot }), targets.search, "settings-search"));
  }
  if (showSettingsPortals && targets.voice && targets.info) {
    portals.push(ReactDOM.createPortal(p.jsx(VoicePanel, { boot }), targets.voice, "voice-panel"));
  }
  if (graphicsDialog) portals.push(p.jsx(GraphicsPrompt, { dialog: graphicsDialog }, "graphics-prompt"));
  if (bridgeUnavailable) {
    portals.push(p.jsx(BridgeUnavailable, { boot, onDismiss: () => setBridgeUnavailable(false) }, "bridge-unavailable"));
  }

  return portals.length ? p.jsxs(p.Fragment, { children: portals }) : null;
}

export { SettingsToolsApp };
