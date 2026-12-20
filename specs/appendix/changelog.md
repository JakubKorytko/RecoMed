# Changelog

Client release notes for RecoMed (Expo app). Backend API changes are tracked in RecoMedAPI; cross-repo breaking changes should be noted in both places.

## Format

Each release entry should include:

- **Version** -- matches `app.json` `expo.version` and/or `package.json` version when bumped for store builds.
- **Date** -- ISO date (YYYY-MM-DD).
- **Summary** -- one paragraph of user-visible impact.
- **Sections** (use only what applies):
  - **Added** -- new screens, flows, env vars, beta flags.
  - **Changed** -- UI/UX, navigation, performance.
  - **Fixed** -- bugs.
  - **Breaking** -- requires backend version, env change, or data migration.
  - **API contract** -- client assumptions about RecoMedAPI that changed (endpoint rename, auth, WebSocket payload).

## What belongs here vs backend

| Topic | Document here | Document in RecoMedAPI |
|-------|---------------|------------------------|
| New tab or screen | Yes | No |
| New `EXPO_PUBLIC_*` var | Yes | No |
| REST path or field rename | API contract note | Yes (primary) |
| WebSocket event shape | API contract note | Yes (primary) |
| Django-only deployment | No | Yes |

## Unreleased

Work in progress (not yet tagged):

- **Added** - physician verification with a moderator queue ([domains/verification.md](../domains/verification.md)); saved posts ([domains/saved-posts.md](../domains/saved-posts.md)); privacy settings and active sessions ([domains/privacy-and-sessions.md](../domains/privacy-and-sessions.md)); images and PDFs in chat messages ([domains/messages.md](../domains/messages.md)); drug categories from openFDA and DailyMed ([domains/drugs.md](../domains/drugs.md)); Video Tutorials screen ([domains/video-tutorials.md](../domains/video-tutorials.md)); demo mode documentation ([domains/demo-mode.md](../domains/demo-mode.md)); `@assets/*` path alias.
- **Changed** - beta feature flags (`EXPO_PUBLIC_BETA_*`) removed, the features they gated are always on; privacy policy, terms, FAQ and About rewritten to match what the app does; demo sandboxes expire after 2 hours without use or 6 hours after creation.
- **Removed** - voice and video call buttons, the Blog card, the static "verified" badge on edit profile.
- **API contract** - verification review sends `submittedAt`; chat attachments use multipart `files`; `ack` frames on the chat socket can carry `status: rejected` with a `code`.

- Responsive layout improvements (wide sidebar nav, compact bottom bar).
- API directory restructure (`user$method` typing, session cache, deduped `callAPI`).
- Messages sync fixes and import-rule hardening.

## 1.0.0 (2026-05-19)

Initial documented client aligned with RecoMedAPI local stack.

**Added**

- Expo Router app with tabs: home, cases, community, messages, profile.
- Auth: login, register, reset password, profile completion gate.
- Cases, discussions, physicians, direct messages, drug tools.
- REST client (`useAPI` / `callAPI`) with DRF token auth.
- WebSocket chat and notification listeners with ticket auth.
- Compact / wide responsive layouts (breakpoint 1024px).
- Beta feature flags via `EXPO_PUBLIC_BETA_*` env vars.

**API contract**

- Expects RecoMedAPI at `/api` with DRF token authentication.
- WebSocket ticket: `POST /api/users/ws-ticket/`.
- Chat path: `/ws/<conversationId>/messages/`.
- Notifications path: `/ws/notifications/`.

**Configuration**

- `EXPO_PUBLIC_API_BASE_URL` for physical devices and shared overrides.
- Optional per-platform `EXPO_PUBLIC_API_BASE_URL_ANDROID` / `_IOS`.
