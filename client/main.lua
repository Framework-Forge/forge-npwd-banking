local APP_ID = 'BANKING_APP'
local APP_PATH = '/bankingapp'

-- Agências Bancárias e Caixas Eletrônicos em Los Santos e Blaine County
local BANK_LOCATIONS = {
    -- Agências Bancárias
    { id = 1,  type = 'bank', name = 'Banco Central (Pacific)', area = 'Downtown Vinewood', x = 241.44,   y = 227.19,   z = 106.29 },
    { id = 2,  type = 'bank', name = 'Fleeca Bank - Legion',     area = 'Legion Square',     x = 149.46,   y = -1042.09, z = 29.37  },
    { id = 3,  type = 'bank', name = 'Fleeca Bank - Alta St',    area = 'Hawick',            x = 313.84,   y = -280.58,  z = 54.16  },
    { id = 4,  type = 'bank', name = 'Fleeca Bank - Hawick Ave', area = 'Burton',            x = -351.23,  y = -51.28,   z = 49.04  },
    { id = 5,  type = 'bank', name = 'Fleeca Bank - Del Perro',  area = 'Del Perro Blvd',    x = -1211.9,  y = -331.9,   z = 37.78  },
    { id = 6,  type = 'bank', name = 'Fleeca Bank - Highway',    area = 'Great Ocean Hwy',   x = -2961.14, y = 483.09,   z = 15.7   },
    { id = 7,  type = 'bank', name = 'Fleeca Bank - Route 68',   area = 'Harmony',           x = 1174.8,   y = 2708.2,   z = 38.09  },
    { id = 8,  type = 'bank', name = 'Banco de Paleto Bay',      area = 'Paleto Bay',        x = -112.22,  y = 6471.01,  z = 31.63  },

    -- Caixas Eletrônicos (ATMs)
    { id = 9,  type = 'atm',  name = 'Caixa Eletrônico - Pillbox',     area = 'Medical Center',    x = 299.5,    y = -584.8,   z = 43.3   },
    { id = 10, type = 'atm',  name = 'Caixa Eletrônico - Vinewood',    area = 'Vinewood Blvd',     x = 157.3,    y = -1019.5,  z = 29.3   },
    { id = 11, type = 'atm',  name = 'Caixa Eletrônico - Little Seoul',area = 'Little Seoul',      x = -703.8,   y = -912.8,   z = 19.2   },
    { id = 12, type = 'atm',  name = 'Caixa Eletrônico - Strawberry',  area = 'Strawberry Ave',    x = -786.3,   y = -1280.6,  z = 17.3   },
    { id = 13, type = 'atm',  name = 'Caixa Eletrônico - Aeroporto',   area = 'LSIA Terminal',     x = -1034.5,  y = -2726.0,  z = 20.2   },
    { id = 14, type = 'atm',  name = 'Caixa Eletrônico - Vespucci',    area = 'Vespucci Beach',    x = -1213.4,  y = -330.4,   z = 37.8   },
    { id = 15, type = 'atm',  name = 'Caixa Eletrônico - Mirror Park', area = 'East LS',           x = 1149.5,   y = -474.4,   z = 67.5   },
    { id = 16, type = 'atm',  name = 'Caixa Eletrônico - Rockford',    area = 'Rockford Hills',    x = -178.9,   y = 499.9,    z = 111.8  },
    { id = 17, type = 'atm',  name = 'Caixa Eletrônico - Sandy Shores',area = 'Sandy Shores 24/7', x = 1827.6,   y = 3695.6,   z = 34.3   },
    { id = 18, type = 'atm',  name = 'Caixa Eletrônico - Paleto Bay',  area = 'Paleto Posto',      x = -101.7,   y = 6469.3,   z = 31.6   },
}

local pendingCallbacks = {}
local callbackRequestId = 0

local function awaitServerCallback(name, ...)
    callbackRequestId = callbackRequestId + 1
    local reqId = callbackRequestId
    local p = promise.new()

    pendingCallbacks[reqId] = p
    TriggerServerEvent('bankingapp:server:triggerCallback', name, reqId, ...)

    SetTimeout(6000, function()
        if pendingCallbacks[reqId] then
            print(('[forge-npwd-banking] Timeout no callback: %s'):format(tostring(name)))
            pendingCallbacks[reqId]:resolve({ ok = false, error = 'Tempo limite esgotado.' })
            pendingCallbacks[reqId] = nil
        end
    end)

    local res = Citizen.Await(p)
    return res
end

RegisterNetEvent('bankingapp:client:receiveCallbackResponse', function(reqId, responseData)
    if pendingCallbacks[reqId] then
        pendingCallbacks[reqId]:resolve(responseData)
        pendingCallbacks[reqId] = nil
    end
end)

