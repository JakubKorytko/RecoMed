# Demo Mode

Enabled by `EXPO_PUBLIC_DEMO=true` (`isDemo()` in `src/utils/featureFlags.ts`). The demo build talks to a RecoMedAPI started with `DEMO_MODE`.

Core: `src/demo/` (`DemoButtons.tsx`, `session.ts`), `src/api/helpers/authSession.ts`, `src/api/helpers/bindRoutes.ts`

## Visitor flow

1. The login screen shows two role buttons (doctor, admin), after a notice the visitor confirms. The roles are `DemoRole = 'doctor' | 'admin'` (`DemoButtons.tsx`).
2. `POST /api/demo/enter/` with the chosen role creates a private sandbox and returns `{ sandbox, token }` where `token` is `<sandbox>.<key>`.
3. `session.ts` stores the sandbox id (`Storage.keys.demoSandbox`) and the token (`Storage.keys.authToken`).
4. Every request carries `X-Demo-Sandbox: <sandbox id>` (`bindRoutes.ts`). Tokens saved after a normal login are prefixed with the stored sandbox id (`withSandbox` in `authSession.ts`).
5. Profile has "Open a second window as a doctor / an admin" (`demo` content). The new window opens in the same sandbox, which lets one person approve a verification request while testing as a doctor.

## Sandbox lifetime

Each sandbox is a database cloned from a seeded template.

- Deleted after **2 hours without use** (`DEMO_SANDBOX_TTL_SECONDS`, refreshed by every request and socket connect)
- Deleted at the latest **6 hours after creation** (`DEMO_SANDBOX_MAX_LIFETIME_SECONDS`), even when it is in use
- An expired sandbox answers `401`; the client returns to the entry screen
- Limits: 5 new sandboxes per IP per hour, 200 sandboxes at once (`503` with code `demo_full`), 20 MB of uploads per sandbox

## Demo-specific behavior

- Registration and password recovery go through `/api/demo/register/` and `/api/demo/recovery/...` (`session.ts`); recovery uses a secret, there is no email.
- Deleting a demo account requires the recovery secret.
- Chat attachments are scanned only by file signature; virus scanning is disabled.
- Seeded accounts appear online.
- Privacy policy and terms show a demo notice (`guard(..., isDemo())` in `src/content`).

## Limits of this document

Server internals (sandbox creation, Redis scoping, media serving) are in RecoMedAPI docs.
