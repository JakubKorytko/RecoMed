# Connecting to the backend

The client talks to **RecoMedAPI** over HTTPS/HTTP (REST) and WSS/WS (chat, notifications). Start the API before testing auth, cases, or chat.

The **RecoMedAPI** repository is private. Without access to it, use the public demo API: see [Build your own app](../README.md#build-your-own-app).

Default API base when no env is set (`src/utils/resolveApiUrl.ts`):

| Platform           | Default base URL            |
| ------------------ | --------------------------- |
| Web, iOS simulator | `http://127.0.0.1:8000/api` |
| Android emulator   | `http://10.0.2.2:8000/api`  |

## Configure `.env`

Copy `.env.example` to `.env` in the project root.

**Physical device or Expo Go on LAN** - use your machine's IP, not `localhost`:

```bash
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:8000/api
```

**Optional per-platform overrides** (when shared URL is unset):

```bash
EXPO_PUBLIC_API_BASE_URL_ANDROID=http://10.0.2.2:8000/api
EXPO_PUBLIC_API_BASE_URL_IOS=http://127.0.0.1:8000/api
```

Restart Expo after changing `.env` (Metro reads env at bundle time).

## Verify connectivity

1. Open `http://localhost:8000/api/docs/` in a browser (API must be running).
2. In the app, log in or register (`auth/login`, `auth/register`).
3. If login fails with a network error, check URL, firewall, and that phone and PC share the same Wi-Fi.

## Auth

- Login/register responses include a **token**; the app stores it via `AuthSession` (secure storage).
- API requests send `Authorization: Token <key>`.
- WebSockets obtain a one-time **ticket** from `POST /api/users/ws-ticket/` (see [specs/api/websockets.md](../specs/api/websockets.md)).

## Common issues

| Symptom                 | Fix                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| Network request failed  | Wrong `EXPO_PUBLIC_API_BASE_URL`; use LAN IP on device                                         |
| 401 on all requests     | Log in again; token cleared or expired                                                         |
| WebSocket won't connect | API up, `ENABLE_REALTIME=true` on backend, Redis running                                       |
| CORS errors (web only)  | Backend `CORS_ALLOWED_ORIGINS` must include your web dev origin (e.g. `http://localhost:8081`) |

## Populate test data

Refer to **RecoMedAPI** docs to load mock users into your database.

Then log in with mock users - see **[local-test-credentials.md](local-test-credentials.md)** (password `password123`, usernames like `sarah.chen`, `admin.reco`).
