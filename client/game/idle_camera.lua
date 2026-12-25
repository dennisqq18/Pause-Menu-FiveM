local options = Config.IdleCamera or {}
local preventFirstPerson = options.preventFirstPerson ~= false
local pollInterval = tonumber(options.pollInterval) or 250
pollInterval = math.max(100, math.min(pollInterval, 1000))

local isIdleCameraRendering = IsCinematicIdleCamRendering
local disableOnFootFirstPerson = DisableOnFootFirstPersonViewThisUpdate or DisableFirstPersonCamThisFrame
local disableVehicleFirstPerson = DisableVehicleFirstPersonCamThisFrame

CreateThread(function()
    while true do
        if not preventFirstPerson or type(isIdleCameraRendering) ~= 'function' or not isIdleCameraRendering() then
            Wait(pollInterval)
        else
            local ped = PlayerPedId()

            if DoesEntityExist(ped) and IsPedInAnyVehicle(ped, false) then
                if type(disableVehicleFirstPerson) == 'function' then
                    disableVehicleFirstPerson()
                end
            elseif type(disableOnFootFirstPerson) == 'function' then
                disableOnFootFirstPerson()
            end

            Wait(0)
        end
    end
end)
