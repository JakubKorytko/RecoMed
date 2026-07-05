# Staging deployment (RecoMed web)

How the Expo **web** client is configured for a private staging build: environment variables, auth UI, API client behavior, and Docker.

Related: [specs/06-authentication.md](../specs/06-authentication.md), [specs/domains/auth.md](../specs/domains/auth.md), [local-test-credentials.md](local-test-credentials.md).

Code: `src/utils/featureFlags.ts`, `src/utils/deployment.ts`, `src/components/AuthGate/`, `src/api/callAPI/`, `Dockerfile.web`, `docker-compose.web.yml`.

The API must expose matching feature flags (`REGISTRATION_ENABLED`, `PASSWORD_RESET_ENABLED`, authenticated reads). Configure the API separately in its own repository.

---

## Build-time environment

Expo embeds **`EXPO_PUBLIC_*`** at **build** time. After changing them, rebuild the web bundle or Docker image (Metro cache clear alone is not enough for a production static export).

Use **`EXPO_PUBLIC_ENV=staging`** (not plain `ENV`) so `isDeployedEnvironment()` works in static export / Docker web - plain `ENV` in `.env` is not inlined into the browser bundle, so dev API logging stays on.

Templates:

| File | Use |
|------|-----|
| `.env.example` | Local dev; optional staging flags commented |
| `.env.staging.example` | Starting point for `docker compose -f docker-compose.web.yml` |

Example staging values:

```env
EXPO_PUBLIC_API_BASE_URL=https://staging.example.com/api
EXPO_PUBLIC_ENV=staging
EXPO_PUBLIC_REGISTRATION_ENABLED=false
EXPO_PUBLIC_PASSWORD_RESET_ENABLED=false
```

| Variable | Local dev (unset) | Staging |
|----------|-------------------|---------|
| `EXPO_PUBLIC_ENV` | `development` | `staging` |
| `EXPO_PUBLIC_REGISTRATION_ENABLED` | `true` | `false` |
| `EXPO_PUBLIC_PASSWORD_RESET_ENABLED` | `true` | `false` |

Parsed in `src/utils/featureFlags.ts` (`parseBooleanFlag`, default `true` when unset).

### `ENV` and logging

`src/utils/deployment.ts` defines `isDeployedEnvironment()` when `EXPO_PUBLIC_ENV` (via `values.env`) is `staging` or `production`.

When true, `callAPI`, `bindRoutes`, and `callAPI/dedupe` do not log request parameters, bodies, or full error payloads. Dev-only UI (DevSettings banner, Ctrl+D shortcut on the logo) stays off.

---

## Feature flags (auth UI)

| Flag | Effect when `false` |
|------|---------------------|
| `EXPO_PUBLIC_REGISTRATION_ENABLED` | No Create account on login; `/auth/register` redirects to login |
| `EXPO_PUBLIC_PASSWORD_RESET_ENABLED` | No Forgot password on login; `/auth/reset-password` redirects to login |

When both are false, `LoginForm` shows invite-only copy (`login.signInInviteOnly`).

`app/_layout.tsx` and `Header` only treat register/reset paths as auth screens when the corresponding flag is enabled.

In-app **change password** (`settings/account-security`) remains available; only the login-screen forgot-password link is hidden.

---

## `AuthGate` and routes

`src/components/AuthGate/index.tsx` (mounted from `app/_layout.tsx`).

**Public routes:**

| Path | Access |
|------|--------|
| `/auth/login` | Always |
| `/auth/register` | Only if registration flag is enabled |
| `/auth/reset-password` | Only if password-reset flag is enabled |

Without a stored token, any other path redirects to `/auth/login`.

With a token but incomplete profile, user is sent to `/auth/complete-profile` before main tabs (`profileCompletionGuard.ts`).

**401 handling:** On routes with `AuthMiddleware`, `callAPI` clears the token and calls `notifyUnauthorized()` (handler in `AuthGate` redirects to login). Public routes (`publicApi`, no middleware) keep the session on 401 (e.g. wrong login password).

**Current user:** `DataBankProvider` passes `skip: true` to `user$getCurrentUser` until `Storage.keys.authToken` exists.

---

## API client

