UI = { view = nil, ready = false, epoch = 0 }
Settings = { values = {} }

local KVP = 'fsui:settings'
local LOCALES = {
    en = true, de = true, fr = true, es = true, pt = true, it = true,
    nl = true, pl = true, ru = true, tr = true, ar = true,
    ['zh-cn'] = true, ['zh-tw'] = true, ja = true, ko = true, ro = true,
}
local RULES = {
    uiScale = { min = 70, max = 130, step = 5 },
    radioVolume = { min = 0, max = 100, step = 5 },
    callVolume = { min = 0, max = 100, step = 5 },
    locale = { options = LOCALES },
}

local function validate(id, value)
    local default = Config.Defaults[id]
    local rule = RULES[id]
    if default == nil or not rule then return nil end

    if rule.options then
        return type(value) == 'string' and rule.options[value] and value or nil
    end

    value = tonumber(value)
    if not value or value ~= value or value == math.huge or value == -math.huge then
        return nil
    end

    value = math.max(rule.min, math.min(rule.max, value))
    return math.floor(value / rule.step + 0.5) * rule.step
end

local function apply(id)
    local values = Settings.values
    if GetResourceState(Config.VoiceResource) ~= 'started' then return end

    if id == 'radioVolume' or id == nil then
        pcall(function()
            exports[Config.VoiceResource]:setRadioVolume(values.radioVolume)
        end)
    end

    if id == 'callVolume' or id == nil then
        pcall(function()
            exports[Config.VoiceResource]:setCallVolume(values.callVolume)
        end)
    end
end

function Settings.load()
    local ok, saved = pcall(json.decode, GetResourceKvpString(KVP) or '{}')
    if not ok or type(saved) ~= 'table' then saved = {} end

    for id, default in pairs(Config.Defaults) do
        local value = validate(id, saved[id])
        Settings.values[id] = value == nil and validate(id, default) or value
    end

    Config.Locale = Settings.values.locale or Config.Locale or 'en'
    apply()
end

function Settings.save(id, value)
    local clean = validate(id, value)
    if clean == nil then
        return false, L('err_value_not_allowed')
    end

    Settings.values[id] = clean
    if id == 'locale' then
        Config.Locale = clean
        SendNUIMessage({
            type = 'locale',
            locale = LocaleTable(),
            localeCode = LocaleCode(),
        })
    end

    SetResourceKvp(KVP, json.encode(Settings.values))
    apply(id)
    return true
end

function Settings.reset()
    DeleteResourceKvp(KVP)
    Settings.values = {}
    Settings.load()
    SendNUIMessage({
        type = 'locale',
        locale = LocaleTable(),
        localeCode = LocaleCode(),
    })
end

Settings.load()

AddEventHandler('onClientResourceStart', function(resource)
    if resource == Config.VoiceResource then apply() end
end)
