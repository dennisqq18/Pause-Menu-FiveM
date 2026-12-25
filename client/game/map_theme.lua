local TILES = {
    { day = 'minimap_0_0', txn = 'minimap_sea_0_0', night = 'custom_escmap_night_0_0', inner = 'tgiann_escmap_night_0_0' },
    { day = 'minimap_0_1', txn = 'minimap_sea_0_1', night = 'custom_escmap_night_0_1', inner = 'tgiann_escmap_night_0_1' },
    { day = 'minimap_1_0', txn = 'minimap_sea_1_0', night = 'custom_escmap_night_1_0', inner = 'tgiann_escmap_night_1_0' },
    { day = 'minimap_1_1', txn = 'minimap_sea_1_1', night = 'custom_escmap_night_1_1', inner = 'tgiann_escmap_night_1_1' },
    { day = 'minimap_2_0', txn = 'minimap_sea_2_0', night = 'custom_escmap_night_2_0', inner = 'tgiann_escmap_night_2_0' },
    { day = 'minimap_2_1', txn = 'minimap_sea_2_1', night = 'custom_escmap_night_2_1', inner = 'tgiann_escmap_night_2_1' },
    { day = 'minimap_lod_128', night = 'custom_escmap_night_lod_128', inner = 'tgiann_escmap_night_lod_128' },
    { day = 'minimap_sea_0_0', night = 'custom_escmap_night_sea_0_0', inner = 'tgiann_escmap_night_sea_0_0' },
    { day = 'minimap_sea_0_1', night = 'custom_escmap_night_sea_0_1', inner = 'tgiann_escmap_night_sea_0_1' },
    { day = 'minimap_sea_1_0', night = 'custom_escmap_night_sea_1_0', inner = 'tgiann_escmap_night_sea_1_0' },
    { day = 'minimap_sea_1_1', night = 'custom_escmap_night_sea_1_1', inner = 'tgiann_escmap_night_sea_1_1' },
    { day = 'minimap_sea_2_0', night = 'custom_escmap_night_sea_2_0', inner = 'tgiann_escmap_night_sea_2_0' },
    { day = 'minimap_sea_2_1', night = 'custom_escmap_night_sea_2_1', inner = 'tgiann_escmap_night_sea_2_1' },
    { day = 'custom_cayo', innerDay = 'tgiann_cayo', night = 'custom_cayo_night', inner = 'tgiann_cayo_night' },
}

local nightOn = false
local replacing = false

MapTheme = {}

local function settings()
    local theme = Config.MapTheme
    if type(theme) ~= 'table' then
        return { enabled = true, dayStartHour = 6, nightStartHour = 20, checkMs = 2000 }
    end
    return theme
end

local function isNightHour()
    local theme = settings()
    local hour = GetClockHours()
    local nightStart = tonumber(theme.nightStartHour) or 20
    local dayStart = tonumber(theme.dayStartHour) or 6
    return hour >= nightStart or hour < dayStart
end

local function dayTxn(tile)
    return tile.txn or tile.day
end

local LOAD_TIMEOUT_MS = 4000
local MISSING_RETRY_MS = 60000
local missingUntil = {}

local function isKnownMissing(dict)
    local retryAt = missingUntil[dict]
    if not retryAt then return false end
    if GetGameTimer() >= retryAt then
        missingUntil[dict] = nil
        return false
    end
    return true
end

local function waitForDict(dict)
    if HasStreamedTextureDictLoaded(dict) then return true end
    if isKnownMissing(dict) then return false end
    RequestStreamedTextureDict(dict, false)
    local deadline = GetGameTimer() + LOAD_TIMEOUT_MS
    while not HasStreamedTextureDictLoaded(dict) and GetGameTimer() < deadline do
        RequestStreamedTextureDict(dict, false)
        Wait(50)
    end
    if HasStreamedTextureDictLoaded(dict) then return true end
    missingUntil[dict] = GetGameTimer() + MISSING_RETRY_MS
    return false
end

local function replacePair(origDict, origTxn, nightDict, nightTxn)
    AddReplaceTexture(origDict, origTxn, nightDict, nightTxn)
end

local function replaceTile(tile)
    if not waitForDict(tile.day) then return end
    if not waitForDict(tile.night) then return end
    local txn = dayTxn(tile)
    local origTxns = { txn, tile.day, tile.innerDay }
    local destTxns = { tile.night, tile.inner, txn, tile.day, tile.innerDay }
    local seenOrig, seenDest = {}, {}
    for i = 1, #origTxns do
        local orig = origTxns[i]
        if orig and not seenOrig[orig] then
            seenOrig[orig] = true
            seenDest = {}
            for j = 1, #destTxns do
                local dest = destTxns[j]
                if dest and not seenDest[dest] then
                    seenDest[dest] = true
                    replacePair(tile.day, orig, tile.night, dest)
                end
            end
        end
    end
end

local function restoreTile(tile)
    local txn = dayTxn(tile)
    RemoveReplaceTexture(tile.day, txn)
    RemoveReplaceTexture(tile.day, tile.day)
    if tile.innerDay then RemoveReplaceTexture(tile.day, tile.innerDay) end
    SetStreamedTextureDictAsNoLongerNeeded(tile.night)
end

local function applyNight(enable, force)
    if replacing then return end
    if not force and nightOn == enable then return end
    replacing = true
    if enable then
        for i = 1, #TILES do replaceTile(TILES[i]) end
        nightOn = true
    else
        for i = 1, #TILES do restoreTile(TILES[i]) end
        nightOn = false
    end
    replacing = false
end

function MapTheme.refresh()
    if not nightOn then return end
    CreateThread(function()
        for _, delay in ipairs({ 0, 50, 150, 400, 900 }) do
            if delay > 0 then Wait(delay) end
            if not nightOn then return end
            applyNight(true, true)
        end
    end)
end

CreateThread(function()
    local theme = settings()
    if theme.enabled == false then return end
    Wait(2500)
    applyNight(isNightHour())
    local interval = tonumber(theme.checkMs) or 2000
    if interval < 500 then interval = 500 end
    while true do
        Wait(interval)
        local wantNight = isNightHour()
        if wantNight ~= nightOn then
            applyNight(wantNight)
        end
    end
end)

CreateThread(function()
    while true do
        if nightOn then
            for i = 1, #TILES do
                if not isKnownMissing(TILES[i].night) then
                    RequestStreamedTextureDict(TILES[i].night, false)
                end
            end
            Wait(1000)
        else
            Wait(2000)
        end
    end
end)

CreateThread(function()
    local wasPause = false
    while true do
        local pause = IsPauseMenuActive()
        if pause and not wasPause and nightOn then
            MapTheme.refresh()
        end
        wasPause = pause
        Wait(pause and 100 or 250)
    end
end)

AddEventHandler('onResourceStop', function(resource)
    if resource ~= GetCurrentResourceName() then return end
    if nightOn then
        for i = 1, #TILES do restoreTile(TILES[i]) end
    end
end)
