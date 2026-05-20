# Configuration

## EXPO_PUBLIC_* variables

Declared in `src/types/root/env.d.ts` and read at build time.

| Variable | Purpose |
|----------|---------|
| `EXPO_PUBLIC_API_BASE_URL` | API base for all platforms (recommended for physical devices) |
| `EXPO_PUBLIC_API_BASE_URL_ANDROID` | Override when shared unset (emulator/device) |
| `EXPO_PUBLIC_API_BASE_URL_IOS` | Override when shared unset |
| `EXPO_PUBLIC_BETA_EXPANDED_CHATS` | Chat attachments / expanded actions |
| `EXPO_PUBLIC_BETA_EXTENDED_PROFILE` | Profile, verification, privacy page, push UI, reputation |
| `EXPO_PUBLIC_BETA_MARKETING` | Marketing resources surfaces |
| `EXPO_PUBLIC_BETA_DRUG_CATEGORIES` | Drug categories + active physicians chip |
| `EXPO_PUBLIC_BETA_BOLD_STATEMENTS` | Bold statement UI rollout |

Beta flags parse as boolean in `src/utils/featureFlags.ts` (`true`/`1`/`yes`/`on` vs `false`/`0`/`no`/`off`).

Non-public:

| Variable | Purpose |
|----------|---------|
| `ENV` | `development` (default) or `production` - `values.env`, dev banner |

## resolveApiUrl priority

Implemented in `src/utils/resolveApiUrl.ts`, exposed as `values.apiUrl`:

1. `EXPO_PUBLIC_API_BASE_URL` (trimmed), all platforms
2. `EXPO_PUBLIC_API_BASE_URL_ANDROID` or `_IOS` via `Platform.select`
3. Dev fallbacks:
   - Android: `http://10.0.2.2:8000/api`
   - iOS / web / default: `http://127.0.0.1:8000/api`

## app.json (Expo config)

Key fields: `name`, `slug`, `version`, `scheme: recomed`, `newArchEnabled`, `experiments.typedRoutes`, `experiments.reactCompiler`, `web.output: static`, Android `package` and cleartext traffic, splash plugin block.

See [04-build-and-release.md](04-build-and-release.md) for identifiers and assets.

## .env workflow

```bash
cp .env.example .env
# Edit EXPO_PUBLIC_API_BASE_URL for LAN device testing
```

`.env.example` lists all supported client env vars (API URLs, `ENV`, beta flags). Restart Metro after changes (`npx expo start -c` if cached).

**Never commit** `.env` with machine-specific IPs if policy forbids; use local copies only.

## values.ts centralized constants

`src/values.ts` aggregates:

| Key | Content |
|-----|---------|
| `appName`, `version`, `copyrightYear` | Branding |
| `languages` | en / pl labels |
| `email`, `address`, `links`, `emergency` | Static content placeholders |
| `apiUrl` | From `resolveApiUrl()` |
| `beta` | Raw env strings for flags |
| `env` | `process.env.ENV \|\| 'development'` |
| `managerRoles` | Set: physician, specialist, resident, admin |
| `roles` | All roles including moderator, support_staff |
| `themes` | light, dark, system |
| `banDuration`, `reviewStates` | Moderation / case review UI enums |

## Dev-only settings

| Feature | Trigger | Location |
|---------|---------|----------|
| **Dev settings modal** | Ctrl+D | `#app/Development/DevSettings` |
| **Dev settings banner** | `values.env === 'development'` | `DevSettingsBanner` in `_layout.tsx` |
| **Forced offline** | Dev modal toggle | `devSettings.store.forcedOffline` in `callAPI` |

Dev modal can override API behavior for testing; not shipped in production builds when `ENV=production`.

## What must never go in client env

- Django `SECRET_KEY`, database passwords, AWS keys
- Private API keys for third-party services not designed for public clients
- WebSocket secrets (tickets are fetched authenticated per session)
- Admin impersonation tokens

Only **`EXPO_PUBLIC_*`** is embedded in the client bundle and is visible to users.

## Further reading

Runbook: [docs/connecting-to-backend.md](../docs/connecting-to-backend.md)  
Spec mirror: [operations/connecting-to-backend.md](operations/connecting-to-backend.md)
