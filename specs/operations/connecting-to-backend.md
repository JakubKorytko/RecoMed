# Connecting to Backend

The client expects a running **RecoMedAPI** instance (Django REST + optional WebSockets). Refer to **RecoMedAPI** docs to install and start it.

## Default API base URL

Resolved in `src/utils/resolveApiUrl.ts` when no env vars are set:

| Platform | Default |
|----------|---------|
| Web, iOS simulator | `http://127.0.0.1:8000/api` |
| Android emulator | `http://10.0.2.2:8000/api` |

`10.0.2.2` is the Android emulator's alias for the host machine's localhost.

## Environment variables

Copy `.env.example` to `.env` in the RecoMed project root. Only `EXPO_PUBLIC_*` variables are embedded in the client bundle.

**Priority chain:**

1. `EXPO_PUBLIC_API_BASE_URL` (all platforms)
2. `EXPO_PUBLIC_API_BASE_URL_ANDROID` or `EXPO_PUBLIC_API_BASE_URL_IOS`
3. Platform emulator defaults above

**Physical device or Expo Go on LAN** -- set your PC's LAN IP, not `localhost`:

```bash
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:8000/api
```

Restart Expo after changing `.env` (Metro reads env at bundle time).

## CORS and token auth

- REST auth uses `Authorization: Token <key>` (DRF token). Login and register responses include `token`; the app stores it in secure storage.
- `fetch` uses `credentials: 'include'` but tokens are header-based.
- **Web only:** the API `CORS_ALLOWED_ORIGINS` must include the Expo web origin (typically `http://localhost:8081`). Symptom: browser console CORS errors on preflight.
- **Native:** no CORS; failures are usually wrong host/IP or firewall.

## WebSockets

Requires backend `ENABLE_REALTIME=true` and Redis. Client ticket flow: [api/websockets.md](../api/websockets.md).

## Verifying connectivity

1. Open `http://localhost:8000/api/docs/` (Swagger) in a browser.
2. Start the client (`npx expo start`).
3. Register or log in via `auth/login` or `auth/register`.
4. Confirm home feed or cases load without "Network request failed".

If login fails:

- Check `EXPO_PUBLIC_API_BASE_URL` matches where the API listens (`0.0.0.0:8000` vs `127.0.0.1`).
- On a phone, confirm same Wi-Fi as the dev machine.
- On Android emulator without custom env, `10.0.2.2` should work out of the box.

## Test data

Refer to **RecoMedAPI** docs to seed mock users.

Log in with **[docs/local-test-credentials.md](../../docs/local-test-credentials.md)** (`password123`, usernames like `sarah.chen`, `admin.reco`).

## Common issues

| Symptom | Likely fix |
|---------|------------|
| Network request failed | Wrong base URL; use LAN IP on device |
| 401 on all routes | Re-login; expired or cleared token |
| WebSocket disconnect | API down, realtime disabled, or Redis not running |
| CORS (web) | Add dev origin to backend CORS settings |

Extended runbook: [docs/connecting-to-backend.md](../../docs/connecting-to-backend.md).
