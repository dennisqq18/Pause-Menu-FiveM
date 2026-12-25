<div align="center">
  <img src="web/ui/assets/rumble-studios-logo.png" alt="Rumble Pause Menu" width="112" />
  <h1>RUMBLE PAUSE MENU</h1>
  <p><strong>A polished, feature-rich pause menu for FiveM.</strong></p>
  <p>
    A modern Lua + React NUI experience, designed around the Rumble visual identity.
  </p>
  <p>
    <img alt="FiveM" src="https://img.shields.io/badge/FiveM-Resource-13A8A8?style=for-the-badge" />
    <img alt="Lua 5.4" src="https://img.shields.io/badge/Lua-5.4-000080?style=for-the-badge&logo=lua&logoColor=white" />
    <img alt="React NUI" src="https://img.shields.io/badge/React-NUI-149ECA?style=for-the-badge&logo=react&logoColor=white" />
    <img alt="vRP" src="https://img.shields.io/badge/Framework-vRP-8A63D2?style=for-the-badge" />
    <img alt="Version" src="https://img.shields.io/badge/Version-1.3.3-D7A83E?style=for-the-badge" />
  </p>
  <p>
    <sub>MENU &nbsp; • &nbsp; MAP &nbsp; • &nbsp; SETTINGS &nbsp; • &nbsp; COMMUNITY &nbsp; • &nbsp; CUSTOMIZATION</sub>
  </p>
</div>

---

## ✦ Overview

**Rumble Pause Menu** replaces the standard pause-menu experience with a custom FiveM NUI interface. It combines client/server logic written in **Lua 5.4** with a **React-based interface**, while keeping native GTA V menus and game settings available where they are required.

The project focuses on a clean, dark interface, responsive interactions, practical player tools and configurable integrations. The NUI is shipped as prebuilt assets, so a server owner does **not** need Node.js or npm to run the resource.

> **Design inspiration**  
> The interface and overall pause-menu experience are inspired by the visual direction seen on the **NoPixel V FiveM server**. Rumble Pause Menu is an independent community project; it is **not an official NoPixel product**, is not affiliated with or endorsed by NoPixel, and does not claim ownership of NoPixel branding or assets.

## ✦ Feature highlights

| Area | Included features |
| --- | --- |
| **Pause Menu** | Resume, Map, Settings, Achievements, Rumble Hub, Legal Information and Exit. |
| **Map & Legend** | Blip discovery, categories, search/filtering, visibility controls and map navigation. |
| **Day / Night Map** | Automatic map-texture switching based on the in-game clock. Default day: `06:00–19:59`; night: `20:00–05:59`. |
| **Map Zoom** | Configurable zoom-out limit. Default: two steps below the map's initial zoom level. |
| **Game Settings** | Bridge to supported native GTA V settings, including Display, Audio, Graphics, Camera, Gamepad and keyboard/mouse settings. Availability depends on the game build. |
| **Localization** | 16 interface languages, including English and Romanian. |
| **Voice Tools** | Local microphone check and headphone output test. Optional volume integration with `pma-voice`. |
| **Achievements** | Local playtime, walking-distance and driving-distance milestones, stored using Resource KVP. |
| **Community Pages** | Configurable rules and legal-information pages. |
| **Idle Camera** | Optional handling of GTA V's idle cinematic camera / first-person transition behaviour. |
| **Controller Support** | Controller-aware menu navigation, alongside keyboard and mouse interaction. |
| **UI Preview** | Integrated WebGL game-preview renderer in the settings area. No external screenshot resource is required for this renderer. |

## ✦ Interface sections

### `01` — Pause Menu

- **RESUME** — return to the game.
- **MAP** — open the native GTA V pause map.
- **SETTINGS** — access supported native settings and Rumble options.
- **ACHIEVEMENTS** — view local progress milestones.
- **RUMBLE HUB** — display configurable community rules and information.
- **LEGAL INFORMATION** — show the configured legal notices.
- **EXIT** — leave the server using the configured exit flow.

### `02` — Map & Navigation

- Map legend with categorized points of interest.
- Search and filtering for map entries.
- Controls for hiding and restoring selected blips.
- Day/night map texture sets streamed with the resource.
- Automatic theme switching using the **in-game time**, not the player's Windows clock.
- Optional zoom-out restriction relative to the map's opening zoom level.

### `03` — Settings

- Native GTA V settings bridge.
- Rumble UI scale and locale preferences.
- Audio / voice-related controls supported by the installed integrations.
- Settings search and contextual preview behaviour.
- Keyboard, mouse and controller navigation support.

### `04` — Voice Check

The voice tools are intended for local device checks:

- Check microphone input through the NUI audio capture flow.
- Play a short output test through the selected audio device.
- Stop the microphone monitor when the voice panel is closed or the menu is dismissed.

Microphone access depends on FiveM/CEF and operating-system permissions. Use headphones during microphone monitoring to reduce acoustic feedback. The local test is separate from the server's voice transmission pipeline.

### `05` — Achievements & Community

The default achievement set tracks:

| Achievement | Default target |
| --- | ---: |
| **Regular Client** | 30 minutes in the city |
| **First Steps** | 1 km travelled on foot |
| **Open Road** | 5 km driven as the vehicle's driver |

Progress is stored locally with **Resource KVP**. These milestones are cosmetic, device-local progress indicators; they do not grant money or items and are not account-wide rewards.

Community rules and legal-information entries can be edited in `config/settings.lua`.

---

## ✦ Requirements & integrations

### Required

- A working **FiveM** server running GTA V.
- **vRP**, available as a resource named `vrp` (the manifest loads `@vrp/lib/utils.lua`).
- Lua 5.4 support, declared by the resource manifest.

### Optional integrations

| Resource / system | Purpose | Configuration |
| --- | --- | --- |
| `pma-voice` | Radio and call volume integration. | `Config.VoiceResource` |
| Custom HUD | Hide/show an external HUD while the pause menu is open. | `Config.Hud` |
| Graphics resource | Optional graphics-pack state integration. | `Config.Graphics` |

**Not required:** `screenshot-basic`, Node.js, npm, MySQL, oxmysql or a separate SQL database for the built-in features described here.

> If your vRP resource uses a different resource name or a non-standard library path, adjust the dependency and manifest entries to match your server setup.

## ✦ Installation

### 1. Add the resource

Extract the archive and place the `rumble-pausemenu` folder inside your server's resources directory.

```text
resources/
└── [local]/
    └── rumble-pausemenu/
        ├── client/
        ├── config/
        ├── server/
        ├── shared/
        ├── stream/
        ├── web/
        └── fxmanifest.lua
```

### 2. Set the start order

Add the resource to `server.cfg`. Start vRP first. If you use `pma-voice`, start it before Rumble so its exports are available when needed.

```cfg
ensure vrp
ensure pma-voice       # Optional — remove this line if not installed
ensure rumble-pausemenu
```

### 3. Start or restart

```cfg
refresh
ensure rumble-pausemenu
```

For an already-running resource:

```cfg
restart rumble-pausemenu
```

### 4. Open the menu

Press **ESC** in-game. If another pause-menu resource or script captures the same control, resolve that conflict before testing Rumble.

---

## ✦ Configuration

Most server-owner settings are in:

```text
rumble-pausemenu/config/settings.lua
```

External integration names and related options are also defined in:

```text
rumble-pausemenu/config/integrations.lua
```

### General settings

| Setting | Default | Description |
| --- | --- | --- |
| `Config.Brand` | `Rumble` | Brand name used by the interface. |
| `Config.Locale` | `en` | Default interface language. |
| `Config.ExitMessage` | English message | Text used by the exit flow. |
| `Config.VoiceResource` | `pma-voice` | Name of the voice resource used for optional volume integration. |
| `Config.Controller` | `true` | Enables controller-aware navigation support. |

### Map theme

```lua
Config.MapTheme = {
    enabled = true,
    dayStartHour = 6,
    nightStartHour = 20,
    checkMs = 2000,
}
```

The schedule follows the **GTA V in-game clock**. Make sure your server's time synchronisation behaves as expected.

### Map zoom limit

```lua
Config.MapZoomLimit = {
    enabled = true,
    maxZoomOutSteps = 2,
    wheelDebounceMs = 65,
    mapOpenTimeoutMs = 5000,
}
```

`maxZoomOutSteps` controls how many zoom-out steps are permitted below the map's initial zoom level.

### Idle camera

```lua
Config.IdleCamera = {
    preventFirstPerson = true,
    pollInterval = 250,
}
```

### Default UI values

```lua
Config.Defaults = {
    uiScale = 100,
    radioVolume = 60,
    callVolume = 60,
    locale = Config.Locale,
}
```

### HUD integration

The external HUD integration is disabled by default because `Config.Hud.resource` is empty. If your HUD provides compatible exports or events, configure the resource name and the corresponding hide/show functions in `Config.Hud`.

Do not copy export names from another HUD without checking that resource's API.

### Graphics integration

`Config.Graphics.resource` is empty by default. Set it only when the graphics resource installed on your server exposes the configured getter/setter functions.

### Community content & achievements

Edit these entries in `config/settings.lua`:

- `Config.Community.Rules` — Rumble Hub rules.
- `Config.Community.Legal` — legal-information cards.
- `Config.Achievements` — achievement IDs, descriptions and targets.
- `Config.Menu` — menu item order and visibility.

