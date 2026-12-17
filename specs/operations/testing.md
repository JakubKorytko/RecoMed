# Testing

## Current test setup

Jest with the `jest-expo` preset and React Native Testing Library. Run everything with:

```bash
npm test
```

Tests live beside the source files as `*.test.ts(x)`:

| File | What it covers |
|------|----------------|
| `src/demo/session.test.ts` | Demo entry, sandbox header, registration, error messages |
| `src/demo/DemoButtons.test.tsx` | Demo buttons on the login screen |
| `src/api/helpers/authSession.test.ts` | Stored auth token, with the demo sandbox prefix |
| `src/components/AuthGate/*.test.ts(x)` | Auth redirects and profile completion rules |
| `src/core/InteractionChecker/InteractionResults/index.test.tsx` | Missing data never reads as "no interactions" |
| `src/core/CaseNew/Context/state.test.ts` | New-case form state reducer |
| `src/core/Notifications/route.test.ts` | Notification routing and unread count |
| `src/utils/*.test.ts` | Role gates and feature flags |

`jest-expo` is pinned to 57.0.4 because later releases require a newer React Native than the app uses.

## CI gates (local and future CI)

Before opening a PR, run:

```bash
npm test
npm run lint
npm run ts-check
```

These are the primary quality gates today. `expo lint` uses the flat ESLint config in `eslint.config.js`. `tsc --noEmit` enforces strict TypeScript including API method typing.

Optional: `npm run react-compiler-all` to scan for React Compiler issues.

## Manual test checklist (release smoke)

Against a populated local API (refer to **RecoMedAPI** docs for seeding):

**Auth**

- [ ] Register new user
- [ ] Login / logout
- [ ] Reset password flow (email stub if backend mocks mail)
- [ ] Complete profile redirect when fields missing

**Core tabs**

- [ ] Home feed loads
- [ ] Cases list and case detail
- [ ] Open case recommendations view
- [ ] Community discussions list and detail
- [ ] Messages list and thread
- [ ] Profile and edit profile

**Tools**

- [ ] Drug lookup search
- [ ] Interaction checker with two drugs

**Moderation** (admin/moderator account)

- [ ] Open admin/moderation
- [ ] View open reports

**Realtime**

- [ ] Two users: send message; appears without manual refresh
- [ ] Notification bell updates on new activity

**Uploads**

- [ ] Avatar or case image upload from library

**Responsive**

- [ ] Web or wide window: sidebar nav visible
- [ ] Phone width: bottom nav visible

## Testing against mock vs populated backend

- **Populated backend** (recommended): realistic lists, chat partners, and moderation data (seed per **RecoMedAPI** docs).
- **Empty backend**: valid for register/login and create flows; many tabs show empty states only.
- **Mock callAPI**: not wired globally; use for future unit tests by mocking `@api`.

## WebSocket and upload manual tests

**WebSocket**

1. Log in as user A in one client (web + phone, or two browsers).
2. Log in as user B; start conversation from messages.
3. Send message from A; confirm B's thread updates live.
4. Trigger a notification (e.g. new message while B is on home); confirm drawer/badge refresh.

**Upload**

1. Edit profile avatar or add case image.
2. Confirm image appears after upload and survives navigation away and back.
3. If upload fails, check API media settings and file size limits in `endpoints/uploads/images/values.ts`.
