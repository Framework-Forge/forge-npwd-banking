fx_version "cerulean"
game "gta5"
lua54 "yes"

name 'forge-npwd-banking'
author 'ForgeBox - PierreMoraes'
description 'Renewed Banking App for Forge NPWD'
version '1.0.2'

shared_scripts {
	'@pr_bridge/init.lua',
	'@forge-npwd/compat/app.lua',
}

-- Legacy dependency names; export routing remains inside forge-npwd.
provide 'npwd-forge-banking'
provide 'npwd_bankingapp'

client_scripts {
	'client/main.lua',
}

server_scripts {
	'server/main.lua',
}

ui_page "web/dist/index.html"

files {
	"web/dist/index.html",
	"web/dist/**/*",
}

dependencies {
	'pr_bridge',
	'forge-npwd',
	'oxmysql'
}

server_script 'server/version.lua'
