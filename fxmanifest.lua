fx_version 'cerulean'
game 'gta5'
this_is_a_map 'yes'
lua54 'yes'

name 'Rumble Pause Menu'
author 'Rumble'
description 'Configurable pause menu, native settings bridge and map legend'
version '1.3.3'

ui_page 'web/ui/index.html'

shared_scripts {
    'shared/locales/locale.lua',
    'shared/locales/en.lua',
    'shared/locales/de.lua',
    'shared/locales/fr.lua',
    'shared/locales/es.lua',
    'shared/locales/pt.lua',
    'shared/locales/it.lua',
    'shared/locales/nl.lua',
    'shared/locales/pl.lua',
    'shared/locales/ru.lua',
    'shared/locales/tr.lua',
    'shared/locales/ar.lua',
    'shared/locales/zh-cn.lua',
    'shared/locales/zh-tw.lua',
    'shared/locales/ja.lua',
    'shared/locales/ko.lua',
    'shared/locales/ro.lua',
    'shared/locales/release.lua',
    'config/settings.lua',
    'config/integrations.lua',
    'shared/validate.lua',
}

client_scripts {
    'client/core/bootstrap.lua',
    'client/ui/settings.lua',
    'client/ui/hud.lua',
    'client/ui/theme.lua',
    'client/features/routes.lua',
    'client/game/world.lua',
    'client/game/idle_camera.lua',
    'client/game/map_zoom_limit.lua',
    'client/ui/menu.lua',
    'client/features/community.lua',
    'client/game/blips.lua',
    'client/game/legend.lua',
    'client/ui/pause.lua',
    'client/ui/keymap.lua',
    'client/game/map_theme.lua',
    'client/ui/overlay.lua',
}

server_scripts {
    '@vrp/lib/utils.lua',
    'server/main.lua',
}

dependency 'vrp'

files {
    'web/ui/index.html',
    'web/ui/assets/*',
    'web/ui/art/*',
    'web/ui/blips/*',
}

escrow_ignore {
    'config/settings.lua',
    'shared/locales/*.lua',
    'config/*.lua',
    'client/game/map_theme.lua',
}