### Token required before fetch

Routes built with `Auth({ ... })` in `src/api/APIWrappers` set `AuthMiddleware`. `callAPI` checks for a stored token before `fetch`; missing token returns `Authentication required` without hitting the network.

### `publicApi` vs `authApi`

`src/api/endpoints/user/index.ts` exports login, register, and reset on `publicApi` (no prior token). Logout and profile methods use `authApi`.

Read modules use `authApi` only (token sent on every request):

| Module | Coverage |
|--------|----------|
| `src/api/endpoints/cases` | list, retrieve, urgent, queues, etc. |
| `src/api/endpoints/discussions` | list, retrieve |
| `src/api/endpoints/user` | `getUserById`, physicians, search (not login/register) |
| `src/api/endpoints/feed` | `getFeed` |
| `src/api/endpoints/stats` | user and community stats |
| `src/api/endpoints/drugs` | all drug routes |

Password reset calls stay on `publicApi` so they work without a stored app token when reset is enabled.

---

## WebSockets

`src/core/WebSocket/auth.ts`:

1. Read token from `AuthSession`
2. `POST /api/users/ws-ticket/` with `Authorization: Token ...`
3. Connect with `?ticket=` (one-time ticket, not the long-lived token in the URL)

The API requires a complete profile for `ws-ticket`. Seeded mock users have complete profiles ([local-test-credentials.md](local-test-credentials.md)).

---

## Docker (static web)

| File | Role |
|------|------|
| `Dockerfile.web` | `npx expo export --platform web`, then `serve` on port 8080 |
| `docker-compose.web.yml` | Build args from `.env`; publish `127.0.0.1:${WEB_PORT:-8080}:8080` |
| `.env.staging.example` | Example build-time variables |

```bash
cp .env.staging.example .env
# Edit EXPO_PUBLIC_API_BASE_URL for your staging host
docker compose -f docker-compose.web.yml up -d --build
```

The container serves static files only. TLS and path routing to `/api/` are configured outside this repo (e.g. reverse proxy on the host).

Rebuild after any `EXPO_PUBLIC_*` or `ENV` change.

### Limited resources (local stress profile)

Cap the static web container (~96 MB RAM):

```bash
docker compose -f docker-compose.web.yml -f docker-compose.limited.yml up -d --build
```

### Local pairing with a staging API (Docker)

Pick **one custom hostname** and use it consistently for the API, CORS, and the browser. When the API runs with `DEBUG=false`, it typically **rejects** `localhost` and `127.0.0.1` in `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS`, so `http://127.0.0.1:8080` in the browser will not work even if `curl` to the API succeeds.

Map your host to the machine in the OS hosts file (example host name only: `recomed.local`):

```text
127.0.0.1 your-staging-host.test
```

Use **HTTP** on port 8000 for the API unless you terminate TLS in front of it.

| Layer | Set to (same host everywhere) |
|-------|-------------------------------|
| OS `hosts` | `127.0.0.1 <your-host>` |
| API server `.env` | `ALLOWED_HOSTS=<your-host>` |
| | `CORS_ALLOWED_ORIGINS=http://<your-host>:8080` (add `:8081` if `WEB_PORT` differs) |
| | `CSRF_TRUSTED_ORIGINS` matching the web origin(s) |
| | `SECURE_SSL_REDIRECT=false` for local Docker without TLS |
| This repo `.env` (build args) | `EXPO_PUBLIC_API_BASE_URL=http://<your-host>:8000/api` (not `https://` unless TLS is set up) |
| Browser | `http://<your-host>:8080` (or your `WEB_PORT`) |

Configure matching feature flags and staging settings on the API server per that project's deployment docs.

After any `.env` change: `docker compose -f docker-compose.web.yml up -d --build`.

Login password is the API server's `MOCK_USER_PASSWORD` from populate (not necessarily `password123`).

---

## Local export (without Docker)

```bash
# Set staging vars in .env first
npx expo export --platform web
```

Output under `dist/`. Serve with any static file server; same rebuild rule applies when env vars change.

---

## Related

- [connecting-to-backend.md](connecting-to-backend.md) - API base URL for local dev
- [web-target.md](web-target.md) - browser target and layout
