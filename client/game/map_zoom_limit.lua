MapZoomLimit = MapZoomLimit or {}

local CONTROL_GROUPS = { 2, 0 }
local CONTROL_ZOOM_OUT = 207 -- INPUT_FRONTEND_LT / PageDown
local CONTROL_ZOOM_IN = 208 -- INPUT_FRONTEND_RT / PageUp
local CONTROL_FRONTEND_AXIS_Y = 198 -- INPUT_FRONTEND_RIGHT_AXIS_Y
local CONTROL_CURSOR_SCROLL_UP = 241
local CONTROL_CURSOR_SCROLL_DOWN = 242
local CONTROL_CANCEL = 202
local CONTROL_PAUSE = 200
local CONTROL_PAUSE_ALT = 199

local sessionId = 0
local active = false

local function getSettings()
    local options = Config and Config.MapZoomLimit
    if type(options) ~= 'table' then
        return {
            enabled = true,
            maxZoomOutSteps = 2,
            wheelDebounceMs = 65,
            mapOpenTimeoutMs = 5000,
        }
    end

    return options
end

local function justPressed(control)
    for i = 1, #CONTROL_GROUPS do
        local group = CONTROL_GROUPS[i]
        if IsControlJustPressed(group, control) or IsDisabledControlJustPressed(group, control) then
            return true
        end
    end
    return false
end

local function readAxis(control)
    local strongest = 0.0
    for i = 1, #CONTROL_GROUPS do
        local value = GetControlNormal(CONTROL_GROUPS[i], control)
        if math.abs(value) > math.abs(strongest) then
            strongest = value
        end
    end
    return strongest
end

local function blockZoomOut()
    for i = 1, #CONTROL_GROUPS do
        local group = CONTROL_GROUPS[i]
        DisableControlAction(group, CONTROL_ZOOM_OUT, true)
        DisableControlAction(group, CONTROL_FRONTEND_AXIS_Y, true)
        DisableControlAction(group, CONTROL_CURSOR_SCROLL_DOWN, true)
    end
end

local function isCancelPressed()
    return justPressed(CONTROL_CANCEL)
        or justPressed(CONTROL_PAUSE)
        or justPressed(CONTROL_PAUSE_ALT)
end

local function finishSession(id)
    if id ~= sessionId then return end
    active = false
end

function MapZoomLimit.stop()
    sessionId = sessionId + 1
    active = false
end

function MapZoomLimit.start()
    local options = getSettings()
    if options.enabled == false then return end

    sessionId = sessionId + 1
    local currentSession = sessionId
    local maxZoomOut = math.max(0, math.floor(tonumber(options.maxZoomOutSteps) or 2))
    local wheelDebounce = math.max(0, tonumber(options.wheelDebounceMs) or 65)
    local openTimeout = math.max(1000, tonumber(options.mapOpenTimeoutMs) or 5000)

    active = true

    CreateThread(function()
        local openDeadline = GetGameTimer() + openTimeout

        while active and currentSession == sessionId and not IsPauseMenuActive() do
            if GetGameTimer() >= openDeadline then
                finishSession(currentSession)
                return
            end
            Wait(0)
        end

        if not active or currentSession ~= sessionId then return end

        -- Let the native map page finish opening before counting input.
        local readyAt = GetGameTimer() + 180
        while active and currentSession == sessionId and IsPauseMenuActive() and GetGameTimer() < readyAt do
            Wait(0)
        end

        local zoomOffset = 0
        local lastWheelAt = -wheelDebounce
        local wheelDownLatched = false
        local wheelUpLatched = false

        while active and currentSession == sessionId and IsPauseMenuActive() do
            if isCancelPressed() then
                finishSession(currentSession)
                return
            end

            local axisY = readAxis(CONTROL_FRONTEND_AXIS_Y)
            local axisDown = axisY > 0.25 and not wheelDownLatched
            local axisUp = axisY < -0.25 and not wheelUpLatched

            if axisY <= 0.08 then wheelDownLatched = false end
            if axisY >= -0.08 then wheelUpLatched = false end
            if axisDown then wheelDownLatched = true end
            if axisUp then wheelUpLatched = true end

            local wheelDown = justPressed(CONTROL_FRONTEND_AXIS_Y)
                or justPressed(CONTROL_CURSOR_SCROLL_DOWN)
                or axisDown
            local wheelUp = justPressed(CONTROL_CURSOR_SCROLL_UP) or axisUp
            local now = GetGameTimer()
            local acceptWheelStep = wheelDown and (now - lastWheelAt >= wheelDebounce)

            if acceptWheelStep then
                lastWheelAt = now
            end

            local zoomOutPressed = justPressed(CONTROL_ZOOM_OUT) or acceptWheelStep
            local zoomInPressed = justPressed(CONTROL_ZOOM_IN) or wheelUp

            if zoomOffset <= -maxZoomOut then
                blockZoomOut()
            end

            if zoomOutPressed then
                if zoomOffset > -maxZoomOut then
                    zoomOffset = zoomOffset - 1
                else
                    blockZoomOut()
                end
            elseif zoomInPressed then
                zoomOffset = zoomOffset + 1
            end

            Wait(0)
        end

        finishSession(currentSession)
    end)
end

AddEventHandler('onClientResourceStop', function(resourceName)
    if resourceName == GetCurrentResourceName() then
        MapZoomLimit.stop()
    end
end)
