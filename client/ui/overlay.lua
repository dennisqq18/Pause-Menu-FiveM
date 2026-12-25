local ACTIVE_VIEWS = {
    menu = true,
    settings = true,
}

CreateThread(function()
    while true do
        local view = UI and UI.view
        if view and ACTIVE_VIEWS[view] then
            HideHudAndRadarThisFrame()
            Wait(0)
        else
            Wait(200)
        end
    end
end)