### Available locales

The resource includes **16 locales**:

`en` English · `ro` Română · `de` Deutsch · `fr` Français · `es` Español · `pt` Português · `it` Italiano · `nl` Nederlands · `pl` Polski · `ru` Русский · `tr` Türkçe · `ar` العربية · `zh-cn` 简体中文 · `zh-tw` 繁體中文 · `ja` 日本語 · `ko` 한국어

The default locale is configured with `Config.Locale`. Players can also choose a supported language from the interface where the locale selector is available.

---

## ✦ Project structure

```text
rumble-pausemenu/
│
├── client/
│   ├── core/          # Bootstrap and shared client setup
│   ├── features/      # Community pages and route tools
│   ├── game/          # Map, blips, legend, idle camera and zoom logic
│   └── ui/             # Pause menu, settings, HUD, theme and keymap
│
├── config/             # Main settings and integration options
├── server/             # Server-side events
├── shared/             # Shared validation and locale files
│   └── locales/
├── stream/             # Map textures and GTA pause-menu Scaleform assets
└── web/
    └── ui/             # Prebuilt React NUI
        ├── assets/      # JavaScript, CSS, fonts and emblem
        ├── art/         # UI artwork
        └── blips/       # Map legend icon set
```

## ✦ Troubleshooting

<details>
  <summary><strong>ESC does not open the menu</strong></summary>

  - Check that `vrp` and `rumble-pausemenu` are started.
  - Check the F8 console for Lua or NUI errors.
  - Make sure another pause-menu resource is not intercepting ESC.
  - Restart the resource after changing its configuration.
</details>

<details>
  <summary><strong>Native GTA settings do not respond</strong></summary>

  - Close other native menus before opening the settings bridge.
  - Check for other resources that take control of GTA's pause menu or Scaleform UI.
  - Review F8 for bridge timeout or Scaleform errors.
</details>

<details>
  <summary><strong>Radio / call volume controls are unavailable</strong></summary>

  - Confirm `pma-voice` is installed and started.
  - Confirm `Config.VoiceResource` matches its resource folder name.
  - Check the installed version's available exports before enabling the integration.
</details>

<details>
  <summary><strong>Microphone test does not start or sounds distorted</strong></summary>

  - Allow microphone access in the FiveM/CEF and operating-system privacy settings.
  - Select the correct input device in Windows and in the test interface, if available.
  - Use headphones to avoid acoustic feedback from speakers.
  - Check the input level and disable conflicting virtual-microphone processing while testing.
  - Remember that the local monitor test is not a test of the server voice channel.
</details>

<details>
  <summary><strong>Map day/night textures do not switch</strong></summary>

  - Confirm `Config.MapTheme.enabled = true`.
  - Check that the in-game clock changes and is synchronised as expected.
  - Keep the streamed texture filenames unchanged unless the references in `client/game/map_theme.lua` are updated as well.
</details>

<details>
  <summary><strong>Settings or interface load slowly</strong></summary>

  - Check F8 for missing NUI assets or JavaScript errors.
  - Make sure the resource folder was extracted completely.
  - Restart the resource after updating and clear the FiveM client cache only if stale NUI files continue to load.
</details>

## ✦ Development notes

- **Lua** handles FiveM natives, client/server events and game integration.
- **React** handles the NUI presentation and interactive interface.
- The web interface is shipped as prebuilt static assets; a build toolchain is not needed on the game server.
- The settings preview uses the renderer bundled with the resource; `screenshot-basic` is not a requirement for it.
- Built-in achievements use Resource KVP and do not require SQL storage.

## ✦ Credits, inspiration & legal notice

- **Visual / UX inspiration:** the pause-menu experience and visual direction of the **NoPixel V** FiveM server.
- **Project identity:** Rumble Pause Menu is an independent Rumble community resource.
- **NoPixel disclaimer:** NoPixel and NoPixel V are referenced only to identify the design inspiration. This project is not affiliated with, sponsored by, or endorsed by NoPixel or its operators.
- **Game trademarks:** Grand Theft Auto V, Rockstar Games and FiveM/Cfx.re names and marks belong to their respective owners.
- **Third-party assets:** fonts, libraries and game-related assets remain subject to their own licenses and terms.

> This repository does not include an explicit open-source license by default. Add a `LICENSE` file before publishing if you want to grant others formal reuse, modification or redistribution rights.

---

<div align="center">
  <h3>⚡ RUMBLE — BUILT FOR THE CITY ⚡</h3>
  <p><strong>Thanks for checking out Rumble Pause Menu.</strong></p>
  <sub>Designed for FiveM communities · Powered by Lua and React NUI</sub>
</div>
