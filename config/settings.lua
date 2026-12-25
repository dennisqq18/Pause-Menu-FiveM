Config = {}

Config.Graphics = { resource = '', get = 'IsGraphicsPackDisabled', set = 'SetGraphicsPackDisabled' }
Config.VoiceResource = 'pma-voice'

Config.Locale = 'en'

Config.Brand = 'Rumble'

Config.ExitMessage = 'You left the server. See you soon!'

Config.Colors = {
    accent     = '#FFFFFF', 
    accentText = '#0A0A0C', 
    panel      = '#101014', 
    text       = '#FFFFFF', 
    danger     = '#E01B34', 
    route      = '#65B4D4', 
}

Config.RadarZoom = false

Config.IdleCamera = {
    preventFirstPerson = true,
    pollInterval = 250,
}

Config.MapZoomLimit = {
    enabled = true,
    maxZoomOutSteps = 2,
    wheelDebounceMs = 65,
    mapOpenTimeoutMs = 5000,
}


Config.Defaults = {
    uiScale = 100,        
    radioVolume = 60,     
    callVolume = 60,
    locale = Config.Locale,
}

Config.Keybinds = {} 

Config.Legend = {
    
    pollMs = 100,
    hiddenScanMs = 100, 
    hiddenScanBudget = 100, 
    maxEntries = 2000,
    
    emptyHoldMs = 1500,

    refreshMs = 1500,
    cache = true,

    rememberHidden = false,

    hideGameCursor = true,
    you = L('legend_you'),
    fallback = L('legend_other'),
    categories = {
        { label = L('category_government'), icons = { 'radar_police_station', 'radar_hospital' },
          words = { 'police', 'sheriff', 'ranger', 'hospital', 'medical', 'pillbox', 'city hall', 'court', 'dmv', 'jail', 'prison', 'fire' } },
        { label = L('category_jobs'), words = { 'job', 'depot', 'garbage', 'farm', 'butcher', 'shipping', 'mechanic', 'taxi', 'truck', 'mining', 'lumber', 'fishing', 'delivery', 'recycl' } },

        { label = L('category_vehicles'), icons = { 'radar_garage', 'radar_car_mod_shop', 'radar_car_wash', 'radar_getaway_car', 'radar_gang_vehicle' },
          words = { 'garage', 'impound', 'dealer', 'rental', 'rent-a-car', 'rent a car', 'motorsport', 'autos', 'fuel', 'gas station', 'car wash', 'customs' } },
        { label = L('category_shops'), icons = { 'radar_clothes_store', 'radar_barber', 'radar_tattoo', 'radar_gun_shop' },
          words = { 'store', 'shop', '24/7', 'ltd', 'liquor', 'clothing', 'barber', 'tattoo', 'ammu', 'pawn', 'market' } },
        { label = L('category_services'), words = { 'bank', 'atm', 'apartment', 'motel', 'house', 'property' } },
    },
}

Config.Hud = {
    onPauseMenu = true, 
    onMenu = true,      

    resource = '',
    hide = 'hideHUD',
    show = 'showHUD',
    restoreWithoutState = true, 

    isHidden = '',

    hideEvent = '', 
    showEvent = '', 
}

Config.Community = {
    Rules = {
        { title = 'RESPECT THE COMMUNITY', body = 'Treat other players and staff respectfully. Harassment and hate speech are not allowed.' },
        { title = 'STAY IN CHARACTER', body = 'Keep roleplay believable. Do not use information obtained outside the game to gain an advantage.' },
        { title = 'FAIR PLAY', body = 'Do not cheat, exploit bugs, or duplicate items. Report problems to server staff.' },
        { title = 'FOLLOW STAFF GUIDANCE', body = 'Follow the server rules and staff instructions. Raise disputes through the server support channels.' },
    },
    Legal = {
        { title = 'COMMUNITY SERVER', body = 'This is an independently operated community server. GTA V and related trademarks belong to their respective owners.' },
        { title = 'LOCAL PROGRESS', body = 'Built-in achievements are cosmetic milestones saved on this device for this resource. They are not account-wide rewards and do not grant money or items.' },
        { title = 'SERVER RULES', body = 'Review the community rules in Rumble Hub. Contact server staff for the policies that apply to this server.' },
    },
}




Config.Menu = { 'resume', 'map', 'settings', 'achievements', 'hub', 'legal', 'exit' }
Config.HubTitle = false 
Config.Artwork = { logo = 'assets/rumble-studios-logo.png', settingsLogo = 'assets/rumble-studios-logo.png' }
Config.MapTheme = { enabled = true, dayStartHour = 6, nightStartHour = 20, checkMs = 2000 }
Config.Backdrop = { enabled = false } 
Config.Bridge = { enabled = true, timeoutMs = 25000 }
Config.CacheVersion = '1.3.2'
Config.Controller = true
Config.Achievements = {
    { id = 'seconds', title = L('achievement_regular'), description = L('achievement_regular_help'), target = 1800, unit = 'min', divisor = 60 },
    { id = 'walk', title = L('achievement_walk'), description = L('achievement_walk_help'), target = 1000, unit = 'km', divisor = 1000 },
    { id = 'drive', title = L('achievement_drive'), description = L('achievement_drive_help'), target = 5000, unit = 'km', divisor = 1000 },
}
