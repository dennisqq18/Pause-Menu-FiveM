




















































import { C0, Fg, Gg, He, O0, R, a0, lg, p, ui, z0 } from "./vendor.js";
import { SettingsToolsApp } from "./settings-tools.js?v=1.3.3";
import { locale as defaultLocale } from "./preview-locale.js";
async function ae(i, c = {}) {
  if (!ui) {
    const { mock: d } = await C0(
      async () => {
        const { mock: h } = await import("./preview.js?v=map3");
        return { mock: h };
      },
      [],
      import.meta.url,
    );
    return await d(i, c);
  }
  if (window.FwPauseRequest) return window.FwPauseRequest(i, c);
  const r = await fetch(`https://${Fg}/${i}`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(c),
  });
  if (!r.ok) throw new Error("The interface service is unavailable.");
  const f = await r.json();
  if (!f.ok) throw new Error(f.error);
  return f.data;
}
const jt = {
    ready: () => ae("ready"),
    close: () => ae("close"),
    action: (i) => ae("action", { id: i }),
    setting: (i, c) => ae("setting", { id: i, value: c }),
    reset: () => ae("setting", { reset: !0 }),
    keybinds: () => ae("keybinds"),
    gtaSettings: (i) => ae("gtaSettings", { ids: i }),
    gtaCategory: (i) => ae("gtaCategory", { menuId: i }),
    keyCategories: () => ae("keyCategories"),
    keyCategory: (i) => ae("keyCategory", { entry: i }),
    keyRebind: (i, c, r) => ae("keyRebind", { entry: i, row: c, slot: r }),
    gtaSet: (i, c, r) => ae("gtaSet", { menuId: i, id: c, value: r }),
    gtaStep: (i, c, r) => ae("gtaStep", { menuId: i, id: c, dir: r }),
    gtaApply: () => ae("gtaApply"),
    gtaPreview: () => ae("gtaPreview"),
    graphicsState: () => ae("graphicsState"),
    graphicsSetState: (i) => ae("graphicsSetState", { disabled: i }),
    sound: (i) => ae("sound", { name: i }),
    legendSelect: (i, c, r) =>
      ae("legendSelect", { index: i, name: c, icon: r }),
    legendToggle: (i, c, r) =>
      ae("legendToggle", { index: i, name: c, icon: r }),
    legendCycle: (i, c, r, f, t) =>
      ae("legendCycle", { index: i, dir: c, name: r, icon: f, location: t }),
    legendRect: (i) => ae("legendRect", i),
    legendRelease: () => ae("legendRelease"),
    legendClose: () => ae("legendClose"),
  },
  M0 =
    !new URLSearchParams(location.search).has("still") &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  Ig = {
    accent: "#D4AF57",
    accentText: "#15140E",
    panel: "#23211F",
    text: "#F2F0E9",
    danger: "#F0083C",
  };
