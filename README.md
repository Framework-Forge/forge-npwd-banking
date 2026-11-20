# Forge NPWD Banking

A banking app for [Forge NPWD](https://github.com/project-error/new-phone-who-dis) built for QBox & QBcore servers. Designed with a BHRP (BeehiveRP) dark-orange theme and an alternative dark navy theme — both switchable in-app.

## Features

- **Bank & cash balance** — live balance card with gradient display
- **Transaction history** — reads from Renewed-Banking's `player_transactions` table (deposits, withdrawals, transfers in/out)
- **Phone-number transfers** — send money to any online player by their phone number
- **Account freeze indicator** — banner shown when the account is frozen
- **ATM locator** — sorted list of nearby ATM coordinates (configurable)
- **Theme switcher** — BHRP orange or dark navy, persisted via localStorage
- **Hide balance toggle** — privacy mode, also persisted

## Dependencies

| Resource | Notes |
|---|---|
| [qb-core](https://github.com/qbcore-framework/qb-core) | Core framework (Also works with QBox) |
| forge-npwd | Phone UI host (Forge fork; upstream credits preserved) |
| [oxmysql](https://github.com/overextended/oxmysql) | Database queries |
| [Renewed-Banking](https://github.com/Renewed-Scripts/Renewed-Banking) | Transaction log source |

## Installation

1. Clone or download this repository into your `resources` folder:
   ```
   resources/[voice]/forge-npwd-banking/
   ```

2. Add to your `server.cfg` **after** all dependencies:
   ```
   ensure forge-npwd-banking
   ```

3. Add the resource to the `apps` array in `forge-npwd/config.json`:
   ```json
   "apps": ["forge-npwd-banking"]
   ```
   Or add the remote entry URL to Forge NPWD's app list — see the Forge NPWD documentation for module federation app registration.

4. Apply during a planned restart, starting the phone before its applications.

> No SQL migration required — the app reads from Renewed-Banking's existing `player_transactions` table.

## Configuration

### Theme default

Edit `src/appConfig.ts` and change `BANKING_THEME` before building:

```ts
// 'bhrp' = dark orange  |  'default' = dark navy
export const BANKING_THEME: BankingThemeName = 'bhrp';
```

Players can also switch theme in-app via Settings.

### ATM locations

Edit the ATM settings in the active `client/main.lua` to match your map. The manifest loads the Lua client/server through PR Bridge; the original TypeScript scripts are retained only as upstream reference.

## Building from source

Requires [Node.js](https://nodejs.org) ≥ 18 and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm build
```

This outputs:
- `dist/client.js` — client-side FiveM script
- `dist/server.js` — server-side FiveM script
- `web/dist/` — NUI React bundle

The active manifest uses `client/main.lua`, `server/main.lua` and `web/dist/`. Legacy TypeScript builds in `dist/` are not loaded.

## Project structure

```
forge-npwd-banking/
├── client/         # FiveM client script (NUI callbacks, ATM coords)
├── server/         # FiveM server script (QBCore callbacks, transfers)
├── src/            # React NUI app
│   ├── components/ # UI components
│   ├── hooks/      # useBanking hook
│   ├── atoms/      # Recoil state
│   ├── themes/     # CSS variable tokens
│   └── utils/      # fetchNui, currency formatting
├── dist/           # Built client & server scripts
├── web/dist/       # Built NUI bundle
└── fxmanifest.lua
```

## License

MIT