local function notifyNPWD(data)
    data = type(data) == 'table' and data or {}
    if GetResourceState('forge-npwd') ~= 'started' then return false end

    local notification = {
        notisId = tostring(data.notisId or ('forge-npwd-banking:%s'):format(GetGameTimer())),
        appId = APP_ID,
        title = tostring(data.title or 'Forge Banking'),
        content = tostring(data.content or data.message or 'Nova transação bancária.'),
        keepOpen = data.keepOpen == true,
        duration = tonumber(data.duration) or 5000,
        path = data.path or APP_PATH,
    }

    return pcall(function()
        exports['forge-npwd']:createNotification(notification)
    end)
end

-- ── NUI Callbacks ─────────────────────────────────────────────────────────────

RegisterNUICallback('getBankSecurityState', function(_, cb)
    local result = awaitServerCallback('bankingapp:server:getSecurityState')
    cb(result or { ok = false, error = 'Falha ao consultar a segurança bancária.' })
end)

RegisterNUICallback('setupBankPin', function(data, cb)
    local pin = type(data) == 'table' and data.pin or data
    local result = awaitServerCallback('bankingapp:server:setupPin', pin)
    cb(result or { ok = false, error = 'Falha ao cadastrar a senha bancária.' })
end)

RegisterNUICallback('verifyBankPin', function(data, cb)
    local pin = type(data) == 'table' and data.pin or data
    local result = awaitServerCallback('bankingapp:server:verifyPin', pin)
    cb(result or { ok = false, error = 'Falha ao validar a senha bancária.' })
end)

RegisterNUICallback('lockBankApp', function(_, cb)
    local result = awaitServerCallback('bankingapp:server:lockApp')
    cb(result or { ok = true })
end)

RegisterNUICallback('getBalance', function(_, cb)
    local result = awaitServerCallback('bankingapp:server:getBalance')
    cb(result or { ok = false, error = 'Falha ao consultar saldo.' })
end)

RegisterNUICallback('getTransactions', function(_, cb)
    local result = awaitServerCallback('bankingapp:server:getTransactions')
    cb(result or { ok = false, error = 'Falha ao obter extrato bancário.' })
end)

RegisterNUICallback('getPlayerByPhone', function(data, cb)
    local phoneNumber = type(data) == 'table' and data.phoneNumber or ''
    local result = awaitServerCallback('bankingapp:server:getPlayerByPhone', phoneNumber)
    cb(result or { ok = false, error = 'Jogador não encontrado.' })
end)

RegisterNUICallback('transfer', function(data, cb)
    local result = awaitServerCallback('bankingapp:server:transfer', data)
    cb(result or { ok = false, error = 'Falha ao processar transferência.' })
end)

RegisterNUICallback('deposit', function(data, cb)
    local amount = type(data) == 'table' and tonumber(data.amount) or tonumber(data)
    local result = awaitServerCallback('bankingapp:server:deposit', amount)
    cb(result or { ok = false, error = 'Falha ao efetuar depósito.' })
end)

RegisterNUICallback('withdraw', function(data, cb)
    local amount = type(data) == 'table' and tonumber(data.amount) or tonumber(data)
    local result = awaitServerCallback('bankingapp:server:withdraw', amount)
    cb(result or { ok = false, error = 'Falha ao efetuar saque.' })
end)

RegisterNUICallback('getAtmLocations', function(_, cb)
    local ped = PlayerPedId()
    local coords = GetEntityCoords(ped, false)
    local px, py, pz = coords.x, coords.y, coords.z

    local locations = {}
    for i = 1, #BANK_LOCATIONS do
        local loc = BANK_LOCATIONS[i]
        local dx = loc.x - px
        local dy = loc.y - py
        local dz = loc.z - pz
        local dist = math.floor(math.sqrt(dx * dx + dy * dy + dz * dz) + 0.5)
        locations[#locations + 1] = {
            id = loc.id,
            name = loc.name,
            area = loc.area,
            type = loc.type,
            x = loc.x,
            y = loc.y,
            distance = dist
        }
    end

    table.sort(locations, function(a, b) return a.distance < b.distance end)
    cb({ ok = true, data = locations })
end)

RegisterNUICallback('setWaypoint', function(data, cb)
    if type(data) == 'table' and data.x and data.y then
        local x = tonumber(data.x) + 0.0001
        local y = tonumber(data.y) + 0.0001
        SetNewWaypoint(x, y)
        cb({ ok = true })
    else
        cb({ ok = false, error = 'Coordenadas inválidas.' })
    end
end)

