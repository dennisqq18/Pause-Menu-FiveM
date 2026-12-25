



















































import { locale as releaseLocale } from "./preview-locale.js";
import { D as m } from "./app.js";
const h = "QUICK MENU",
  b = "RESUME",
  k = "MAP",
  S = "SETTINGS",
  E = "RULES",
  f = "EXIT",
  T = "Quick menu",
  w = "MOVE",
  A = "SELECT",
  C = "RESUME",
  v = "BACK",
  I = "CHANGE",
  O = "LEAVE %s?",
  N = "You will be disconnected from the server.",
  P = "CANCEL",
  G = "EXIT",
  R = "CLOSE",
  L = "LEGAL INFORMATION",
  x = "LOCATIONS",
  M = "Map locations",
  V = "Search...",
  D = "Search locations",
  H = "No locations on the map.",
  Y = "No locations match.",
  B = "Previous location",
  U = "Next location",
  F = "You",
  K = "OTHER",
  X = "Hidden location",
  J = "Hide %s",
  z = "Show %s",
  Q = "SET WAYPOINT",
  W = "SELECT BLIP",
  $ = "CYCLE BLIP",
  Z = "ZOOM",
  j = "POINT OF INTEREST",
  q = "EXIT",
  ee = "The map is not open.",
  te = "This location cannot be hidden.",
  ne = "SETTINGS",
  oe = "Settings sections",
  se = "GENERAL",
  ae = "GAMEPAD",
  ie = "AUDIO",
  le = "DISPLAY",
  ce = "GRAPHICS",
  re = "ROCKSTAR EDITOR",
  de = "VOICE CHAT",
  ge = "KEYBOARD / MOUSE",
  pe = "CAMERA",
  _e = "KEY BINDINGS",
  ue = "Interface",
  ye = "Voice (pma-voice)",
  me = "Interface scale",
  he =
    "Size of the menus, map panels and minimap. 100% is designed for 1080p; raise it on large or distant screens.",
  be = "Radio volume",
  ke = "Volume of other players on your radio channel.",
  Se = "Phone call volume",
  Ee = "Volume of the other side of a phone call.",
  fe = "Increase %s",
  Te = "Decrease %s",
  we = "View only",
  Ae = "SECTION",
  Ce = "APPLY",
  ve = "APPLY CHANGES",
  Ie = "One moment…",
  Oe = "%s is shown as GTA has it and cannot be changed here right now.",
  Ne =
    "%s is one of GTA's graphics settings. Changes wait until you press SPACE to apply them.",
  Pe =
    "%s is one of GTA's own settings. Changes apply straight away and are saved to your GTA profile.",
  Ge = "Loading %s key bindings…",
  Re = "Change primary key for %s",
  Le = "Change secondary key for %s",
  xe = "GRAPHICS CHANGES ARE NOT APPLIED YET",
  Me = "APPLYING GRAPHICS SETTINGS",
  Ve = "SPACE",
  De = "Key binding categories",
  He = "Loading GTA key bindings…",
  Ye = "Search bindings, resources or a key...",
  Be = "Search key bindings",
  Ue = "ACTION",
  Fe = "PRIMARY",
  Ke = "SECONDARY",
  Xe = "No key bindings match.",
  Je = "PRESS A KEY",
  ze = "GTA sets the key you press next.",
  Qe = "Press a key",
  We = "Unknown action.",
  $e = "Unknown settings section.",
  Ze = "Invalid setting.",
  je = "That setting value is not allowed.",
  qe = "Could not read GTA settings.",
  et = "Press SPACE to apply the graphics changes first.",
  tt = "Graphics settings change through GTA's own steps.",
  nt = "Could not read GTA key bindings.",
  ot = "Unknown key binding category.",
  st = "Invalid key binding.",
  at = "No key was set.",
  it = "The key was not changed.",
  lt = {
    menu_title: h,
    menu_resume: b,
    menu_map: k,
    menu_settings: S,
    menu_legal: E,
    menu_exit: f,
    menu_label: T,
    hint_move: w,
    hint_select: A,
    hint_resume: C,
    hint_back: v,
    hint_change: I,
    exit_title: O,
    exit_body: N,
    btn_cancel: P,
    btn_exit: G,
    btn_close: R,
    legal_title: L,
    legend_title: x,
    legend_label: M,
    legend_search: V,
    legend_search_label: D,
    legend_empty: H,
    legend_no_match: Y,
    legend_prev: B,
    legend_next: U,
    legend_you: F,
    legend_other: K,
    legend_hidden_location: X,
    legend_hide: J,
    legend_show: z,
    map_hint_waypoint: Q,
    map_hint_select: W,
    map_hint_cycle: $,
    map_hint_zoom: Z,
    map_hint_poi: j,
    map_hint_exit: q,
    legend_map_closed: ee,
    legend_cannot_hide: te,
    settings_title: ne,
    settings_sections: oe,
    tab_general: se,
    tab_gamepad: ae,
    tab_audio: ie,
    tab_display: le,
    tab_graphics: ce,
    tab_editor: re,
    tab_voice: de,
    tab_mouse: ge,
    tab_camera: pe,
    tab_keys: _e,
    section_interface: ue,
    section_voice: ye,
    option_ui_scale: me,
    option_ui_scale_help: he,
    option_radio_volume: be,
    option_radio_volume_help: ke,
    option_call_volume: Se,
    option_call_volume_help: Ee,
    option_increase: fe,
    option_decrease: Te,
    option_view_only: we,
    hint_section: Ae,
    hint_apply: Ce,
    graphics_apply_button: ve,
    graphics_moment: Ie,
    gta_locked: Oe,
    gta_graphics: Ne,
    gta_setting: Pe,
    keys_loading_category: Ge,
    keys_change_primary: Re,
    keys_change_secondary: Le,
    graphics_pending: xe,
    graphics_applying: Me,
    graphics_press: Ve,
    keys_categories: De,
    keys_loading: He,
    keys_search: Ye,
    keys_search_label: Be,
    keys_action: Ue,
    keys_primary: Fe,
    keys_secondary: Ke,
    keys_no_match: Xe,
    keys_press: Je,
    keys_press_help: ze,
    keys_listening: Qe,
    err_unknown_action: We,
    err_unknown_section: $e,
    err_invalid_setting: Ze,
    err_value_not_allowed: je,
    err_read_settings: qe,
    err_apply_first: et,
    err_graphics_steps: tt,
    err_read_keys: nt,
    err_unknown_key_category: ot,
    err_invalid_key: st,
    err_no_key_set: at,
    err_key_unchanged: it,
  },
  y = "rumble-pausemenu-preview-settings",
  a = new URLSearchParams(location.search),
  p = { uiScale: 100, radioVolume: 60, callVolume: 60 };
