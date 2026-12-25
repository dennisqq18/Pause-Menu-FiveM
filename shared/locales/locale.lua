Locales = Locales or {}

function LocaleCode()
    local wanted = type(Config) == 'table' and Config.Locale or 'en'
    if type(wanted) ~= 'string' then return 'en' end
    wanted = wanted:lower():gsub('_', '-')
    local aliases = { ['pt-br'] = 'pt', ['pt-pt'] = 'pt', ['zh-hans'] = 'zh-cn', ['zh-hant'] = 'zh-tw', zh = 'zh-cn' }
    wanted = aliases[wanted] or wanted
    if Locales[wanted] then return wanted end
    local base = wanted:match('^([a-z]+)')
    return Locales[base] and base or 'en'
end

local function usable(text)
    return type(text) == 'string' and text:find('%S') ~= nil
end

function L(key, ...)
    local active = Locales[LocaleCode()] or {}
    local text = active[key]
    if not usable(text) then text = Locales.en and Locales.en[key] end
    if not usable(text) then text = key end
    if select('#', ...) == 0 then return text end

    local ok, formatted = pcall(string.format, text, ...)
    return ok and formatted or text
end

function LocaleTable()
    local all = {}
    for key, text in pairs(Locales.en or {}) do if usable(text) then all[key] = text end end
    for key, text in pairs(Locales[LocaleCode()] or {}) do
        if usable(text) then all[key] = text end
    end
    return all
end