RegisterNUICallback('getNearbyPlayers', function(_, cb)
    local myPed = PlayerPedId()
    local myCoords = GetEntityCoords(myPed, false)
    local myPlayerId = PlayerId()
    local activePlayers = GetActivePlayers()
    local nearbyList = {}

    for i = 1, #activePlayers do
        local pId = activePlayers[i]
        if pId ~= myPlayerId then
            local targetPed = GetPlayerPed(pId)
            if targetPed and targetPed ~= 0 and DoesEntityExist(targetPed) then
                local targetCoords = GetEntityCoords(targetPed, false)
                local dist = #(myCoords - targetCoords)
                if dist <= 35.0 then
                    local sId = GetPlayerServerId(pId)
                    if sId and sId > 0 then
                        nearbyList[#nearbyList + 1] = {
                            serverId = sId,
                            distance = math.floor(dist * 10) / 10
                        }
                    end
                end
            end
        end
    end

    local result = awaitServerCallback('bankingapp:server:getNearbyPlayersInfo', nearbyList)
    cb(result or { ok = true, data = {} })
end)

RegisterNUICallback('chargePlayer', function(data, cb)
    local result = awaitServerCallback('bankingapp:server:chargePlayer', data)
    cb(result or { ok = false, error = 'Falha ao enviar cobrança.' })
end)

RegisterNUICallback('payPixInvoice', function(invoiceId, cb)
    local id = type(invoiceId) == 'table' and invoiceId.id or invoiceId
    local result = awaitServerCallback('bankingapp:server:payPixInvoice', id)
    cb(result or { ok = false, error = 'Falha ao pagar cobrança PIX.' })
end)

RegisterNUICallback('rejectPixInvoice', function(invoiceId, cb)
    local id = type(invoiceId) == 'table' and invoiceId.id or invoiceId
    local result = awaitServerCallback('bankingapp:server:rejectPixInvoice', id)
    cb(result or { ok = true })
end)

RegisterNUICallback('getPendingInvoice', function(_, cb)
    local result = awaitServerCallback('bankingapp:server:getPendingInvoice')
    cb(result or { ok = true, data = nil })
end)

-- ── Envio Unificado de Mensagens para o App (Host Forge NPWD + Iframe) ─────────────

local function sendToApp(method, data)
    if GetResourceState('forge-npwd') == 'started' then
        pcall(function()
            exports['forge-npwd']:sendForgeNPWDMessage(APP_ID, method, data)
        end)
    end
    SendNUIMessage({
        app = APP_ID,
        method = method,
        data = data
    })
end

-- ── Eventos Server -> Client ──────────────────────────────────────────────────

RegisterNetEvent('bankingapp:client:incomingTransfer', function(data)
    if type(data) ~= 'table' then return end
    local amount = tonumber(data.amount) or 0
    local from = tostring(data.from or 'Desconhecido')

    sendToApp('incomingTransfer', data)

    if amount > 0 then
        notifyNPWD({
            title = 'Transferência Recebida',
            content = ('Você recebeu $%s de %s'):format(amount, from),
            duration = 6000
        })
    end
end)

RegisterNetEvent('bankingapp:client:incomingPixInvoice', function(invoice)
    if type(invoice) ~= 'table' then return end

    print(('[forge-npwd-banking] Recebida Cobranca PIX: %s de %s valor $%s'):format(
        tostring(invoice.id), tostring(invoice.requesterName), tostring(invoice.amount)
    ))

    -- Enviar cobrança QR Code para a interface web do aplicativo do banco
    sendToApp('incomingPixInvoice', invoice)

    -- Notificação com som no Forge NPWD para o jogador abrir o celular/banco
    notifyNPWD({
        title = 'Cobrança PIX Recebida',
        content = ('%s te cobrou $%s via PIX. Verifique seu app de banco.'):format(invoice.requesterName or 'Alguém', invoice.amount or 0),
        duration = 10000
    })
end)

RegisterNetEvent('bankingapp:client:pixInvoicePaid', function(data)
    if type(data) ~= 'table' then return end

    sendToApp('pixInvoicePaid', data)

    notifyNPWD({
        title = 'PIX Recebido!',
        content = ('%s pagou sua cobrança de $%s!'):format(data.payer or 'O pagador', data.amount or 0),
        duration = 8000
    })
end)

RegisterNetEvent('bankingapp:client:pixInvoiceRejected', function(data)
    if type(data) ~= 'table' then return end

    sendToApp('pixInvoiceRejected', data)

    notifyNPWD({
        title = 'Cobrança Recusada',
        content = ('%s recusou sua cobrança de $%s.'):format(data.payer or 'O destinatário', data.amount or 0),
        duration = 7000
    })
end)

exports('notifyBanking', notifyNPWD)
