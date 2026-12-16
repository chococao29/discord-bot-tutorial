# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Music system: Lavalink connection setup via `moonlink.js`, node event logging, track start/queue end handlers, and the `/play`, `/pause`, and `/continue` commands.
- Temporary voice channels: added `voiceStateUpdate` handling in `temporal-voice.js` to create a temporary voice channel and delete it when empty.
- `VOICE_CHANNEL_ID` and `voiceChannelId` configuration placeholders for the temporary voice channel trigger.
- Blacklist system: `/blacklist add`, `/blacklist remove`, and `/blacklist list` subcommands, with automatic expiration handling in `interactionCreate`.
- Guild join/leave logging (`guildCreate`, `guildDelete`) and an owner-only `/exit` command to make the bot leave a server by ID.
- `.github` community health files (issue templates, funding, security policy, support) and CI workflows (`lint.yml`, `validate.yml`).
- `README.md` with setup instructions, feature list, and badges.
- `.env.example`, `.gitattributes`, `.editorconfig`, and `.nvmrc` for consistent local setup across contributors.
- `/info user` command (`user-info.js`): shows a user's name, nickname, account type, ID, account creation date, server join date, and roles (up to 15 mentions, with a count of the hidden ones).

### Changed

- Added English inline comments to `temporal-voice.js` explaining temporary voice channel creation and cleanup.
- Updated dependencies in `package.json`: `discord.js`, `dotenv`, `eslint`, and `globals`.
- Raised the minimum Node.js version from 22 to 24 in `package.json` and `README.md`.
- Renamed the `estados` array to `states` in `ready.js` for full English consistency across the codebase.
- Renamed `/leave` command to `/exit`.
- Switched the Lavalink node in `moonlinkSetup.js` to `lavalink.naig.me`.
- `moonlinkSetup.js` now logs the session ID on connect and listens to `nodeDisconnect` and `nodeClose` to make node drops visible.
- Bumped `canvas` to `^3.2.5` and updated `eslint` to `^10.17.0` and `globals` to `^17.15.0`.
- `OWNER_ID` and `LOGS_CHANNEL_ID` in `blacklist.js` and `exit.js` now read from environment variables instead of hardcoded placeholder strings.

### Fixed

- `Node connected` was logged repeatedly in a loop because the previous public Lavalink node (`lavalinkv4.serenetia.com`) closed the connection right after opening it (`proxy-close:lavalink-error`).
- `/info user` roles field showed no role mentions: operator precedence in the ternary made the role list resolve to an empty string.
- `/blacklist` and `/exit` were unusable by anyone, including the bot owner, because the owner check compared against a literal placeholder string (`"USER_OWNER_ID"` / `"USER_ID"`) that was never replaced.

### Chore

- Added ESLint flat config (`eslint.config.js`) and fixed all lint warnings across the codebase.
- Updated `.gitignore` to ignore `database/` and `*.zip`.
- Removed `database/autorole.json`, `database/blacklist.json`, and `database/logs.json` from version control; `dbManager.js` recreates them when needed.
- Updated `allowScripts` in `package.json` to `canvas@3.2.5`.
- Updated `.github/SECURITY.md` contact email to `choco@worddevs.dev`.
- Scoped `.github/FUNDING.yml` to the personal account only.

## [0.1.0] - 2026-08-06

### Added

- Core bot setup: `index.js`, event handler, slash command handler.
- `clientReady` event with rotating bot presences/status.
- `interactionCreate` event with error handling.
- `/ping` command.
- Autorole system: `/autorole add`, `/autorole delete`, `/autorole show`, and automatic role assignment on member join.
- Guild logging system: channel create/update/delete, message delete/bulk delete/update, role create/update/delete.
- Local JSON-based database manager (`dbManager.js`).
