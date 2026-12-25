RegisterNetEvent('rumble-pausemenu:exit', function()
    local src = source

    if type(src) ~= 'number' or src <= 0 or not GetPlayerName(src) then
        return
    end

    local message = Config.ExitMessage
    if type(message) ~= 'string' then
        message = ''
    end

    DropPlayer(src, message)
end)
