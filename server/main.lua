local serverCallbacks = {}

local function registerCallback(name, handler)
    serverCallbacks[name] = handler
end

local db = pr_lib.database
local APP_SECURITY_ID = 'BANKING_APP'
local securitySessions = {}
local publicCallbacks = {
    ['bankingapp:server:getSecurityState'] = true,
    ['bankingapp:server:setupPin'] = true,
    ['bankingapp:server:verifyPin'] = true,
    ['bankingapp:server:lockApp'] = true,
}

local function getPhoneContext(src)
    local context = pr_lib.phone and pr_lib.phone.GetActiveContext
        and pr_lib.phone.GetActiveContext(src)
        or nil
    if type(context) ~= 'table' or not context.deviceId or not context.ownerIdentifier then return nil end
    return context
end

local function isBankAuthorized(src)
    local context = getPhoneContext(src)
    local session = securitySessions[src]
    return context ~= nil
        and session ~= nil
        and session.deviceId == context.deviceId
        and session.expiresAt > os.time()
end

CreateThread(function()
    db.query([[
        CREATE TABLE IF NOT EXISTS forge_phone_app_security (
            device_id varchar(36) NOT NULL,
            app_id varchar(64) NOT NULL,
            pin_hash char(64) NOT NULL,
            pin_salt varchar(64) NOT NULL,
            pin_length tinyint unsigned NOT NULL,
            fail_count smallint unsigned NOT NULL DEFAULT 0,
            locked_until timestamp NULL DEFAULT NULL,
            created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (device_id, app_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ]])
end)

local function validPin(pin)
    pin = tostring(pin or '')
    return pin:match('^%d%d%d%d%d?%d?%d?%d?$') and #pin >= 4 and #pin <= 8 and pin or nil
end

local function randomSalt()
    return ('%08x%08x%08x%08x'):format(
        math.random(0, 0x7fffffff), math.random(0, 0x7fffffff),
        math.random(0, 0x7fffffff), os.time() % 0x7fffffff
    )
end

registerCallback('bankingapp:server:getSecurityState', function(source)
    local context = getPhoneContext(source)
    if not context then return { ok = false, error = 'Nenhum aparelho ativo.' } end
    local row = db.single([[
        SELECT pin_length, UNIX_TIMESTAMP(locked_until) AS locked_until_epoch
          FROM forge_phone_app_security
         WHERE device_id = ? AND app_id = ? LIMIT 1
    ]], { context.deviceId, APP_SECURITY_ID })
    local lockedUntil = row and tonumber(row.locked_until_epoch) or 0
    return {
        ok = true,
        data = {
            configured = row ~= nil,
            unlocked = isBankAuthorized(source),
            pinLength = row and tonumber(row.pin_length) or nil,
            lockedSeconds = math.max(0, lockedUntil - os.time()),
        }
    }
end)

registerCallback('bankingapp:server:setupPin', function(source, rawPin)
    local context = getPhoneContext(source)
    local pin = validPin(rawPin)
    if not context or not pin then return { ok = false, error = 'Use uma senha numérica de 4 a 8 dígitos.' } end
    local existing = db.scalar('SELECT 1 FROM forge_phone_app_security WHERE device_id = ? AND app_id = ? LIMIT 1', { context.deviceId, APP_SECURITY_ID })
    if existing then return { ok = false, error = 'A senha bancária já foi cadastrada.' } end
    local salt = randomSalt()
    local inserted = db.insert([[
        INSERT INTO forge_phone_app_security (device_id, app_id, pin_hash, pin_salt, pin_length)
        VALUES (?, ?, SHA2(CONCAT(?, ?), 256), ?, ?)
    ]], { context.deviceId, APP_SECURITY_ID, pin, salt, salt, #pin })
    if not inserted then return { ok = false, error = 'Não foi possível cadastrar a senha bancária.' } end
    securitySessions[source] = { deviceId = context.deviceId, expiresAt = os.time() + 43200 }
    return { ok = true, data = { unlocked = true } }
end)

registerCallback('bankingapp:server:verifyPin', function(source, rawPin)
    local context = getPhoneContext(source)
    local pin = validPin(rawPin)
    if not context or not pin then return { ok = false, error = 'Senha bancária inválida.' } end
    local row = db.single([[
        SELECT pin_hash = SHA2(CONCAT(?, pin_salt), 256) AS valid_pin,
               fail_count, UNIX_TIMESTAMP(locked_until) AS locked_until_epoch
          FROM forge_phone_app_security
         WHERE device_id = ? AND app_id = ? LIMIT 1
    ]], { pin, context.deviceId, APP_SECURITY_ID })
    if not row then return { ok = false, error = 'Cadastre a senha bancária primeiro.', setupRequired = true } end
    local lockedUntil = tonumber(row.locked_until_epoch) or 0
    if lockedUntil > os.time() then
        return { ok = false, error = ('Banco bloqueado por %s segundos.'):format(lockedUntil - os.time()) }
    end
    if row.valid_pin ~= true and tonumber(row.valid_pin) ~= 1 then
        local fails = (tonumber(row.fail_count) or 0) + 1
        local lock = fails >= 5
        db.update([[
            UPDATE forge_phone_app_security
               SET fail_count = ?, locked_until = CASE WHEN ? THEN DATE_ADD(CURRENT_TIMESTAMP, INTERVAL 30 SECOND) ELSE NULL END
             WHERE device_id = ? AND app_id = ?
        ]], { lock and 0 or fails, lock, context.deviceId, APP_SECURITY_ID })
        return { ok = false, error = lock and 'Muitas tentativas. Banco bloqueado por 30 segundos.' or 'Senha bancária incorreta.' }
    end
    db.update('UPDATE forge_phone_app_security SET fail_count = 0, locked_until = NULL WHERE device_id = ? AND app_id = ?', { context.deviceId, APP_SECURITY_ID })
    securitySessions[source] = { deviceId = context.deviceId, expiresAt = os.time() + 43200 }
    return { ok = true, data = { unlocked = true } }
end)

registerCallback('bankingapp:server:lockApp', function(source)
    securitySessions[source] = nil
    return { ok = true }
end)

AddEventHandler('playerDropped', function()
    securitySessions[source] = nil
end)

RegisterNetEvent('bankingapp:server:triggerCallback', function(name, reqId, ...)
    local src = source
    local handler = serverCallbacks[name]
    if not handler then
        print(('[forge-npwd-banking] Callback desconhecido chamado: %s'):format(tostring(name)))
        TriggerClientEvent('bankingapp:client:receiveCallbackResponse', src, reqId, { ok = false, error = 'Callback não encontrado.' })
        return
    end

    if not publicCallbacks[name] and not isBankAuthorized(src) then
        TriggerClientEvent('bankingapp:client:receiveCallbackResponse', src, reqId, { ok = false, error = 'BANK_APP_LOCKED' })
        return
    end

    local ok, result = pcall(handler, src, ...)
    if not ok then
        print(('[forge-npwd-banking] Erro ao executar callback %s: %s'):format(tostring(name), tostring(result)))
        TriggerClientEvent('bankingapp:client:receiveCallbackResponse', src, reqId, { ok = false, error = 'Erro ao processar requisição no servidor.' })
        return
    end

    TriggerClientEvent('bankingapp:client:receiveCallbackResponse', src, reqId, result)
end)

-- ── Funções de Apoio ─────────────────────────────────────────────────────────

local function getPlayerCitizenId(src)
    local context = getPhoneContext(src)
    return context and context.ownerIdentifier or nil
end

local function getPlayerByCitizenId(citizenId)
    if not citizenId then return nil end
    return pr_lib.framework.GetPlayerFromIdentifier(citizenId)
        or (pr_lib.framework.GetOfflinePlayer and pr_lib.framework.GetOfflinePlayer(citizenId))
end

local function getCitizenName(citizenId, fallback)
    local Player = getPlayerByCitizenId(citizenId)
    local data = Player and Player.PlayerData or nil
    local charinfo = data and data.charinfo or {}
    local name = (('%s %s'):format(charinfo.firstname or '', charinfo.lastname or '')):gsub('^%s*(.-)%s*$', '%1')
    return name ~= '' and name or fallback or 'Desconhecido'
end

local function getPhoneResource()
    if GetResourceState('forge-npwd') == 'started' then return 'forge-npwd' end
    return nil
end

local function getPhonePlayerData(locator)
    local resource = getPhoneResource()
    if not resource then return nil end
    local ok, data = pcall(function()
        return exports[resource]:getPlayerData(locator)
    end)
    return ok and data or nil
end

local function getPlayerFunds(src)
    local owner = getPlayerCitizenId(src)
    if not owner then return 0, 0 end
    local bank = tonumber(pr_lib.framework.GetPlayerAccountBalance(owner, 'bank')) or 0
    local cash = tonumber(pr_lib.framework.GetPlayerAccountBalance(owner, 'cash')) or 0

    -- Fallback direto ao objeto Player
    if bank == 0 and cash == 0 then
        local Player = pr_lib.framework.GetPlayerFromIdentifier(owner)
            or (pr_lib.framework.GetOfflinePlayer and pr_lib.framework.GetOfflinePlayer(owner))
        if Player and Player.PlayerData and Player.PlayerData.money then
            bank = tonumber(Player.PlayerData.money.bank) or 0
            cash = tonumber(Player.PlayerData.money.cash) or 0
        end
    end

    return bank, cash
end

local function findOnlinePlayerByPhone(phoneNumber)
    if not phoneNumber or phoneNumber == '' then return nil end
    local cleanTarget = tostring(phoneNumber):gsub('%D', '')

    -- 1. Consultar export nativo do Forge NPWD se disponível
    do
        local data = getPhonePlayerData({ phoneNumber = phoneNumber })
        if data and data.source and GetPlayerEndpoint(data.source) then
            local accountName = getCitizenName(data.identifier, '')
            return {
                source = tonumber(data.source),
                identifier = data.identifier,
                phoneNumber = data.phoneNumber or tostring(phoneNumber),
                firstname = data.firstName or '',
                lastname = data.lastName or '',
                name = accountName
            }
        end
    end

    -- 2. Iterar jogadores online
    local players = GetPlayers()
    for i = 1, #players do
        local pSrc = tonumber(players[i])
        if pSrc and GetPlayerEndpoint(pSrc) then
            local pPhone = nil
            local fName = ''
            local lName = ''
            local cid = nil

            -- Forge NPWD player data por source
            do
                local pData = getPhonePlayerData({ source = pSrc })
                if pData and pData.phoneNumber then
                    pPhone = tostring(pData.phoneNumber)
                    fName = pData.firstName or ''
                    lName = pData.lastName or ''
                    cid = pData.identifier
                end
            end

            -- Fallback para pr_lib.framework / QBCore
            if not pPhone or pPhone == '' then
                local Player = pr_lib.framework and pr_lib.framework.GetPlayer(pSrc)
                if Player and Player.PlayerData then
                    cid = Player.PlayerData.citizenid
                    local charinfo = Player.PlayerData.charinfo or {}
                    pPhone = charinfo.phone or Player.PlayerData.phone_number or (Player.PlayerData.metadata and Player.PlayerData.metadata.phoneNumber)
                    fName = charinfo.firstname or ''
                    lName = charinfo.lastname or ''
                end
            end

            if pPhone and pPhone ~= '' then
                local cleanPhone = tostring(pPhone):gsub('%D', '')
                if cleanPhone == cleanTarget or tostring(pPhone) == tostring(phoneNumber) then
                    return {
                        source = pSrc,
                        identifier = cid or ('ID-%s'):format(pSrc),
                        phoneNumber = tostring(pPhone),
                        firstname = fName,
                        lastname = lName,
                        name = getCitizenName(cid, '')
                    }
                end
            end
        end
    end

    -- O aparelho de destino não precisa estar ativo: a linha pertence ao perfil
    -- e o perfil aponta para o proprietário registrado do dispositivo.
    local registered = db.single([[
        SELECT d.registered_owner_citizenid AS identifier, l.phone_number
          FROM forge_phone_lines l
          JOIN forge_phone_devices d ON d.profile_id = l.profile_id
         WHERE l.phone_number = ?
            OR REPLACE(REPLACE(l.phone_number, '-', ''), ' ', '') = ?
         LIMIT 1
    ]], { tostring(phoneNumber), cleanTarget })
    if registered and registered.identifier then
        return {
            source = nil,
            identifier = tostring(registered.identifier),
            phoneNumber = tostring(registered.phone_number or phoneNumber),
            firstname = '',
            lastname = '',
            name = getCitizenName(tostring(registered.identifier), '')
        }
    end
    return nil
end

-- ── Callbacks ─────────────────────────────────────────────────────────────────

-- Consultar Saldo (Saldo Bancário e Dinheiro em mãos)
registerCallback('bankingapp:server:getBalance', function(source)
    local citizenId = getPlayerCitizenId(source)
    if not citizenId then return { ok = false, error = 'Jogador não identificado.' } end

    local bankBalance, cashBalance = getPlayerFunds(source)

    return {
        ok = true,
        data = {
            bank = bankBalance,
            cash = cashBalance,
            citizenid = citizenId
        }
    }
end)

-- Extrato de Transações (Banco de Dados player_transactions)
registerCallback('bankingapp:server:getTransactions', function(source)
    local citizenId = getPlayerCitizenId(source)
    if not citizenId then return { ok = true, data = {} } end

    local txs = {}

    -- 1. Tentar ler da tabela player_transactions (Renewed-Banking)
    local ok, result = pcall(function()
        if pr_lib.database and pr_lib.database.query then
            return pr_lib.database.query('SELECT transactions FROM player_transactions WHERE id = ? LIMIT 1', { citizenId })
        elseif exports.oxmysql then
            return exports.oxmysql:query_async('SELECT transactions FROM player_transactions WHERE id = ? LIMIT 1', { citizenId })
        end
    end)

    if ok and type(result) == 'table' and #result > 0 and result[1] and result[1].transactions then
        local raw = result[1].transactions
        if raw and raw ~= '' then
            local entries = json.decode(raw)
            if type(entries) == 'table' then
                local limit = math.min(#entries, 50)
                for i = 1, limit do
                    local entry = entries[i]
                    local rawType = string.lower(tostring(entry.trans_type or ''))
                    local hasOtherParty = entry.issuer and entry.receiver and entry.issuer ~= entry.receiver
                    local txType = 'deposit'
                    local otherParty = nil

                    if rawType == 'withdraw' then
                        if hasOtherParty then
                            txType = 'transfer_out'
                            otherParty = entry.receiver
                        else
                            txType = 'withdrawal'
                        end
                    elseif rawType == 'deposit' then
                        if hasOtherParty then
                            txType = 'transfer_in'
                            otherParty = entry.issuer
                        else
                            txType = 'deposit'
                        end
                    end

                    local ts = entry.time and os.date('!%Y-%m-%dT%H:%M:%SZ', tonumber(entry.time)) or os.date('!%Y-%m-%dT%H:%M:%SZ')

                    txs[#txs + 1] = {
                        id = i,
                        type = txType,
                        amount = math.abs(tonumber(entry.amount) or 0),
                        description = entry.message or entry.title or txType,
                        other_party = otherParty,
                        timestamp = ts
                    }
                end
            end
        end
    end

    -- 2. Se vazio, tentar ler da tabela bank_statements (fallback QBX / QBCore padrão)
    if #txs == 0 then
        local okFallback, rows = pcall(function()
            if pr_lib.database and pr_lib.database.query then
                return pr_lib.database.query('SELECT * FROM bank_statements WHERE citizenid = ? ORDER BY id DESC LIMIT 50', { citizenId })
            end
        end)
        if okFallback and type(rows) == 'table' and #rows > 0 then
            for i = 1, #rows do
                local row = rows[i]
                local sType = tostring(row.type or ''):lower()
                local txType = sType == 'withdraw' and 'withdrawal' or 'deposit'
                txs[#txs + 1] = {
                    id = row.id or i,
                    type = txType,
                    amount = math.abs(tonumber(row.amount) or 0),
                    description = row.reason or row.description or txType,
                    other_party = nil,
                    timestamp = row.date or os.date('!%Y-%m-%dT%H:%M:%SZ')
                }
            end
        end
    end

    return { ok = true, data = txs }
end)

-- Buscar Jogador por Número de Telefone / Chave PIX
registerCallback('bankingapp:server:getPlayerByPhone', function(source, phoneNumber)
    local target = findOnlinePlayerByPhone(phoneNumber)
    if not target then
        return { ok = false, error = 'Nenhuma conta encontrada com esse número de telefone.' }
    end

    local firstName = target.firstname or ''
    local lastName = target.lastname or ''
    local fullName = target.name or ("%s %s"):format(firstName, lastName):gsub("^%s*(.-)%s*$", "%1")
    if fullName == '' then fullName = 'Desconhecido' end

    return { ok = true, data = { name = fullName } }
end)

-- Transferência Entre Contas
registerCallback('bankingapp:server:transfer', function(source, payload)
    if type(payload) ~= 'table' then return { ok = false, error = 'Dados de transferência inválidos.' } end

    local amount = math.floor(tonumber(payload.amount) or 0)
    local phoneNumber = tostring(payload.phoneNumber or '')

    if amount <= 0 then return { ok = false, error = 'O valor deve ser maior que $0.' } end

    local senderCitizenId = getPlayerCitizenId(source)
    if not senderCitizenId then return { ok = false, error = 'Remetente não encontrado.' } end

    local senderBank, senderCash = getPlayerFunds(source)
    if senderBank < amount then
        return { ok = false, error = 'Saldo bancário insuficiente.' }
    end

    local recipientProfile = findOnlinePlayerByPhone(phoneNumber)
    if not recipientProfile then
        return { ok = false, error = 'Destinatário não encontrado.' }
    end

    if recipientProfile.identifier == senderCitizenId or recipientProfile.source == source then
        return { ok = false, error = 'Você não pode transferir dinheiro para si mesmo.' }
    end

    local recipientSrc = recipientProfile.source
    local senderName = getCitizenName(senderCitizenId, 'Cidadão #' .. tostring(senderCitizenId))
    local recipientName = recipientProfile.name or getCitizenName(recipientProfile.identifier, '')
    if recipientName == '' then
        recipientName = ("%s %s"):format(recipientProfile.firstname or '', recipientProfile.lastname or ''):gsub("^%s*(.-)%s*$", "%1")
    end
    if senderName == '' then senderName = 'Cidadão #' .. tostring(source) end
    if recipientName == '' then recipientName = 'Cidadão #' .. tostring(recipientProfile.identifier) end

    -- Débito da conta bancária do remetente
    local removeOk = pr_lib.framework.RemovePlayerAccountBalance(senderCitizenId, 'bank', amount, 'Forge NPWD Transfer Out')

    if removeOk == false then
        return { ok = false, error = 'Falha ao processar débito bancário.' }
    end

    -- Crédito na conta bancária do destinatário
    local addOk = pr_lib.framework.AddPlayerAccountBalance(recipientProfile.identifier, 'bank', amount, 'Forge NPWD Transfer In')
    if addOk == false then
        pr_lib.framework.AddPlayerAccountBalance(senderCitizenId, 'bank', amount, 'Forge NPWD Transfer Rollback')
        return { ok = false, error = 'Falha ao creditar a conta de destino. O débito foi estornado.' }
    end

    -- Registrar histórico no Renewed-Banking se estiver ativo
    if GetResourceState('Renewed-Banking') == 'started' then
        pcall(function()
            exports['Renewed-Banking']:handleTransaction(
                senderCitizenId,
                'Personal Account',
                amount,
                ('Transfer to %s'):format(recipientName),
                senderName,
                recipientName,
                'withdraw'
            )
            exports['Renewed-Banking']:handleTransaction(
                recipientProfile.identifier,
                'Personal Account',
                amount,
                ('Transfer from %s'):format(senderName),
                senderName,
                recipientName,
                'deposit'
            )
        end)
    end

    -- Notificar destinatário no celular Forge NPWD
    if recipientSrc and GetPlayerEndpoint(recipientSrc) then
        TriggerClientEvent('bankingapp:client:incomingTransfer', recipientSrc, {
            amount = amount,
            from = senderName
        })
    end

    local newSenderBank, newSenderCash = getPlayerFunds(source)

    return {
        ok = true,
        data = {
            bank = newSenderBank,
            cash = newSenderCash
        }
    }
end)

-- Depósito (ATM / Banco)
registerCallback('bankingapp:server:deposit', function(source, amount)
    amount = math.floor(tonumber(amount) or 0)
    if amount <= 0 then return { ok = false, error = 'Valor de depósito inválido.' } end

    local bank, cash = getPlayerFunds(source)
    if cash < amount then return { ok = false, error = 'Dinheiro em mãos insuficiente.' } end

    local owner = getPlayerCitizenId(source)
    if not owner then return { ok = false, error = 'Proprietário do aparelho não identificado.' } end
    local removeOk = pr_lib.framework.RemovePlayerAccountBalance(owner, 'cash', amount, 'Forge NPWD Deposit')

    if removeOk == false then return { ok = false, error = 'Falha ao retirar dinheiro em mãos.' } end

    local addOk = pr_lib.framework.AddPlayerAccountBalance(owner, 'bank', amount, 'Forge NPWD Deposit')
    if addOk == false then
        pr_lib.framework.AddPlayerAccountBalance(owner, 'cash', amount, 'Forge NPWD Deposit Rollback')
        return { ok = false, error = 'Falha ao depositar. O dinheiro foi devolvido.' }
    end

    local newBank, newCash = getPlayerFunds(source)
    return { ok = true, data = { bank = newBank, cash = newCash } }
end)

-- Saque (ATM / Banco)
registerCallback('bankingapp:server:withdraw', function(source, amount)
    amount = math.floor(tonumber(amount) or 0)
    if amount <= 0 then return { ok = false, error = 'Valor de saque inválido.' } end

    local bank, cash = getPlayerFunds(source)
    if bank < amount then return { ok = false, error = 'Saldo bancário insuficiente.' } end

    local owner = getPlayerCitizenId(source)
    if not owner then return { ok = false, error = 'Proprietário do aparelho não identificado.' } end
    local removeOk = pr_lib.framework.RemovePlayerAccountBalance(owner, 'bank', amount, 'Forge NPWD Withdraw')

    if removeOk == false then return { ok = false, error = 'Falha ao debitar da conta bancária.' } end

    local addOk = pr_lib.framework.AddPlayerAccountBalance(owner, 'cash', amount, 'Forge NPWD Withdraw')
    if addOk == false then
        pr_lib.framework.AddPlayerAccountBalance(owner, 'bank', amount, 'Forge NPWD Withdraw Rollback')
        return { ok = false, error = 'Falha ao sacar. O valor foi estornado.' }
    end

    local newBank, newCash = getPlayerFunds(source)
    return { ok = true, data = { bank = newBank, cash = newCash } }
end)

-- Buscar informações dos jogadores próximos para a Área PIX
registerCallback('bankingapp:server:getNearbyPlayersInfo', function(source, nearbyList)
    if type(nearbyList) ~= 'table' then nearbyList = {} end

    -- Se a lista do cliente estiver vazia, tentar verificação por coordenadas OneSync no servidor
    if #nearbyList == 0 then
        local senderPed = GetPlayerPed(source)
        if senderPed and senderPed ~= 0 then
            local senderCoords = GetEntityCoords(senderPed)
            if senderCoords and #(senderCoords) > 1.0 then
                local players = GetPlayers()
                for i = 1, #players do
                    local tSrc = tonumber(players[i])
                    if tSrc and tSrc ~= source and GetPlayerEndpoint(tSrc) then
                        local tPed = GetPlayerPed(tSrc)
                        if tPed and tPed ~= 0 then
                            local tCoords = GetEntityCoords(tPed)
                            local dist = #(senderCoords - tCoords)
                            if dist <= 35.0 then
                                nearbyList[#nearbyList + 1] = {
                                    serverId = tSrc,
                                    distance = math.floor(dist * 10) / 10
                                }
                            end
                        end
                    end
                end
            end
        end
    end

    local result = {}
    for i = 1, #nearbyList do
        local item = nearbyList[i]
        local targetSrc = tonumber(item.serverId)
        if targetSrc and targetSrc ~= source and GetPlayerEndpoint(targetSrc) then
            local name = nil
            local phone = nil
            local cid = nil

            -- 1. Consultar dados via Forge NPWD
            do
                local npwdData = getPhonePlayerData({ source = targetSrc })
                if npwdData then
                    phone = npwdData.phoneNumber
                    cid = npwdData.identifier
                    local fName = npwdData.firstName or ''
                    local lName = npwdData.lastName or ''
                    name = ("%s %s"):format(fName, lName):gsub("^%s*(.-)%s*$", "%1")
                end
            end

            -- 2. Fallback via pr_lib.framework / QBCore
            if not name or name == '' or not phone or phone == '' then
                local Player = pr_lib.framework and pr_lib.framework.GetPlayer(targetSrc)
                if Player and Player.PlayerData then
                    cid = cid or Player.PlayerData.citizenid
                    local charinfo = Player.PlayerData.charinfo or {}
                    phone = phone or charinfo.phone or Player.PlayerData.phone_number or ''
                    local fName = charinfo.firstname or ''
                    local lName = charinfo.lastname or ''
                    if not name or name == '' then
                        name = ("%s %s"):format(fName, lName):gsub("^%s*(.-)%s*$", "%1")
                    end
                end
            end

            if cid and cid ~= '' then name = getCitizenName(cid, name) end

            if not name or name == '' then
                name = ('Cidadão #%s'):format(targetSrc)
            end

            result[#result + 1] = {
                serverId = targetSrc,
                phoneNumber = phone or '',
                citizenId = cid or ('ID-%s'):format(targetSrc),
                name = name,
                distance = item.distance or 0
            }
        end
    end

    table.sort(result, function(a, b) return a.distance < b.distance end)
    return { ok = true, data = result }
end)

local pendingPixInvoices = {}

-- Enviar solicitação de Cobrança PIX
registerCallback('bankingapp:server:chargePlayer', function(source, payload)
    if type(payload) ~= 'table' then return { ok = false, error = 'Dados de cobrança inválidos.' } end

    local amount = math.floor(tonumber(payload.amount) or 0)
    local targetPhone = tostring(payload.phoneNumber or '')
    if amount <= 0 then return { ok = false, error = 'O valor da cobrança deve ser maior que $0.' } end

    local senderName = ''
    local senderPhone = ''

    do
        local sData = getPhonePlayerData({ source = source })
        if sData then
            senderPhone = sData.phoneNumber or ''
            local fName = sData.firstName or ''
            local lName = sData.lastName or ''
            senderName = ("%s %s"):format(fName, lName):gsub("^%s*(.-)%s*$", "%1")
        end
    end

    local senderOwner = getPlayerCitizenId(source)
    senderName = getCitizenName(senderOwner, senderName ~= '' and senderName or ('Cidadão #%s'):format(senderOwner or source))

    if senderName == '' then senderName = ('Cidadão #%s'):format(source) end

    local recipientSrc = nil
    local recipientName = 'Destinatário'
    local targetServerId = tonumber(payload.serverId)

    -- 1. Se veio serverId direto (jogador próximo selecionado):
    if targetServerId and targetServerId > 0 and targetServerId ~= source and GetPlayerEndpoint(targetServerId) then
        recipientSrc = targetServerId
        recipientName = getCitizenName(getPlayerCitizenId(recipientSrc), '')
        if recipientName == '' or recipientName == 'Destinatário' then
            recipientName = ('Cidadão #%s'):format(recipientSrc)
        end
    else
        -- 2. Busca por número de telefone / chave
        local recipientProfile = findOnlinePlayerByPhone(targetPhone)
        if recipientProfile then
            recipientSrc = recipientProfile.source
            recipientName = recipientProfile.name or getCitizenName(recipientProfile.identifier, '')
            if recipientName == '' then
                recipientName = ("%s %s"):format(recipientProfile.firstname or '', recipientProfile.lastname or ''):gsub("^%s*(.-)%s*$", "%1")
            end
        end
    end

    if not recipientSrc or not GetPlayerEndpoint(recipientSrc) then
        return { ok = false, error = 'Destinatário não encontrado ou offline.' }
    end

    if recipientSrc == source then
        return { ok = false, error = 'Você não pode cobrar a si mesmo.' }
    end

    local invoiceId = ('PIX-%s-%s'):format(os.time(), math.random(100, 999))
    local invoiceData = {
        id = invoiceId,
        requesterSrc = source,
        requesterName = senderName,
        requesterPhone = senderPhone,
        requesterCitizenId = getPlayerCitizenId(source),
        amount = amount,
        targetSrc = recipientSrc,
        targetName = recipientName
    }

    pendingPixInvoices[invoiceId] = invoiceData

    print(('[forge-npwd-banking] Enviando Cobranca PIX %s ($%s) de %s (%s) para %s (%s)'):format(
        invoiceId, tostring(amount), senderName, tostring(source), recipientName, tostring(recipientSrc)
    ))

    -- Envia a cobrança / QR Code para o cliente do destinatário
    TriggerClientEvent('bankingapp:client:incomingPixInvoice', recipientSrc, invoiceData)

    return {
        ok = true,
        message = ('Cobrança de $%s enviada para %s. Aguardando pagamento...'):format(amount, invoiceData.targetName)
    }
end)

-- Consultar Cobrança Pendente para o jogador atual
registerCallback('bankingapp:server:getPendingInvoice', function(source)
    for _, inv in pairs(pendingPixInvoices) do
        if inv.targetSrc == source then
            return { ok = true, data = inv }
        end
    end
    return { ok = true, data = nil }
end)

-- Pagar Cobrança PIX
registerCallback('bankingapp:server:payPixInvoice', function(source, invoiceId)
    local invoice = pendingPixInvoices[tostring(invoiceId)]
    if not invoice then
        return { ok = false, error = 'Cobrança expirada ou não encontrada.' }
    end

    if invoice.targetSrc ~= source then
        return { ok = false, error = 'Esta cobrança não foi destinada a você.' }
    end

    local payerBank, payerCash = getPlayerFunds(source)
    if payerBank < invoice.amount then
        return { ok = false, error = 'Saldo bancário insuficiente para pagar esta cobrança PIX.' }
    end

    if not GetPlayerEndpoint(invoice.requesterSrc) then
        pendingPixInvoices[tostring(invoiceId)] = nil
        return { ok = false, error = 'O cobrador se desconectou.' }
    end

    -- Obter nomes para extrato
    local payerName = invoice.targetName
    if not payerName or payerName == '' then
        payerName = ('Cidadão #%s'):format(source)
    end

    -- Débito do pagador
    local payerCitizenId = getPlayerCitizenId(source)
    if not payerCitizenId then return { ok = false, error = 'Proprietário do aparelho não identificado.' } end
    local removeOk = pr_lib.framework.RemovePlayerAccountBalance(payerCitizenId, 'bank', invoice.amount, 'PIX Payment Out')

    if removeOk == false then
        return { ok = false, error = 'Falha ao debitar saldo bancário.' }
    end

    -- Crédito no cobrador
    local requesterCitizenId = invoice.requesterCitizenId or getPlayerCitizenId(invoice.requesterSrc)
    if not requesterCitizenId then
        pr_lib.framework.AddPlayerAccountBalance(payerCitizenId, 'bank', invoice.amount, 'PIX Payment Rollback')
        return { ok = false, error = 'Conta do cobrador indisponível. O débito foi estornado.' }
    end
    local addOk = pr_lib.framework.AddPlayerAccountBalance(requesterCitizenId, 'bank', invoice.amount, 'PIX Payment In')
    if addOk == false then
        pr_lib.framework.AddPlayerAccountBalance(payerCitizenId, 'bank', invoice.amount, 'PIX Payment Rollback')
        return { ok = false, error = 'Falha ao creditar o cobrador. O débito foi estornado.' }
    end

    -- Registrar histórico no Renewed-Banking se estiver ativo
    if GetResourceState('Renewed-Banking') == 'started' then
        pcall(function()
            local payerCid = payerCitizenId
            local reqCid = requesterCitizenId
            if payerCid and reqCid then
                exports['Renewed-Banking']:handleTransaction(
                    payerCid, 'Personal Account', invoice.amount,
                    ('PIX para %s'):format(invoice.requesterName),
                    payerName, invoice.requesterName, 'withdraw'
                )
                exports['Renewed-Banking']:handleTransaction(
                    reqCid, 'Personal Account', invoice.amount,
                    ('PIX de %s'):format(payerName),
                    payerName, invoice.requesterName, 'deposit'
                )
            end
        end)
    end

    -- Notificar cobrador (Player A) do recebimento com som e NUI
    TriggerClientEvent('bankingapp:client:pixInvoicePaid', invoice.requesterSrc, {
        amount = invoice.amount,
        payer = payerName
    })

    -- Notificar pagador (Player B)
    TriggerClientEvent('bankingapp:client:incomingTransfer', source, {
        amount = -invoice.amount,
        from = invoice.requesterName
    })

    pendingPixInvoices[tostring(invoiceId)] = nil

    local newBank, newCash = getPlayerFunds(source)
    return {
        ok = true,
        data = { bank = newBank, cash = newCash },
        message = ('PIX de $%s pago com sucesso para %s!'):format(invoice.amount, invoice.requesterName)
    }
end)

-- Recusar / Cancelar Cobrança PIX
registerCallback('bankingapp:server:rejectPixInvoice', function(source, invoiceId)
    local invoice = pendingPixInvoices[tostring(invoiceId)]
    if invoice then
        if GetPlayerEndpoint(invoice.requesterSrc) then
            TriggerClientEvent('bankingapp:client:pixInvoiceRejected', invoice.requesterSrc, {
                payer = invoice.targetName or ('Cidadão #%s'):format(source),
                amount = invoice.amount
            })
        end
        pendingPixInvoices[tostring(invoiceId)] = nil
    end
    return { ok = true }
end)