function Wm(i) {
  if (typeof i != "string") return null;
  let c = i.trim().replace(/^#/, "");
  return (
    /^[0-9a-f]{3}$/i.test(c) && (c = c.replace(/./g, (r) => r + r)),
    /^[0-9a-f]{6}$/i.test(c)
      ? [0, 2, 4].map((r) => parseInt(c.slice(r, r + 2), 16))
      : null
  );
}
const Nc = (i, c, r) => i.map((f, d) => Math.round(f + (c[d] - f) * r)),
  In = (i) => `rgb(${i.join(", ")})`,
  Ka = (i, c) => `rgba(${i.join(", ")}, ${c})`,
  Fm = [255, 255, 255],
  Im = [0, 0, 0];
function Pg(i) {
  const c = (m) => Wm(i?.[m]) ?? Wm(Ig[m]),
    r = c("accent"),
    f = c("accentText"),
    d = c("panel"),
    h = c("text"),
    y = c("danger"),
    T = {
      "--accent": In(r),
      "--accent-dim": In(Nc(r, Im, 0.22)),
      "--accent-light": In(Nc(r, Fm, 0.28)),
      "--accent-soft": Ka(r, 0.18),
      "--accent-ink": In(Nc(r, Im, 0.55)),
      "--on-accent": In(f),
      "--text": In(h),
      "--text-dim": Ka(h, 0.82),
      "--muted": Ka(h, 0.55),
      "--danger": In(y),
      "--row": Ka(d, 0.74),
      "--row-strong": Ka(d, 0.86),
      "--row-hover": Ka(Nc(d, Fm, 0.14), 0.82),
    },
    S = document.documentElement.style;
  for (const [m, E] of Object.entries(T)) S.setProperty(m, E);
}
const D0 = { ...defaultLocale },
  t1 = (i) => {
    Object.assign(D0, defaultLocale);
    for (const c in i) typeof i[c] == "string" && i[c].trim() && (D0[c] = i[c]);
  },
  P = (i, ...c) => {
    const r = D0[i];
    if (r === void 0) return i;
    let f = 0;
    return c.length ? r.replace(/%s/g, () => String(c[f++] ?? "")) : r;
  },
  R0 = R.createContext(null);
function e1({ children: i }) {
  const [c, r] = R.useState(null),
    [f, d] = R.useState(null),
    [h, y] = R.useState(null),
    [T, S] = R.useState(""),
    [m, E] = R.useState(null),
    C = R.useRef(null),
    [q, Q] = R.useState(null),
    [k, $] = R.useState(!1),
    [bt, I] = R.useState(!1),
    viewRevision = R.useRef(0),
    closeAnimationTimer = R.useRef(0),
    confirmedSettings = R.useRef({}),
    pendingSettings = R.useRef(new Map()),
    syncSettings = R.useCallback(() => {
      const next = { ...confirmedSettings.current };
      for (const [id, pending] of pendingSettings.current) next[id] = pending.value;
      d(next);
    }, []),
    ct = R.useRef(0),
    tt = R.useRef(0),
    lt = R.useCallback((yt) => {
      yt && ($(yt.available === !0), I(yt.disabled === !0));
    }, []),
    Y = R.useCallback((yt) => {
      (Q(yt),
        window.clearTimeout(ct.current),
        (ct.current = window.setTimeout(() => Q(null), 3500)));
    }, []),
    X = R.useCallback(async () => {
      const yt = ++tt.current;
      try {
        const Tt = await jt.graphicsState();
        if (yt !== tt.current) return;
        lt(Tt);
      } catch {}
    }, [lt]);
  R.useEffect(() => {
    const initialRevision = viewRevision.current;
    const yt = (Tt) => {
      const ot = Tt.data;
      if (ot?.type === "open" || ot?.type === "close") viewRevision.current++;
      if (!(!ot || typeof ot != "object")) {
        if (ot.type === "open") {
          window.clearTimeout(closeAnimationTimer.current);
          closeAnimationTimer.current = 0;
          document.querySelector(".qm")?.classList.remove("is-closing");
          y(ot.view);
          S(ot.tab ?? "");
          ot.graphicsPack
            ? lt(ot.graphicsPack)
            : ot.view === "settings" && X();
        } else if (ot.type === "close") {
          const menu = document.querySelector(".qm");
          window.clearTimeout(closeAnimationTimer.current);
          if (!menu) {
            y(null);
          } else {
            menu.classList.add("is-closing");
            closeAnimationTimer.current = window.setTimeout(() => {
              closeAnimationTimer.current = 0;
              if (document.querySelector(".qm") === menu) y(null);
            }, 450);
          }
        } else if (ot.type === "locale") t1(ot.locale);
        else if (ot.type === "legend") {
          const St = ot.legend;
          St
            ? St.entries?.length
              ? ((C.current = St), E(St))
              : C.current
                ? E({
                    ...C.current,
                    highlight: St.highlight ?? C.current.highlight,
                  })
                : E(St)
            : E(null);
        }
      }
    };
    return (
      window.addEventListener("message", yt),
      jt
        .ready()
        .then((Tt) => {
          (Pg(Tt.colors),
            t1(Tt.locale),
            window.dispatchEvent(new CustomEvent("rumble:boot", { detail: Tt })),
            r(Tt),
            (confirmedSettings.current = Tt.settings),
            d(Tt.settings),
            initialRevision === viewRevision.current && y(Tt.view ?? null),
            initialRevision === viewRevision.current && S(Tt.tab ?? ""),
            lt(Tt.graphicsPack),
            X());
        })
        .catch(() =>
          window.dispatchEvent(
            new MessageEvent("message", {
              data: { type: "bridgeUnavailable" },
            }),
          ),
        ),
      () => {
        window.removeEventListener("message", yt);
        window.clearTimeout(closeAnimationTimer.current);
        closeAnimationTimer.current = 0;
      }
    );
  }, [lt, X]);
  const W = R.useCallback(
      (yt) => {
        jt.action(yt).catch((Tt) => Y(Tt.message));
      },
      [Y],
    ),
    gt = R.useCallback(() => {
      jt.close().catch((error) => Y(error.message));
    }, [Y]),
    xt = R.useCallback(
      (yt, Tt) => {
        const pending = { value: Tt };
        pendingSettings.current.set(yt, pending);
        syncSettings();
        jt.setting(yt, Tt)
          .then((saved) => { confirmedSettings.current = saved; })
          .catch((error) => Y(error.message))
          .finally(() => {
            if (pendingSettings.current.get(yt) === pending) pendingSettings.current.delete(yt);
            syncSettings();
          });
      },
      [Y, syncSettings],
    ),
    Kt = R.useCallback(() => {
      jt.reset()
        .then((saved) => { confirmedSettings.current = saved; syncSettings(); })
        .catch((yt) => Y(yt.message));
    }, [Y, syncSettings]),
    kt = R.useCallback(
      (yt) => {
        const Tt = ++tt.current;
        (I(yt),
          jt
            .graphicsSetState(yt)
            .then((ot) => {
              Tt === tt.current && lt(ot);
            })
            .catch((ot) => {
              Tt === tt.current && (X(), Y(ot.message));
            }));
      },
      [lt, Y, X],
    );
  return !c || !f
    ? null
    : p.jsx(R0.Provider, {
        value: {
          boot: c,
          settings: f,
          view: h,
          legend: m,
          tab: T,
          toast: q,
          action: W,
          close: gt,
          save: xt,
          reset: Kt,
          notify: Y,
          graphicsAvailable: k,
          graphicsDisabled: bt,
          setGraphicsDisabled: kt,
          refreshGraphicsPack: X,
        },
        children: i,
      });
}
function nu() {
  const i = R.useContext(R0);
  if (!i) throw new Error("useUI outside UIProvider");
  return i;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const l1 = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  U0 = (...i) =>
    i
      .filter((c, r, f) => !!c && c.trim() !== "" && f.indexOf(c) === r)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var n1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const a1 = R.forwardRef(
  (
    {
      color: i = "currentColor",
      size: c = 24,
      strokeWidth: r = 2,
      absoluteStrokeWidth: f,
      className: d = "",
      children: h,
      iconNode: y,
      ...T
    },
    S,
  ) =>
    R.createElement(
      "svg",
      {
        ref: S,
        ...n1,
        width: c,
        height: c,
        stroke: i,
        strokeWidth: f ? (Number(r) * 24) / Number(c) : r,
        className: U0("lucide", d),
        ...T,
      },
      [
        ...y.map(([m, E]) => R.createElement(m, E)),
        ...(Array.isArray(h) ? h : [h]),
      ],
    ),
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jn = (i, c) => {
  const r = R.forwardRef(({ className: f, ...d }, h) =>
    R.createElement(a1, {
      ref: h,
      iconNode: c,
      className: U0(`lucide-${l1(i)}`, f),
      ...d,
    }),
  );
  return ((r.displayName = `${i}`), r);
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const j0 = jn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const u1 = jn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nr = jn("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ii = jn("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const i1 = jn("Lock", [
  [
    "rect",
    {
      width: "18",
      height: "11",
      x: "3",
      y: "11",
      rx: "2",
      ry: "2",
      key: "1w4ew1",
    },
  ],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const H0 = jn("Navigation", [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c1 = jn("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Or = jn("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
function ai(i, c, r) {
  const f = i ? Array.from(i.querySelectorAll(c)) : [];
  f.length > 0 && Gg(f, r);
}
const s1 = 1080;
function f1() {
  const [i, c] = R.useState({ w: window.innerWidth, h: window.innerHeight });
  return (
    R.useLayoutEffect(() => {
      const r = () => {
        const d = document.documentElement.clientWidth || window.innerWidth,
          h = document.documentElement.clientHeight || window.innerHeight;
        d > 0 && h > 0 && c({ w: d, h });
      };
      r();
      const f = new ResizeObserver(r);
      return (
        f.observe(document.documentElement),
        window.addEventListener("resize", r),
        () => {
          (f.disconnect(), window.removeEventListener("resize", r));
        }
      );
    }, []),
    i
  );
}
function q0(i) {
  const { w: c, h: r } = f1(),
    f = (r / s1) * (i / 100);
  return { scale: f, width: c / f, height: r / f };
}
function wc({ uiScale: i, children: c, className: r = "" }) {
  const { scale: f, width: d, height: h } = q0(i);
  return p.jsx("div", {
    className: `stage ${r}`,
    style: { width: d, height: h, transform: `scale(${f})` },
    children: c,
  });
}
function Cr({ items: i, className: c = "" }) {
  return p.jsx("div", {
    className: `hints ${c}`,
    children: i.map(([r, f]) =>
      p.jsxs(
        "span",
        { className: "hint", children: [p.jsx("kbd", { children: r }), f] },
        f,
      ),
    ),
  });
}
const ti = [
    { id: "resume", key: "menu_resume" },
    { id: "map", key: "menu_map" },
    { id: "settings", key: "menu_settings" },
    { id: "achievements", key: "menu_achievements" },
    { id: "hub", key: "menu_hub" },
    { id: "legal", key: "menu_legal_information" },
    { id: "exit", key: "menu_exit" },
  ],
  r1 = 84,
  o1 = [
    ["0,0 520,0 260,300", "#292724"],
    ["520,0 845,0 700,260", "#35312A"],
    ["260,300 520,0 700,260", "#252321"],
    ["0,0 260,300 0,540", "#302D28"],
    ["260,300 700,260 480,650", "#211F1D"],
    ["0,540 260,300 480,650", "#2A2723"],
    ["700,260 845,0 845,520", "#302C25"],
    ["480,650 700,260 845,520", "#252321"],
    ["0,540 480,650 190,900", "#292622"],
    ["0,540 190,900 0,1080", "#201E1C"],
    ["190,900 480,650 420,1080", "#312D27"],
    ["0,1080 190,900 420,1080", "#242220"],
  ];
function CommunityPanel({ page, onCancel }) {
  const { boot } = nu();
  const [data, setData] = R.useState(null),
    [error, setError] = R.useState("");
  const load = R.useCallback(
    () =>
      ae("community")
        .then((value) => { setData(value); setError(""); })
        .catch((e) => setError(e.message)),
    [],
  );
  R.useEffect(() => {
    let active = true;
    const refresh = () =>
      ae("community")
        .then((v) => {
          if (active) {
            setData(v);
            setError("");
          }
        })
        .catch((e) => active && setError(e.message));
    refresh();
    const timer = page === "achievements" ? setInterval(refresh, 5000) : null;
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [page]);
  R.useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        onCancel();
      }
    };
    window.addEventListener("keydown", close, true);
    return () => window.removeEventListener("keydown", close, true);
  }, [onCancel]);
  const titles = {
    achievements: P("menu_achievements"),
    hub: String(boot.hubTitle || boot.brand + " " + P("menu_hub")).toUpperCase(),
    legal: P("menu_legal_information"),
  };
  const rows = data ? (page === "hub" ? data.rules : data.legal) || [] : [];
  return p.jsxs("section", {
    className: "community-screen",
    role: "dialog",
    "aria-modal": true,
    "aria-label": titles[page],
    children: [
      p.jsxs("header", {
        children: [
          p.jsx("h1", { children: titles[page] }),
          p.jsx("button", {
            className: "community-back",
            onClick: onCancel,
            autoFocus: true,
            children: "ESC  " + P("community_back"),
          }),
        ],
      }),
      error
        ? p.jsxs("div", {
            role: "alert",
            children: [
              error,
              p.jsx("button", {
                onClick: load,
                children: P("community_retry"),
              }),
            ],
          })
        : !data
          ? p.jsx("p", { children: P("community_loading") })
          : page === "achievements"
            ? p.jsxs("div", {
                className: "community-content",
                children: [
                  p.jsx("p", {
                    className: "community-intro",
                    children:
                      data.achievements.filter((a) => a.complete).length +
                      " / " +
                      data.achievements.length +
                      " " +
                      P("community_unlocked") +
                      " · " +
                      P("community_saved"),
                  }),
                  ...data.achievements.map((a) =>
                    p.jsxs(
                      "article",
                      {
                        className: "achievement-card",
                        children: [
                          p.jsxs("div", {
                            className: "achievement-heading",
                            children: [
                              p.jsx("h2", { children: a.title }),
                              p.jsx("span", {
                                children: P(
                                  a.complete
                                    ? "community_unlocked"
                                    : "community_progress",
                                ),
                              }),
                            ],
                          }),
                          p.jsx("p", { children: a.description }),
                          p.jsx("progress", {
                            max: a.target,
                            value: a.value,
                            "aria-label": a.title,
                          }),
                          p.jsx("small", {
                            children:
                              (a.value / a.divisor).toFixed(1) +
                              " / " +
                              (a.target / a.divisor).toFixed(0) +
                              " " +
                              a.unit,
                          }),
                        ],
                      },
                      a.id,
                    ),
                  ),
                ],
              })
            : p.jsxs("div", {
                className: "community-content",
                children: [
                  p.jsx("p", {
                    className: "community-intro",
                    children: P(
                      page === "hub"
                        ? "community_rules"
                        : "community_information",
                    ),
                  }),
                  ...rows.map((row, n) =>
                    p.jsxs(
                      "article",
                      {
                        className: "community-card",
                        children: [
                          p.jsx("h2", { children: row.title }),
                          p.jsx("p", { children: row.body }),
                        ],
                      },
                      n,
                    ),
                  ),
                ],
              }),
    ],
  });
}
function d1() {
  const { boot: i, settings: c, action: r } = nu(),
    [f, d] = R.useState(0),
    [h, y] = R.useState(null),
    T = R.useRef(null),
    menuItems = (i.menu || ti.map((item) => item.id))
      .map((id) => ti.find((item) => item.id === id))
      .filter(Boolean),
    S = (m) => {
      if (
        (jt.sound("select").catch(() => {}),
        ["achievements", "hub", "legal", "exit"].includes(m))
      )
        y(m);
      else r(m);
    };
  return (
    R.useEffect(() => {
      if (h) return;
      const m = (E) => {
        if (E.defaultPrevented || document.querySelector(".rumble-modal")) return;
        if (E.key === "ArrowUp" || E.key === "w")
          (jt.sound("nav").catch(() => {}),
            d((C) => (C + menuItems.length - 1) % menuItems.length));
        else if (E.key === "ArrowDown" || E.key === "s")
          (jt.sound("nav").catch(() => {}),
            d((C) => (C + 1) % menuItems.length));
        else if (E.key === "Enter" || E.key === " ") S(menuItems[f].id);
        else if (E.key === "Escape")
          (jt.sound("back").catch(() => {}), r("resume"));
        else return;
        E.preventDefault();
      };
      return (
        window.addEventListener("keydown", m),
        () => window.removeEventListener("keydown", m)
      );
    }),
    R.useEffect(() => {
      if (!M0) return;
      const m = z0({ root: T }).add(() => {
        (ai(T.current, ".qm-edge", {
          translateX: [-120, 0],
          duration: 240,
          ease: "out(3)",
        }),
          ai(T.current, ".hints", {
            opacity: [0, 1],
            duration: 200,
            delay: 140,
          }));
      });
      return () => m.revert();
    }, []),
    p.jsx(wc, {
      uiScale: c.uiScale,
      children: p.jsxs("div", {
        className: "qm",
        ref: T,
        children: [
          p.jsx("div", { className: "screen-tint" }),
          p.jsxs("div", {
            className: "qm-panel",
            children: [
              p.jsx("svg", {
                className: "qm-facets",
                viewBox: "0 0 845 1080",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                children: o1.map(([m, E]) =>
                  p.jsx("polygon", { points: m, fill: E }, m),
                ),
              }),
              p.jsxs("header", {
                className: "qm-head",
                children: [
                  p.jsx("small", { children: i.brand }),
                  p.jsx("h1", { children: P("menu_title") }),
                ],
              }),
              p.jsxs("nav", {
                className: "qm-list",
                inert: h ? true : void 0,
                role: "menu",
                "aria-label": P("menu_label"),
                children: [
                  p.jsx("span", {
                    className: "qm-indicator",
                    style: { transform: `translateY(${f * r1 + 6}px)` },
                  }),
                  menuItems.map((m, E) =>
                    p.jsx(
                      "button",
                      {
                        role: "menuitem",
                        className: `qm-item${E === f ? " is-active" : ""}`,
                        onMouseEnter: () => {
                          (E !== f && jt.sound("nav").catch(() => {}), d(E));
                        },
                        onFocus: () => d(E),
                        onClick: () => S(m.id),
                        children:
                          m.id === "hub"
                            ? String(i.hubTitle || i.brand + " " + P(m.key)).toUpperCase()
                            : P(m.key),
                      },
                      m.id,
                    ),
                  ),
                ],
              }),
            ],
          }),
          p.jsxs("svg", {
            className: "qm-edge",
            viewBox: "0 0 900 1080",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            children: [
              p.jsx("line", {
                className: "dark",
                x1: "845",
                y1: "0",
                x2: "250",
                y2: "1080",
              }),
              p.jsx("line", {
                className: "light",
                x1: "864",
                y1: "0",
                x2: "269",
                y2: "1080",
              }),
            ],
          }),
          p.jsx(Cr, {
            items: [
              ["↕", P("hint_move")],
              ["⏎", P("hint_select")],
              ["ESC", P("hint_resume")],
            ],
          }),
          h === "exit" &&
            p.jsx(m1, {
              brand: i.brand,
              onCancel: () => y(null),
              onConfirm: () => r("exit"),
            }),
          h &&
            h !== "exit" &&
            p.jsx(CommunityPanel, { page: h, onCancel: () => y(null) }),
        ],
      }),
    })
  );
}
function h1(i, c) {
  R.useEffect(() => {
    const r = (f) => {
      if (f.key === "Escape") i();
      else if (f.key === "Enter" && c && !f.target.closest?.("button")) c();
      else return;
      (f.preventDefault(), f.stopPropagation());
    };
    return (
      window.addEventListener("keydown", r, !0),
      () => window.removeEventListener("keydown", r, !0)
    );
  }, [i, c]);
}
function m1({ brand: i, onCancel: c, onConfirm: r }) {
  const f = R.useCallback(c, [c]);
  return (
    h1(f, r),
    p.jsx("div", {
      className: "dialog-backdrop",
      role: "presentation",
      children: p.jsxs("div", {
        className: "dialog",
        role: "alertdialog",
        "aria-modal": "true",
        "aria-labelledby": "exit-title",
        children: [
          p.jsx("h2", {
            id: "exit-title",
            children: ["quit", "quitter"].includes(
              P("quit_title").toLowerCase(),
            )
              ? p.jsx("img", {
                  className: "exit-lettering",
                  src: `./assets/exit-${P("quit_title").toLowerCase()}.svg`,
                  alt: P("quit_title"),
                })
              : P("quit_title"),
          }),
          p.jsx("p", { children: P("quit_body", i) }),
          p.jsxs("div", {
            className: "dialog-actions",
            children: [
              p.jsxs("button", {
                className: "btn",
                onClick: c,
                children: [
                  P("quit_no"),
                  " ",
                  p.jsx("kbd", { children: "ESC" }),
                ],
              }),
              p.jsxs("button", {
                className: "btn btn-primary",
                onClick: r,
                autoFocus: !0,
                children: [P("quit_yes"), " ", p.jsx("kbd", { children: "↵" })],
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var y1 = a0();
const mr = (i) => `${i}%`,
  il = {
    gamepad: 1024,
    mouse: 1140,
    audio: 1022,
    camera: 1136,
    display: 1023,
    graphics: 1137,
    advancedGraphics: 1138,
    voice: 1139,
    rockstarEditor: 1146,
  },
  ka = [
    {
      id: "general",
      label: "tab_general",
      art: "fsui-city",
      fsui: [
        {
          source: "fsui",
          id: "uiScale",
          label: "option_ui_scale",
          section: "section_interface",
          kind: "range",
          min: 70,
          max: 130,
          step: 5,
          format: mr,
          description: "option_ui_scale_help",
        },
      ],
    },
    {
      id: "gamepad",
      label: "tab_gamepad",
      art: "store-vehicles",
      gta: [il.gamepad],
    },
    {
      id: "audio",
      label: "tab_audio",
      art: "fsui-rewards",
      gta: [il.audio],
      fsui: [
        {
          source: "fsui",
          id: "radioVolume",
          label: "option_radio_volume",
          section: "section_voice",
          kind: "range",
          min: 0,
          max: 100,
          step: 5,
          format: mr,
          description: "option_radio_volume_help",
        },
        {
          source: "fsui",
          id: "callVolume",
          label: "option_call_volume",
          kind: "range",
          min: 0,
          max: 100,
          step: 5,
          format: mr,
          description: "option_call_volume_help",
        },
      ],
    },
    {
      id: "display",
      label: "tab_display",
      art: "fsui-community",
      gta: [il.display],
      fsui: [
        {
          source: "fsui",
          id: "locale",
          label: "option_language",
          section: "section_language",
          kind: "choice",
          choices: [
            ["en", "English"], ["ro", "Română"], ["de", "Deutsch"],
            ["fr", "Français"], ["es", "Español"], ["pt", "Português"],
            ["it", "Italiano"], ["nl", "Nederlands"], ["pl", "Polski"],
            ["ru", "Русский"], ["tr", "Türkçe"], ["ar", "العربية"],
            ["zh-cn", "简体中文"], ["zh-tw", "繁體中文"], ["ja", "日本語"],
            ["ko", "한국어"],
          ],
          description: "option_language_help",
        },
      ],
    },
    {
      id: "graphics",
      label: "tab_graphics",
      art: "fsui-city",
      gta: [il.graphics, il.advancedGraphics],
    },
    {
      id: "editor",
      label: "tab_editor",
      art: "fsui-rewards",
      gta: [il.rockstarEditor],
    },
    { id: "voice", label: "tab_voice", art: "fsui-rewards", gta: [il.voice] },
    { id: "mouse", label: "tab_mouse", art: "store-vehicles", gta: [il.mouse] },
    {
      id: "camera",
      label: "tab_camera",
      art: "fsui-community",
      gta: [il.camera],
    },
    { id: "keys", label: "tab_keys", art: "fsui-city" },
  ];
let settingsRenderer;
function g1() {
  const { boot } = nu();
  const [live, setLive] = R.useState(false);
  const canvas = R.useRef(null);

  R.useEffect(() => {
    let stopped = false;
    let timer = 0;
    let renderer = null;

    async function start() {
      try {
        const { GameRender } = await import("./game-render.js");
        if (stopped || !canvas.current) return;

        renderer = settingsRenderer || (settingsRenderer = new GameRender());
        renderer.setZoom(1);
        renderer.setOrientation("full");
        renderer.setTargetFps(30);
        renderer.renderToTarget(canvas.current);

        const initialFrame = renderer.framesRendered();
        const deadline = performance.now() + 2000;

        const checkFrames = () => {
          if (stopped) return;
          if (renderer.framesRendered() > initialFrame) {
            setLive(true);
            return;
          }
          if (performance.now() >= deadline) {
            renderer.stop();
            return;
          }
          timer = window.setTimeout(checkFrames, 50);
        };

        checkFrames();
      } catch (error) {
        renderer?.stop();
        if (!stopped) {
          console.debug("[rumble-pausemenu] Built-in settings scene renderer unavailable.");
        }
      }
    }

    void start();
    return () => {
      stopped = true;
      if (timer) window.clearTimeout(timer);
      renderer?.stop();
    };
  }, []);

  return p.jsxs("div", {
    className: "st-emblem st-live" + (live ? " is-live" : ""),
    "aria-hidden": true,
    children: [
      p.jsx("img", {
        src: "./" + (boot.artwork?.settingsLogo || "assets/rumble-studios-logo.png"),
        alt: "",
        loading: "eager",
        decoding: "async",
      }, "fallback"),
      p.jsx("canvas", { ref: canvas }, "gameplay"),
    ],
  });
}
const Dn = (window.FwPauseSettingsCache = {}),
  Lc = {},
  p1 = 3e5;
const b1 = (i) => false,
  t0 = (i) => {
    (delete Dn[i], delete Lc[i]);
  },
  Pn = (i) => !!i && typeof i == "object" && "rows" in i;
function S1(i, c) {
  if (i.kind === "toggle")
    return {
      text: c ? (i.on ?? "ON") : (i.off ?? "OFF"),
      count: 2,
      on: c ? 1 : 0,
    };
  if (i.kind === "choice") {
    const d = Math.max(
      0,
      i.choices.findIndex(([h]) => h === c),
    );
    return { text: i.choices[d][1], count: i.choices.length, on: d };
  }
  const r = Math.round((i.max - i.min) / i.step) + 1,
    f = Math.min(r, 14);
  return {
    text: i.format(Number(c)),
    count: f,
    on: Math.round(((Number(c) - i.min) / (i.max - i.min)) * (f - 1)),
    range: true,
    formatted: true,
    value: Number(c),
    min: i.min,
    max: i.max,
    step: i.step,
  };
}
function _1(i) {
  if (i.stepped && i.type === 1)
    return { text: (i.text ?? "").toUpperCase(), count: 0, on: 0 };
  if (i.type === 2) {
    if (i.max <= 0) return { text: String(i.value), count: 0, on: 0 };
    const r = Math.min(i.max + 1, 14);
    return {
      text: String(i.value),
      count: r,
      on: Math.round((Math.max(0, Math.min(i.max, i.value)) / i.max) * (r - 1)),
      range: true,
      value: i.value,
      min: 0,
      max: i.max,
      step: 1,
    };
  }
  const c = Math.max(2, Math.min(6, i.options.length));
  return {
    text: (i.options[i.value] ?? String(i.value)).toUpperCase(),
    count: c,
    on: Math.min(i.value, c - 1),
  };
}
function T1(i, c) {
  if (i.type === 2) return Math.max(0, Math.min(i.max, i.value + c));
  const r = i.options.length;
  return r < 2 ? i.value : (i.value + c + r) % r;
}
function E1() {
  const {
      settings: i,
      save: c,
      reset: r,
      action: f,
      notify: d,
      tab: h,
      graphicsAvailable: y,
      graphicsDisabled: T,
      setGraphicsDisabled: S,
      refreshGraphicsPack: m,
    } = nu(),
    [E, C] = R.useState(() =>
      Math.max(
        0,
        ka.findIndex((z) => z.id === h),
      ),
    ),
    [q, Q] = R.useState(0),
    [refreshVersion, refreshSections] = R.useState(0),
    [k, $] = R.useState(() => Object.fromEntries(
      Object.entries(Dn).map(([id, section]) => [id, {
        ...section, rows: section.rows.map((row) => ({ ...row, locked: true })),
      }]),
    )),
    bt = R.useRef(!1);
  R.useEffect(() => {
    m();
  }, [m]);
  const [I, ct] = R.useState(null),
    tt = R.useRef(null);
  tt.current = I;
  const lt = R.useRef(!1),
    [applying, setApplying] = R.useState(!1),
    stepping = R.useRef(new Set()),
    [busyRows, setBusyRows] = R.useState(() => new Set()),
    markBusy = (key, on) => {
      on ? stepping.current.add(key) : stepping.current.delete(key);
      setBusyRows(new Set(stepping.current));
    },
    Y = (revert = false) => {
      tt.current === null ||
        lt.current ||
        ((lt.current = !0),
        setApplying(revert === true ? "revert" : "apply"),
        jt.sound("select").catch(() => {}),
        (revert === true ? ae("gtaDiscard") : jt.gtaApply())
          .then((z) => {
            const { menuId: L, rows: ut } = z;
            (L !== void 0 &&
              ut &&
              $((_t) => {
                const mt = _t[L];
                return Pn(mt) ? { ..._t, [L]: { ...mt, rows: ut } } : _t;
              }),
              ct(null));
          })
          .catch((z) => d(z.message))
          .finally(() => {
            lt.current = !1;
            Tt.current && setApplying(!1);
          }));
    };
  R.useEffect(
    () => () => {
      tt.current !== null && (t0(il.graphics), t0(il.advancedGraphics));
    },
    [],
  );
  R.useEffect(() => {
    const clear = () => {
      for (const id of [il.graphics, il.advancedGraphics]) kt.current.delete(id);
      stepping.current.clear();
      setBusyRows(new Set());
      ct(null);
      refreshSections((version) => version + 1);
    };
    window.addEventListener("rumble:graphicsResolved", clear);
    return () => window.removeEventListener("rumble:graphicsResolved", clear);
  }, []);
  const [X, W] = R.useState(!1);
  R.useEffect(() => {
    let z = 0;
    const L = (ut) => {
      !ut.data ||
        ut.data.type !== "gtaApplying" ||
        (window.clearTimeout(z),
        W(!!ut.data.on),
        ut.data.on && (z = window.setTimeout(() => W(!1), 6e3)));
    };
    return (
      window.addEventListener("message", L),
      () => {
        (window.removeEventListener("message", L), window.clearTimeout(z));
      }
    );
  }, []);
  const gt = R.useRef(null),
    xt = ka[E];
  R.useEffect(() => {
    const z = ka.findIndex((L) => L.id === h);
    z >= 0 && C(z);
  }, [h]);
  const Kt = R.useRef(xt);
  Kt.current = xt;
  const kt = R.useRef(new Set()),
    yt = R.useRef(!1),
    Tt = R.useRef(!0);
  (R.useEffect(
    () => (
      (Tt.current = !0),
      () => {
        Tt.current = !1;
      }
    ),
    [],
  ),
    R.useEffect(() => {
      yt.current ||
        ((yt.current = !0),
        (async () => {
          try {
            for (
              ;
              Tt.current && Kt.current.id !== "keys" && tt.current === null;
            ) {
              const z = (Kt.current.gta ?? []).find((L) => !kt.current.has(L));
              if (z === void 0) return;
              if ((kt.current.add(z), !b1(z))) {
                Dn[z] || $((L) => (Pn(L[z]) ? L : { ...L, [z]: "loading" }));
                try {
                  const L = await jt.gtaCategory(z);
                  ((Dn[z] = L),
                    L.rows.length > 0 && (Lc[z] = Date.now()),
                    Tt.current && $((ut) => ({ ...ut, [z]: L })));
                } catch (L) {
                  kt.current.delete(z);
                  Tt.current &&
                    (d(L.message),
                    $((ut) => ({ ...ut, [z]: { error: L.message } })));
                  return;
                }
              }
            }
          } finally {
            yt.current = !1;
          }
        })());
    }, [xt, I, refreshVersion]),
    R.useEffect(() => {
      for (const [z, L] of Object.entries(k))
        Pn(L) &&
          ((Dn[Number(z)] = L),
          L.rows.length > 0 && (Lc[Number(z)] = Date.now()));
    }, [k]));
  const ot = R.useMemo(() => {
      const z = [];
      for (const L of xt.gta ?? []) {
        const ut = k[L];
        Pn(ut) &&
          ut.rows.forEach((_t, mt) =>
            z.push({
              source: "gta",
              key: `${L}-${_t.id}-${mt}`,
              menuId: L,
              row: _t,
              section: mt === 0 ? ut.label : void 0,
            }),
          );
      }
      return (z.push(...(xt.fsui ?? [])), z);
    }, [xt, k]),
    St = R.useMemo(() => {
      for (const z of xt.gta ?? []) {
        const L = k[z];
        if (L === "loading") return null;
        if (L && typeof L == "object" && "error" in L) return L.error;
      }
      return null;
    }, [xt, k]),
    N = xt.id === "graphics" && y,
    G = N ? 1 : 0,
    V =
      ot.length > 0 ? ot[Math.min(Math.max(q - G, 0), ot.length - 1)] : void 0,
    w = N && q === 0,
    at = R.useCallback((z, L, ut) => {
      $((_t) => {
        const mt = _t[z];
        return Pn(mt)
          ? {
              ..._t,
              [z]: {
                ...mt,
                rows: mt.rows.map((H) =>
                  H.id === L ? { ...H, value: ut } : H,
                ),
              },
            }
          : _t;
      });
    }, []),
    v = R.useRef([]),
    M = (z, L, ut, _t) => {
      const key = `${z}:${L}`;
      if (stepping.current.has(key) || lt.current) return;
      markBusy(key, !0);
      jt.sound("select").catch(() => {});
      jt.gtaStep(z, L, _t)
        .then((F) => {
          if (!Tt.current || !F) return;
          ($((ht) => {
            const st = ht[z];
            if (!Pn(st)) return ht;
            const ft = Array.isArray(F.rows)
              ? F.rows
              : st.rows.map((Qt) => (F.row && Qt.id === F.row.id ? F.row : Qt));
            return { ...ht, [z]: { ...st, rows: ft } };
          }),
            F.pending && ct(z));
        })
        .catch((F) => Tt.current && d(F.message))
        .finally(() => Tt.current && markBusy(key, !1));
    },
    Z = (z) =>
      z.source === "gta" ? z.row.locked : !!z.requires && !i[z.requires],
    K = R.useRef(new Map()),
    nt = (z, L, ut, _t) => {
      const key = `${z}:${L}`,
        inFlight = K.current.get(key);
      if (inFlight) {
        inFlight.next = ut;
        return;
      }
      const entry = { next: void 0, confirmed: _t };
      K.current.set(key, entry);
      const write = (value) =>
        jt.gtaSet(z, L, value)
          .then((st) => {
            entry.confirmed = value;
            if (!Tt.current || !st) return;
            if (Array.isArray(st.rows)) $((sections) => Pn(sections[z])
              ? { ...sections, [z]: { ...sections[z], rows: st.rows } } : sections);
            st.pending && ct(z);
          })
          .catch((st) => {
            entry.next = void 0;
            Tt.current && (at(z, L, entry.confirmed), d(st.message));
          })
          .finally(() => {
            if (entry.next !== void 0 && entry.next !== entry.confirmed && Tt.current) {
              const value = entry.next;
              entry.next = void 0;
              write(value);
            } else K.current.delete(key);
          });
      write(ut);
    },
    J = (z, L) => {
      if (Z(z)) return;
      if (z.source === "gta" && z.row.stepped) {
        M(z.menuId, z.row.id, z.row.label, L > 0 ? 1 : -1);
        return;
      }
      if (z.source === "gta") {
        if (lt.current) return;
        const _t = T1(z.row, L);
        if (_t === z.row.value) return;
        (jt.sound("select").catch(() => {}),
          at(z.menuId, z.row.id, _t),
          nt(z.menuId, z.row.id, _t, z.row.value));
        return;
      }
      const ut = i[z.id];
      if (z.kind === "toggle")
        (jt.sound("select").catch(() => {}), c(z.id, !ut));
      else if (z.kind === "choice") {
        const _t = z.choices.findIndex(([H]) => H === ut),
          mt =
            z.choices[Math.max(0, Math.min(z.choices.length - 1, _t + L))][0];
        mt !== ut && (jt.sound("select").catch(() => {}), c(z.id, mt));
      } else {
        const _t =
          Math.round(
            Math.max(z.min, Math.min(z.max, Number(ut) + L * z.step)) * 10,
          ) / 10;
        _t !== ut && (jt.sound("select").catch(() => {}), c(z.id, _t));
      }
    },
    et = (z) => {
      !N || z === 0 || (jt.sound("select").catch(() => {}), S(!T));
    },
    Ct = (z) => {
      (jt.sound("nav").catch(() => {}), C((z + ka.length) % ka.length), Q(0));
    };
  (R.useEffect(() => {
    const z = (L) => {
      if (L.defaultPrevented || document.querySelector(".rumble-modal")) return;
      if (["Enter", " "].includes(L.key) && L.target.closest?.("button, [role=button]")) return;
      if (!(L.target instanceof HTMLInputElement && L.key !== "Escape")) {
        if (L.key === " " && tt.current !== null) {
          (L.preventDefault(), Y());
          return;
        }
        if (L.key === "Escape") (jt.sound("back").catch(() => {}), f("menu"));
        else if (L.key === "q") Ct(E - 1);
        else if (L.key === "e") Ct(E + 1);
        else if (
          w &&
          (L.key === "ArrowLeft" ||
            L.key === "a" ||
            L.key === "ArrowRight" ||
            L.key === "d" ||
            L.key === "Enter")
        )
          et(L.key === "ArrowLeft" || L.key === "a" ? -1 : 1);
        else if (V)
          if (L.key === "ArrowUp")
            (jt.sound("nav").catch(() => {}),
              Q((ut) => (ut + ot.length + G - 1) % (ot.length + G)));
          else if (L.key === "ArrowDown")
            (jt.sound("nav").catch(() => {}),
              Q((ut) => (ut + 1) % (ot.length + G)));
          else if (L.key === "ArrowLeft" || L.key === "a") J(V, -1);
          else if (L.key === "ArrowRight" || L.key === "d" || L.key === "Enter")
            J(V, 1);
          else return;
        else return;
        L.preventDefault();
      }
    };
    return (
      window.addEventListener("keydown", z),
      () => window.removeEventListener("keydown", z)
    );
  }),
    R.useEffect(() => {
      gt.current
        ?.querySelector(".st-row.is-active")
        ?.scrollIntoView({ block: "nearest" });
    }, [q, E]),
    R.useEffect(() => {
      if (!M0) return;
      const z = z0({ root: gt }).add(() => {
        (ai(gt.current, ".st-row, .st-section, .st-keycat, .st-keyrow", {
          translateX: [-16, 0],
          opacity: [0, 1],
          duration: 180,
          delay: O0(14),
          ease: "out(3)",
        }),
          ai(gt.current, ".st-info", { opacity: [0, 1], duration: 200 }));
      });
      return () => z.revert();
    }, [E, ot.length > 0]));
  const dt = w
      ? T
        ? "CoreFX server-sided graphics overrides are disabled."
        : "CoreFX server-sided graphics overrides are enabled."
      : V
        ? V.source === "fsui"
          ? P(V.description)
          : V.row.locked
            ? P("gta_locked", V.row.label)
            : V.menuId === il.graphics || V.menuId === il.advancedGraphics
              ? P("gta_graphics", V.row.label)
              : P("gta_setting", V.row.label)
        : "",
    Jt = w || (V && !Z(V)),
    It = (xt.gta ?? []).map((z) => k[z]).find(Pn)?.memory;
  return p.jsx(wc, {
    uiScale: i.uiScale,
    children: p.jsxs("div", {
      className: "st",
      ref: gt,
      children: [
        p.jsx("div", { className: "screen-tint" }),
        p.jsxs("nav", {
          className: "st-tabs",
          "aria-label": P("settings_sections"),
          children: [
            p.jsx("kbd", { className: "st-tabkey", children: "Q" }),
            ka.map((z, L) =>
              p.jsx(
                "button",
                {
                  role: "tab",
                  "aria-selected": L === E,
                  className: `st-tab${L === E ? " is-active" : ""}`,
                  "data-section": z.id,
                  onClick: () => Ct(L),
                  children: P(z.label),
                },
                z.id,
              ),
            ),
            p.jsx("kbd", { className: "st-tabkey", children: "E" }),
          ],
        }),
        xt.id === "keys"
          ? p.jsx(A1, {})
          : p.jsxs("div", {
              className: "st-body",
              children: [
                p.jsxs("div", {
                  className: "st-list scroll",
                  role: "list",
                  children: [
                    St &&
                      p.jsx("p", {
                        className: "st-empty",
                        role: "status",
                        children: St,
                      }),
                    N &&
                      p.jsxs("div", {
                        children: [
                          p.jsx("div", {
                            className: "st-section",
                            children: P("server_graphics"),
                          }),
                          p.jsx(e0, {
                            label: P("server_graphics_pack"),
                            shown: {
                              text: T ? "OFF" : "ON",
                              count: 2,
                              on: T ? 0 : 1,
                            },
                            gta: !1,
                            active: w,
                            disabled: !1,
                            onHover: () => Q(0),
                            onChange: et,
                          }),
                        ],
                      }),
                    ot.map((z, L) =>
                      p.jsxs(
                        "div",
                        {
                          children: [
                            z.section &&
                              p.jsx("div", {
                                className: "st-section",
                                children: (z.source === "fsui"
                                  ? P(z.section)
                                  : z.section
                                ).toUpperCase(),
                              }),
                            p.jsx(e0, {
                              label:
                                z.source === "fsui" ? P(z.label) : z.row.label,
                              shown:
                                z.source === "fsui"
                                  ? S1(z, i[z.id])
                                  : _1(z.row),
                              gta: z.source === "gta",
                              busy:
                                z.source === "gta" &&
                                busyRows.has(`${z.menuId}:${z.row.id}`),
                              active: L + G === q,
                              disabled: Z(z),
                              onHover: () => Q(L + G),
                              onChange: (ut) => J(z, ut),
                            }),
                          ],
                        },
                        z.source === "fsui" ? z.id : z.key,
                      ),
                    ),
                    (xt.fsui ?? []).length > 0 &&
                      p.jsx(l0, {
                        label: P("settings_reset"),
                        icon: p.jsx(c1, { size: 22 }),
                        onClick: r,
                      }),
                    xt.id === "general" &&
                      p.jsx(l0, {
                        label: P("settings_hud"),
                        icon: p.jsx(ii, { size: 26 }),
                        onClick: () => f("hudSettings"),
                      }),
                  ],
                }),
                p.jsxs("aside", {
                  className: "st-info",
                  children: [
                    p.jsx("h2", {
                      children: (w
                        ? P("server_graphics_pack")
                        : V
                          ? V.source === "fsui"
                            ? P(V.label)
                            : V.row.label
                          : ""
                      ).toUpperCase(),
                    }),
                    p.jsx(g1, {}),
                    It &&
                      p.jsxs("div", {
                        className: "st-memory",
                        children: [
                          p.jsx("span", { children: It.text.toUpperCase() }),
                          p.jsx("i", {
                            children: p.jsx("b", {
                              style: {
                                transform: `scaleX(${Math.max(0, Math.min(100, It.percent)) / 100})`,
                              },
                            }),
                          }),
                        ],
                      }),
                    p.jsx("p", { children: dt }),
                  ],
                }),
              ],
            }),
        p.jsx(Cr, {
          items:
            !Jt || xt.id === "keys"
              ? [
                  ["↕", P("hint_move")],
                  ["Q/E", P("hint_section")],
                  ["ESC", P("hint_back")],
                ]
              : I !== null
                ? [
                    ["↕", P("hint_move")],
                    ["←→", P("hint_change")],
                    ["SPACE", P("hint_apply")],
                    ["ESC", P("hint_back")],
                  ]
                : [
                    ["↕", P("hint_move")],
                    ["←→", P("hint_change")],
                    ["ESC", P("hint_back")],
                  ],
        }),
        I !== null &&
          p.jsxs("div", {
            className: "st-apply" + (applying ? " is-busy" : ""),
            role: "status",
            "aria-live": "polite",
            "aria-busy": !!applying || void 0,
            children: [
              p.jsx("span", {
                children: applying
                  ? applying === "revert"
                    ? P("graphics_moment")
                    : P("graphics_applying")
                  : P("graphics_pending"),
              }),
              p.jsx("button", {
                className: "st-apply-revert",
                disabled: !!applying,
                onClick: () => Y(true),
                children: P("graphics_revert"),
              }),
              p.jsxs("button", {
                disabled: !!applying,
                onClick: () => Y(),
                children: [
                  p.jsx("kbd", { children: P("graphics_press") }),
                  " ",
                  P("graphics_apply_button"),
                ],
              }),
            ],
          }),
        X &&
          y1.createPortal(
            p.jsxs("div", {
              className: "st-applying",
              role: "status",
              "aria-live": "polite",
              children: [
                p.jsx("b", { children: P("graphics_applying") }),
                p.jsx("span", { children: P("graphics_moment") }),
              ],
            }),
            document.body,
          ),
      ],
    }),
  });
}
function e0({
  label: i,
  shown: c,
  gta: r,
  busy: b = !1,
  active: f,
  disabled: d,
  onHover: h,
  onChange: y,
}) {
  return p.jsxs("div", {
    className: `st-row${f ? " is-active" : ""}${d ? " is-disabled" : ""}${r ? " is-gta" : ""}${b ? " is-busy" : ""}`,
    role: "listitem",
    "aria-busy": b || void 0,
    onMouseEnter: h,
    onFocus: h,
    children: [
      p.jsx("span", { className: "st-label", children: i.toUpperCase() }),
      p.jsxs("div", {
        className: "st-control",
        children: [
          d && r
            ? p.jsx("span", {
                className: "st-lock",
                "aria-label": P("option_view_only"),
                children: p.jsx(i1, { size: 20, strokeWidth: 2.4 }),
              })
            : p.jsx("button", {
                onClick: () => y(-1),
                disabled: d,
                "aria-label": P("option_decrease", i),
                children: p.jsx(Nr, { size: 30, strokeWidth: 2.6 }),
              }),
          p.jsxs("div", {
            className: "st-value",
            children: c.range
              ? [
                  p.jsxs("div", {
                    className: "st-range-wrap",
                    children: [
                      p.jsx("span", {
                        className: "st-range-percent",
                        children: c.formatted
                          ? c.text
                          : `${Math.round(((c.value - c.min) / (c.max - c.min)) * 100)}%`,
                      }),
                      p.jsx("input", {
                        className: "st-range",
                        type: "range",
                        min: c.min,
                        max: c.max,
                        step: c.step,
                        value: c.value,
                        disabled: d,
                        "aria-label": i,
                        "aria-valuetext": c.text,
                        style: {
                          "--fill": `${Math.max(0, Math.min(100, ((c.value - c.min) / (c.max - c.min)) * 100))}%`,
                        },
                        onFocus: h,
                        onChange: (T) =>
                          y((Number(T.target.value) - c.value) / c.step),
                      }),
                    ],
                  }),
                ]
              : [
                  p.jsx("b", { children: c.text }),
                  c.count > 0 &&
                    p.jsx("span", {
                      className: `st-segments${c.count > 4 ? " is-dashes" : ""}`,
                      children: Array.from({ length: c.count }, (T, S) =>
                        p.jsx("i", { className: S === c.on ? "is-on" : "" }, S),
                      ),
                    }),
                ],
          }),
          d && r
            ? p.jsx("span", { className: "st-lock", "aria-hidden": "true" })
            : p.jsx("button", {
                onClick: () => y(1),
                disabled: d,
                "aria-label": P("option_increase", i),
                children: p.jsx(ii, { size: 30, strokeWidth: 2.6 }),
              }),
        ],
      }),
    ],
  });
}
function l0({ label: i, icon: c, onClick: r }) {
  return p.jsxs("div", {
    className: "st-row st-action",
    role: "button",
    tabIndex: 0,
    onClick: r,
    onKeyDown: (f) => {
      (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), r());
    },
    children: [
      p.jsx("span", { className: "st-label", children: i }),
      p.jsx("span", { className: "st-action-call", children: c }),
    ],
  });
}
function A1() {
  const { notify: i } = nu(),
    [c, r] = R.useState(null),
    [f, d] = R.useState(null),
    [h, y] = R.useState(0),
    [T, S] = R.useState({}),
    [m, E] = R.useState(""),
    [C, q] = R.useState(null);
  R.useEffect(() => {
    jt
        .keyCategories()
        .then((I) => {
          r(I);
        })
        .catch((I) => d(I.message));
  }, []);
  const Q = c?.[h];
  R.useEffect(() => {
    if (!Q || T[Q.entry] !== void 0) return;
    const I = Q.entry;
    (S((ct) => ({ ...ct, [I]: "loading" })),
      jt
        .keyCategory(I)
        .then((ct) => {
          S((tt) => ({ ...tt, [I]: ct }));
        })
        .catch((ct) => {
          (S((tt) =>
              Object.fromEntries(
                Object.entries(tt).filter(([lt]) => Number(lt) !== I),
              ),
            ),
            i(ct.message));
        }));
  }, [Q]);
  const k = Q ? T[Q.entry] : void 0,
    $ = R.useMemo(() => {
      if (!k || k === "loading") return [];
      const I = m.trim().toLowerCase(),
        ct = (lt) =>
          !I ||
          lt.label.toLowerCase().includes(I) ||
          (lt.group || "").toLowerCase().includes(I) ||
          [lt.key1, lt.key2].some((Y) => Y && Y.toLowerCase() === I),
        tt = [];
      for (const lt of k.rows.filter(ct)) {
        const Y = lt.group || k.label,
          X = tt[tt.length - 1];
        X && X.name === Y ? X.rows.push(lt) : tt.push({ name: Y, rows: [lt] });
      }
      return tt;
    }, [k, m]),
    bt = (I, ct) => {
      if (!Q || C) return;
      const tt = Q.entry;
      (q({ entry: tt, row: I.row, slot: ct, label: I.label }),
        jt
          .keyRebind(tt, I.row, ct)
          .then(async () => {
            const refreshed = await jt.keyCategory(tt);
            S({ [tt]: refreshed });
          })
          .catch((lt) => i(lt.message))
          .finally(() => q(null)));
    };
  return p.jsxs("div", {
    className: "st-body st-keys",
    children: [
      p.jsxs("nav", {
        className: "st-keycats scroll",
        "aria-label": P("keys_categories"),
        children: [
          f &&
            p.jsx("p", { className: "st-empty", role: "alert", children: f }),
          !c &&
            !f &&
            p.jsx("p", {
              className: "st-empty",
              role: "status",
              children: P("keys_loading"),
            }),
          (c ?? []).map((I, ct) =>
            p.jsx(
              "button",
              {
                className: `st-keycat${ct === h ? " is-active" : ""}`,
                onClick: () => {
                  (y(ct), E(""));
                },
                children: I.label.toUpperCase(),
              },
              I.entry,
            ),
          ),
        ],
      }),
      p.jsxs("div", {
        className: "st-keylist",
        children: [
          p.jsxs("label", {
            className: "st-search",
            children: [
              p.jsx(Or, { size: 18, "aria-hidden": "true" }),
              p.jsx("input", {
                value: m,
                onChange: (I) => E(I.target.value),
                placeholder: P("keys_search"),
                "aria-label": P("keys_search_label"),
              }),
            ],
          }),
          p.jsxs("div", {
            className: "st-keyhead",
            "aria-hidden": "true",
            children: [
              p.jsx("span", { children: P("keys_action") }),
              p.jsx("span", { children: P("keys_primary") }),
              p.jsx("span", { children: P("keys_secondary") }),
            ],
          }),
          p.jsxs("div", {
            className: "scroll st-keyrows",
            children: [
              k === "loading" &&
                p.jsx("p", {
                  className: "st-empty",
                  role: "status",
                  children: P("keys_loading_category", Q?.label ?? ""),
                }),
              $.map((I) =>
                p.jsxs(
                  "section",
                  {
                    children: [
                      p.jsx("div", {
                        className: "st-keygroup",
                        children: I.name.toUpperCase(),
                      }),
                      I.rows.map((ct) =>
                        p.jsxs(
                          "div",
                          {
                            className: "st-keyrow",
                            children: [
                              p.jsx("span", {
                                children: ct.label.toUpperCase(),
                              }),
                              [1, 2].map((tt) => {
                                const lt = tt === 1 ? ct.key1 : ct.key2,
                                  Y =
                                    !!C &&
                                    C.entry === Q?.entry &&
                                    C.row === ct.row &&
                                    C.slot === tt;
                                return p.jsx(
                                  "button",
                                  {
                                    className: `st-keyslot${Y ? " is-listening" : ""}`,
                                    onClick: () => bt(ct, tt),
                                    disabled: !!C,
                                    "aria-label": P(
                                      tt === 1
                                        ? "keys_change_primary"
                                        : "keys_change_secondary",
                                      ct.label,
                                    ),
                                    children: Y
                                      ? "…"
                                      : lt
                                        ? p.jsx("kbd", { children: lt })
                                        : null,
                                  },
                                  tt,
                                );
                              }),
                            ],
                          },
                          ct.row,
                        ),
                      ),
                    ],
                  },
                  I.name,
                ),
              ),
              k &&
                k !== "loading" &&
                $.length === 0 &&
                p.jsx("p", {
                  className: "st-empty",
                  children: P("keys_no_match"),
                }),
            ],
          }),
        ],
      }),
      C &&
        p.jsxs("div", {
          className: "st-listen",
          role: "alertdialog",
          "aria-live": "assertive",
          children: [
            p.jsx("b", { children: P("keys_press") }),
            p.jsxs("span", {
              children: [
                C.label.toUpperCase(),
                " · ",
                C.slot === 1 ? P("keys_primary") : P("keys_secondary"),
              ],
            }),
            p.jsx("small", { children: P("keys_press_help") }),
          ],
        }),
    ],
  });
}
const x1 = () => [
    [
      p.jsx("img", {
        src: "./assets/mouse-left.png",
        className: "map-mouse-icon",
        alt: "Left mouse button",
      }),
      P("map_hint_waypoint"),
    ],
    [
      p.jsx("span", {
        className: "map-control-icon",
        children: p.jsx("img", {
          src: "./assets/map-control-up.png",
          alt: "Up arrow",
        }),
      }),
      "PREV BLIP",
    ],
    [
      p.jsx("span", {
        className: "map-control-icon",
        children: p.jsx("img", {
          src: "./assets/map-control-down.png",
          alt: "Down arrow",
        }),
      }),
      "NEXT BLIP",
    ],
    [
      p.jsx("span", {
        className: "map-control-icon",
        children: p.jsx("img", {
          src: "./assets/map-control-cycle.png",
          alt: "Left and right arrows",
        }),
      }),
      P("map_hint_cycle"),
    ],
    [
      p.jsxs("span", {
        className: "map-key-pair",
        children: [
          p.jsx("span", { className: "map-key", children: "PGUP" }),
          p.jsx("span", { className: "map-key-divider", children: "+" }),
          p.jsx("span", { className: "map-key", children: "PGDN" }),
        ],
      }),
      P("map_hint_zoom"),
    ],
    ["T", "TOGGLE BLIP"],
    [
      p.jsxs("span", {
        className: "map-key-pair",
        children: [
          p.jsx("span", { className: "map-key", children: "M" }),
          p.jsx("span", { className: "map-key-divider", children: "/" }),
          p.jsx("span", { className: "map-key", children: "ESC" }),
        ],
      }),
      P("map_hint_exit"),
    ],
  ],
  ta = () => {};
function z1({ icon: i }) {
  const [c, r] = R.useState(!1);
  if (c || !i)
    return p.jsx("span", { className: "lg-dot", "aria-hidden": "true" });
  const f = `blips/${i}.png`;
  return p.jsx("span", {
    className: "lg-icon",
    style: { "--icon": `url("${new URL(f, document.baseURI).href}")` },
    "aria-hidden": "true",
    children: p.jsx("img", { src: f, alt: "", onError: () => r(!0) }),
  });
}
function n0({ entry: i, active: c, selected: r, onSelect: f, onCycle: d }) {
  const h = { "--blip": `rgb(${i.colour.join(",")})` },
    y = ["lg-row", c && "is-active", !i.shown && "is-hidden", i.you && "is-you"]
      .filter(Boolean)
      .join(" "),
    T = (S) => (m) => {
      (m.stopPropagation(), S());
    };
  return p.jsxs("div", {
    className: y,
    style: h,
    role: "button",
    tabIndex: -1,
    onClick: () => f(i),
    children: [
      i.you
        ? p.jsx("img", {
            className: "lg-you lg-you-image",
            src: "./assets/map-you.png",
            alt: "",
            "aria-hidden": "true",
          })
        : p.jsx(z1, { icon: i.icon }),
      p.jsx("span", { className: "lg-name", children: i.name }),
      i.count > 1 &&
        p.jsxs("span", {
          className: "lg-cycle",
          children: [
            p.jsx("button", {
              type: "button",
              "aria-label": P("legend_prev"),
              onClick: T(() => d(i, -1)),
              children: p.jsx(Nr, {
                size: 18,
                strokeWidth: 2.6,
                "aria-hidden": "true",
              }),
            }),
            String(r + 1).padStart(2, "0"),
            "/",
            String(i.count).padStart(2, "0"),
            p.jsx("button", {
              type: "button",
              "aria-label": P("legend_next"),
              onClick: T(() => d(i, 1)),
              children: p.jsx(ii, {
                size: 18,
                strokeWidth: 2.6,
                "aria-hidden": "true",
              }),
            }),
          ],
        }),
      !i.you &&
        p.jsx("button", {
          type: "button",
          className: `lg-check${i.shown ? " is-on" : ""}`,
          "aria-label": P(i.shown ? "legend_hide" : "legend_show", i.name),
          "aria-pressed": i.shown,
          onClick: T(() => jt.legendToggle(i.index, i.name, i.icon).catch(ta)),
          children:
            i.shown &&
            p.jsx(j0, { size: 16, strokeWidth: 3.4, "aria-hidden": "true" }),
        }),
    ],
  });
}
function N1({ legend: i }) {
  const { settings: c } = nu(),
    r = R.useRef(null),
    f = R.useRef(null),
    [d, h] = R.useState(""),
    [y, T] = R.useState(null),
    [S, m] = R.useState(null),
    E = R.useRef(i.highlight),
    C = R.useRef(i.entries),
    q = d.trim().toLowerCase(),
    Q = i.entries.filter((Y) => Y.you),
    k = i.categories
      .map((Y) => ({
        label: Y,
        entries: i.entries
          .filter(
            (X) =>
              !X.you &&
              X.category === Y &&
              (!q || X.name.toLowerCase().includes(q)),
          )
          .sort((X, W) => X.name.localeCompare(W.name)),
      }))
      .filter((Y) => Y.entries.length > 0),
    $ = [...Q, ...k.flatMap((Y) => Y.entries)],
    bt = y ?? i.highlight;
  (R.useEffect(() => {
    y !== null && i.highlight === y && T(null);
  }, [i.highlight, y]),
    R.useEffect(() => {
      C.current !== i.entries &&
        ((C.current = i.entries),
        y !== null && y !== i.highlight && T(null),
        S && S.index !== i.highlight && m(null));
    }, [i.entries, i.highlight, y, S]),
    R.useEffect(() => {
      E.current !== i.highlight &&
        ((E.current = i.highlight), T(null), m(null));
    }, [i.highlight]),
    R.useEffect(() => {
      if (!S) return;
      const Y = i.entries.find((X) => X.index === S.index);
      Y && Y.selected === S.selected && m(null);
    }, [i.entries, S]));
  const I = (Y) => {
      (T(Y.index), m(null), jt.legendSelect(Y.index, Y.name, Y.icon).catch(ta));
    },
    ct = (Y, X) => {
      if (Y.count <= 1) return;
      const gt =
        ((S?.index === Y.index ? S.selected : Y.selected) + X + Y.count) %
        Y.count;
      (T(Y.index),
        m({ index: Y.index, selected: gt }),
        jt.legendCycle(Y.index, X, Y.name, Y.icon, gt).catch(ta));
    };
  (R.useLayoutEffect(() => {
    if (q) return;
    f.current
      ?.querySelector(".lg-row.is-active")
      ?.scrollIntoView({ block: "nearest" });
  }, [bt, i.highlight, i.entries.length, q]),
    R.useEffect(() => {
      const Y = () => {
        const W = r.current?.getBoundingClientRect();
        !W ||
          window.innerWidth === 0 ||
          window.innerHeight === 0 ||
          jt
            .legendRect({
              x1: W.left / window.innerWidth,
              y1: W.top / window.innerHeight,
              x2: W.right / window.innerWidth,
              y2: W.bottom / window.innerHeight,
            })
            .catch(ta);
      };
      Y();
      const X = new ResizeObserver(Y);
      return (
        r.current && X.observe(r.current),
        window.addEventListener("resize", Y),
        () => {
          (X.disconnect(), window.removeEventListener("resize", Y));
        }
      );
    }, [c.uiScale]));
  const tt = () => jt.legendRelease().catch(ta),
    lt = () => {
      (h(""), jt.legendClose().catch(ta));
    };
  return (
    R.useEffect(() => {
      const Y = (X) => {
        const W = document.activeElement;
        if (W instanceof HTMLInputElement) {
          if (X.key !== "Escape") return;
        } else if (X.key === "ArrowUp" || X.key === "ArrowDown") {
          if (!$.length) return;
          X.preventDefault();
          const gt = $.findIndex((Kt) => Kt.index === bt),
            xt =
              X.key === "ArrowDown"
                ? (gt + 1 + $.length) % $.length
                : gt <= 0
                  ? $.length - 1
                  : gt - 1;
          I($[xt]);
          return;
        } else if (X.key === "ArrowLeft" || X.key === "ArrowRight") {
          const gt = $.find((xt) => xt.index === bt);
          if (!gt || gt.count <= 1) return;
          (X.preventDefault(), ct(gt, X.key === "ArrowLeft" ? -1 : 1));
          return;
        } else if (X.key.toLowerCase() === "t") {
          const entry = $.find((e) => e.index === bt);
          if (entry && !entry.you) {
            X.preventDefault();
            jt.legendToggle(entry.index, entry.name, entry.icon).catch(ta);
          }
          return;
        } else if (X.key !== "Escape" && X.key.toLowerCase() !== "m") return;
        (W instanceof HTMLInputElement && W.value) || lt();
      };
      return (
        window.addEventListener("keydown", Y),
        () => window.removeEventListener("keydown", Y)
      );
    }, [bt, $]),
    p.jsxs(wc, {
      uiScale: c.uiScale,
      className: "lg-stage",
      children: [
        p.jsxs("aside", {
          className: "lg",
          "aria-label": P("legend_label"),
          ref: r,
          onMouseLeave: tt,
          children: [
            p.jsxs("header", {
              className: "lg-head",
              children: [
                p.jsxs("div", {
                  className: "lg-heading",
                  children: [
                    p.jsx("small", { children: P("legend_filter") }),
                    p.jsx("h2", {
                      className: "lg-title",
                      children: P("legend_title"),
                    }),
                  ],
                }),
                p.jsxs("label", {
                  className: "lg-search",
                  children: [
                    p.jsx(Or, {
                      size: 15,
                      strokeWidth: 2.4,
                      "aria-hidden": "true",
                    }),
                    p.jsx("input", {
                      type: "text",
                      value: d,
                      placeholder: P("legend_search"),
                      "aria-label": P("legend_search_label"),
                      onChange: (Y) => h(Y.target.value),
                      onKeyDown: (Y) => {
                        if (Y.key !== "Escape") return;
                        Y.preventDefault();
                        Y.stopPropagation();
                        if (Y.currentTarget.value) {
                          h("");
                          Y.currentTarget.blur();
                          tt();
                        } else {
                          Y.currentTarget.blur();
                          lt();
                        }
                      },
                    }),
                  ],
                }),
              ],
            }),
            Q.map((Y) =>
              p.jsx(
                n0,
                {
                  entry: Y,
                  active: Y.index === bt,
                  selected: S?.index === Y.index ? S.selected : Y.selected,
                  onSelect: I,
                  onCycle: ct,
                },
                Y.index,
              ),
            ),
            p.jsxs("div", {
              className: "lg-list",
              ref: f,
              children: [
                k.map((Y) =>
                  p.jsxs(
                    "section",
                    {
                      children: [
                        p.jsxs("h3", {
                          className: "lg-cat",
                          children: [
                            Y.label,
                            p.jsx("button", {
                              className: `lg-check${Y.entries.every((e) => e.shown) ? " is-on" : ""}`,
                              "aria-label": `Toggle ${Y.label}`,
                              "aria-pressed": Y.entries.every((e) => e.shown),
                              onClick: () =>
                                ae("legendCategory", {
                                  category: Y.label,
                                  show: !Y.entries.every((e) => e.shown),
                                }).catch((e) =>
                                  console.warn(
                                    "[rumble-pausemenu] Category filter:",
                                    e.message,
                                  ),
                                ),
                              children:
                                Y.entries.every((e) => e.shown) &&
                                p.jsx(j0, { size: 16, strokeWidth: 3.4 }),
                            }),
                          ],
                        }),
                        Y.entries.map((X) =>
                          p.jsx(
                            n0,
                            {
                              entry: X,
                              active: X.index === bt,
                              selected:
                                S?.index === X.index ? S.selected : X.selected,
                              onSelect: I,
                              onCycle: ct,
                            },
                            X.index,
                          ),
                        ),
                      ],
                    },
                    Y.label,
                  ),
                ),
                k.length === 0 &&
                  p.jsx("p", {
                    className: "lg-empty",
                    children: P(q ? "legend_no_match" : "legend_empty"),
                  }),
              ],
            }),
          ],
        }),
        p.jsx(Cr, { className: "lg-hints", items: x1() }),
      ],
    })
  );
}
function M1() {
  const { view: i, legend: c, toast: r } = nu();
  return p.jsxs(p.Fragment, {
    children: [
      c && p.jsx(N1, { legend: c }),
      i === "menu" && p.jsx(d1, {}),
      i === "settings" && p.jsx(E1, {}),
      !ui &&
        p.jsx("div", { className: "preview-backdrop", "aria-hidden": "true" }),
      !ui &&
        p.jsx("div", {
          className: "preview-badge",
          children: "BROWSER PREVIEW · SAMPLE DATA",
        }),
      r && p.jsx("div", { className: "toast", role: "alert", children: r }),
      p.jsx(SettingsToolsApp, {}),
    ],
  });
}
He.fps = 60;
class D1 extends R.Component {
  state = { error: !1 };
  static getDerivedStateFromError() {
    return { error: !0 };
  }
  componentDidCatch(c) {
    jt.close().catch(() => {});
    console.error("[rumble-pausemenu] Interface error:", c);
    window.dispatchEvent(
      new MessageEvent("message", { data: { type: "bridgeUnavailable" } }),
    );
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}
lg.createRoot(document.getElementById("root")).render(
  p.jsx(D1, { children: p.jsx(e1, { children: p.jsx(M1, {}) }) }),
);
export { Ig as D };


