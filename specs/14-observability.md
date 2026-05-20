# Observability

## Dev-only tooling

| Feature | How |
|---------|-----|
| Dev settings modal | Ctrl+D when authenticated; toggles forced offline / forced loading |
| Dev banner | Visible when `ENV` is development and a dev flag is active |
| Profile entry | Dev card opens same modal |

Forced offline makes `callAPI` return `offline` without disabling the network stack - useful for empty-state QA.

## Logging (development)

- REST: each `callAPI` logs method name and params (not tokens).
- WebSockets: parse/connect errors on chat and notification listeners.
- Optional session-cache debug via `setSessionCacheDebug(true)`.

Do not log tokens, tickets, or clinical content in production.

## User-visible errors

- **ModalContext** - primary alert/dialog pattern.
- **ApiStatusView** - loading / error / empty on lists and details.
- **Refined APIStatus** - blocked, deleted case/discussion, banned account (see [api/api-client.md](api/api-client.md)).

## Strict mode and lint

- React **StrictMode** in root layout.
- **ESLint** + TypeScript strict + React Compiler plugin; run `npm run lint` and `npm run ts-check`.

## Debugging connectivity

| Issue | Check |
|-------|--------|
| Wrong API host | `.env` `EXPO_PUBLIC_API_BASE_URL`, [docs/connecting-to-backend.md](../../docs/connecting-to-backend.md) |
| Stale list after mutation | Session cache; try logout or dev cache debug |
| Socket silent | Backend realtime + Redis; [09-realtime.md](09-realtime.md) |
| Web target | Browser network tab for REST |

## Future hooks

Crash reporting and analytics are not integrated. If added, prefer root error boundary and `callAPI` fatal aggregation without PHI in payloads.