function ct() {
  try {
    return { ...p, ...JSON.parse(localStorage.getItem(y) ?? "{}") };
  } catch {
    return { ...p };
  }
}
let i = ct(),
  l = 2,
  c = a.get("view") ?? null;
function _(o) {
  window.dispatchEvent(new MessageEvent("message", { data: o }));
}
function u(o) {
  ((c = o), _(o ? { type: "open", view: o } : { type: "close" }));
}
function rt() {
  return {
    highlight: 6,
    categories: [
      "GOVERNMENT",
      "JOBS",
      "VEHICLES",
      "SHOPS",
      "SERVICES",
      "OTHER",
    ],
    entries: [
      ["You", "radar_centre", [255, 255, 255], ""],
      ["City Hall", "radar_police_station", [93, 182, 229], "GOVERNMENT"],
      ["Courthouse Clerk", "radar_information", [240, 200, 80], "GOVERNMENT"],
      ["Pillbox Hospital", "radar_hospital", [224, 50, 50], "GOVERNMENT"],
      [
        "Police Department",
        "radar_police_station",
        [93, 182, 229],
        "GOVERNMENT",
        1,
        !1,
      ],
      ["Bilgeco Shipping", "radar_truck", [224, 50, 50], "JOBS"],
      ["Cypress Flats Depot", "radar_garbage", [240, 200, 80], "JOBS", 2],
      ["Garbage Depot", "radar_garbage", [114, 204, 114], "JOBS"],
      ["Legion Garage", "radar_garage", [114, 204, 114], "VEHICLES", 3],
      ["Clothing Store", "radar_clothes_store", [255, 255, 255], "SHOPS", 14],
    ].map(([r, t, e, n, d = 1, s = !0], g) => ({
      index: g,
      id: g,
      name: r,
      icon: t,
      colour: e,
      count: d,
      selected: 0,
      shown: s,
      isNew: !1,
      you: g === 0,
      category: n,
    })),
  };
}
let previewLegend = rt();
function dt() {
  return (
    c &&
      a.get("tab") &&
      setTimeout(() => _({ type: "open", view: c, tab: a.get("tab") }), 0),
    a.has("legend") &&
      setTimeout(() => _({ type: "legend", legend: previewLegend }), 0),
    {
      brand: "rumble",
      localeCode: "en",
      menu: [
        "resume",
        "map",
        "settings",
        "achievements",
        "hub",
        "legal",
        "exit",
      ],
      hubTitle: "RUMBLE HUB",
      artwork: {
        logo: "assets/rumble-studios-logo.png",
        settingsLogo: "assets/rumble-studios-logo.png",
      },
      locale: {
        ...lt,
        ...releaseLocale,
        quit_title: "quit",
        quit_body:
          "Are you sure you want to leave %s? You will be disconnected from the server.",
        quit_no: "No",
        quit_yes: "Yes",
      },
      colors: {
        ...m,
        ...(a.get("accent") ? { accent: "#" + a.get("accent") } : {}),
      },
      view: c,
      settings: i,
      graphicsPack: { available: !0, disabled: !1 },
    }
  );
}
const gt = [
  {
    category: "General",
    items: [
      { command: "toggleChat", label: "Toggle chat", key: "L" },
      { command: "interact", label: "Interact", key: "E" },
    ],
  },
  {
    category: "Voice",
    items: [
      { command: "+radiotalk", label: "Talk over radio", key: "LMENU" },
      { command: "cycleproximity", label: "Voice proximity", key: "F11" },
    ],
  },
  {
    category: "Vehicle",
    items: [
      { command: "engine", label: "Toggle engine", key: !1 },
      { command: "+toggleSeatbelt", label: "Seatbelt", key: "B" },
    ],
  },
];
async function pt(o, r) {
  const t = r ?? {};
  switch (o) {
    case "community":
      return {
        achievements: [],
        rules: [
          {
            title: "COMMUNITY RULES",
            body: "Configure your server rules in config/settings.lua.",
          },
        ],
        legal: [
          {
            title: "SERVER INFORMATION",
            body: "Achievements are local cosmetic progress.",
          },
        ],
      };
    case "ready":
      return dt();
    case "close":
      return (u(null), {});
    case "action": {
      const e = String(t.id);
      return (u(e === "settings" || e === "menu" ? e : null), {});
    }
    case "setting":
      return (
        (i = t.reset ? { ...p } : { ...i, [String(t.id)]: t.value }),
        localStorage.setItem(y, JSON.stringify(i)),
        i
      );
    case "graphicsState":
      return { available: !0, disabled: !1 };
    case "graphicsSetState":
      return { available: !0, disabled: !!t.disabled };
    case "sound":
      return {};
    case "keybinds":
      return gt;
    case "legendSelect":
    case "legendToggle":
    case "legendCycle":
    case "legendCategory": {
      previewLegend = {
        ...previewLegend,
        highlight: o === "legendSelect" ? t.index : previewLegend.highlight,
        entries: previewLegend.entries.map((e) =>
          o === "legendCategory" && e.category === t.category
            ? { ...e, shown: t.show }
            : e.index === t.index
              ? {
                  ...e,
                  ...(o === "legendToggle"
                    ? { shown: !e.shown }
                    : o === "legendCycle"
                      ? {
                          selected:
                            t.location ??
                            (e.selected + t.dir + e.count) % e.count,
                        }
                      : {}),
                }
              : e,
        ),
      };
      _({ type: "legend", legend: previewLegend });
      return {};
    }
    case "legendClose":
      _({ type: "legend", legend: false });
      return {};
    case "legendRect":
    case "legendRelease":
      return {};
    case "gtaCategory": {
      const e = Number(t.menuId),
        n = ["Off", "On"];
      return (
        {
          1024: {
            label: "Gamepad",
            readOnly: !1,
            rows: [
              {
                id: 4,
                type: 1,
                value: 3,
                label: "Targeting Mode",
                options: [
                  "Assisted Aim - Full",
                  "Assisted Aim - Partial",
                  "Free Aim - Assisted",
                  "Free Aim",
                ],
                max: 3,
                locked: !1,
              },
              {
                id: 3,
                type: 1,
                value: 1,
                label: "Vibration",
                options: n,
                max: 1,
                locked: !1,
              },
              {
                id: 5,
                type: 1,
                value: 0,
                label: "Invert Look",
                options: n,
                max: 1,
                locked: !1,
              },
              {
                id: 6,
                type: 2,
                value: 5,
                label: "Third Person Aiming Sensitivity",
                options: [],
                max: 14,
                locked: !1,
              },
            ],
          },
          1023: {
            label: "Display",
            readOnly: !1,
            rows: [
              {
                id: 70,
                type: 1,
                value: 0,
                label: "Weapon Target",
                options: ["Simple", "Complex"],
                max: 1,
                locked: !1,
              },
            ],
          },
          1022: {
            label: "Audio",
            readOnly: !1,
            rows: [
              {
                id: 8,
                type: 2,
                value: 7,
                label: "SFX Volume",
                options: [],
                max: 10,
                locked: !1,
              },
              {
                id: 9,
                type: 2,
                value: 4,
                label: "Music Volume",
                options: [],
                max: 10,
                locked: !1,
              },
              {
                id: 43,
                type: 1,
                value: 0,
                label: "Dialogue Boost",
                options: n,
                max: 1,
                locked: !1,
              },
            ],
          },
          1137: {
            label: "Graphics",
            readOnly: !1,
            memory: { text: "Video Memory: 1520 MB / 8024 MB", percent: 19 },
            rows: [
              {
                id: 67,
                type: 1,
                value: 2,
                label: "DirectX Version",
                options: ["DirectX 10", "DirectX 10.1", "DirectX 11"],
                max: 2,
                locked: !1,
              },
              {
                id: 62,
                type: 1,
                value: 0,
                label: "VSync",
                options: n,
                max: 1,
                locked: !1,
              },
              {
                id: 60,
                type: 1,
                value: 0,
                label: "Resolution",
                options: ["1920 x 1080"],
                max: 0,
                locked: !1,
                stepped: !0,
                text: "1920 x 1080",
              },
            ],
          },
        }[e] ?? {
          label: `Section ${e}`,
          readOnly: !1,
          rows: [
            {
              id: 30,
              type: 1,
              value: 1,
              label: "HUD",
              options: n,
              max: 1,
              locked: !1,
            },
          ],
        }
      );
    }
    case "gtaSet":
      return {};
    case "gtaApply":
      return (
        await new Promise((e) => setTimeout(e, 300)),
        { menuId: 1137, rows: !1 }
      );
    case "gtaStep": {
      const e = ["1280 x 720", "1600 x 900", "1920 x 1080", "2560 x 1440"];
      return (
        (l = (l + (Number(t.dir) > 0 ? 1 : e.length - 1)) % e.length),
        await new Promise((s) => setTimeout(s, 300)),
        {
          rows: (await pt("gtaCategory", { menuId: t.menuId })).rows.map((s) =>
            s.id === 60 ? { ...s, options: [e[l]], text: e[l] } : s,
          ),
          pending: Number(t.menuId) === 1137,
        }
      );
    }
    case "community":
      return {
        achievements: [
          {
            id: "seconds",
            title: "CITY REGULAR",
            description: "Spend 30 minutes in the city.",
            value: 900,
            target: 1800,
            unit: "min",
            divisor: 60,
            complete: false,
          },
          {
            id: "walk",
            title: "FIRST STEPS",
            description: "Travel 1 km on foot.",
            value: 1000,
            target: 1000,
            unit: "km",
            divisor: 1000,
            complete: true,
          },
          {
            id: "drive",
            title: "OPEN ROAD",
            description: "Drive 5 km as the driver.",
            value: 2100,
            target: 5000,
            unit: "km",
            divisor: 1000,
            complete: false,
          },
        ],
        rules: [
          {
            title: "RESPECT THE COMMUNITY",
            body: "Treat other players and staff respectfully.",
          },
          {
            title: "FAIR PLAY",
            body: "Do not cheat or exploit bugs. Report problems to server staff.",
          },
        ],
        legal: [
          {
            title: "COMMUNITY SERVER",
            body: "An independently operated community server.",
          },
          {
            title: "LOCAL PROGRESS",
            body: "Cosmetic milestones are saved on this device. No money or items are awarded.",
          },
        ],
      };
    case "keyCategories":
      return [
        { entry: 0, label: "General" },
        { entry: 1, label: "Movement" },
        { entry: 2, label: "Combat" },
        { entry: 10, label: "GTA Online" },
        { entry: 12, label: "FiveM" },
      ];
    case "keyCategory": {
      const e = Number(t.entry);
      return e === 12
        ? {
            entry: e,
            label: "FiveM",
            rows: [
              {
                row: 0,
                label: "Toggle chat",
                group: "chat",
                key1: "T",
                key2: !1,
              },
              {
                row: 1,
                label: "Hazard Lights",
                group: "codem-supreme-hud",
                key1: "BACKSPACE",
                key2: !1,
              },
              {
                row: 2,
                label: "Left Turn Signal",
                group: "codem-supreme-hud",
                key1: "LEFT",
                key2: !1,
              },
            ],
          }
        : {
            entry: e,
            label: "GTA Online",
            rows: [
              {
                row: 0,
                label: "Text Chat Everyone",
                group: !1,
                key1: "T",
                key2: !1,
              },
              { row: 4, label: "Drop Weapon", group: !1, key1: "F9", key2: !1 },
              {
                row: 5,
                label: "Drop Ammunition",
                group: !1,
                key1: "K",
                key2: !1,
              },
            ],
          };
    }
    case "keyRebind":
      return (
        await new Promise((e) => setTimeout(e, 900)),
        { row: Number(t.row), key1: "J", key2: !1 }
      );
    case "gtaSettings": {
      const e = {};
      for (const n of t.ids ?? [])
        e[String(n)] = n % 3 === 0 ? 1 : (n * 7) % 11;
      return {
        profile: e,
        resolution: [1920, 1080],
        aspect: 16 / 9,
        language: 0,
      };
    }
    default:
      throw new Error(`Unknown preview event ${o}`);
  }
}
export { pt as mock };

