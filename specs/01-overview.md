# Overview

## Product vision (client)

RecoMed gives licensed clinicians a single app to share de-identified cases, discuss topics, message peers, look up drugs, run interaction checks, and collaborate on structured treatment recommendations. The client is optimized for quick capture on mobile and comfortable review on tablet and web, with the same account and data on all platforms.

## User personas

| Persona | Typical role | In-app activities |
|---------|--------------|-------------------|
| **Attending / specialist** | `physician`, `specialist` | Post cases, comment, approve recommendations, message colleagues |
| **Trainee** | `resident` | Contribute to cases, join discussions, limited management per case assignment |
| **Platform admin** | `admin` | Full moderation panel, role changes, recommendation oversight, case export (web) |
| **Moderator** | `moderator` | Open reports, bans, content removal; no role management |
| **Support** | `support_staff` | Moderation panel access; operational tasks per backend policy |
| **Peer physician (read/social)** | Any verified user | Follow physicians, community feed, profile, blocked-users list |

Registration collects credentials; **profile completion** (`/auth/complete-profile`) is required before the main tab experience.

## Main feature areas

| Area | Routes / entry | Backend domains |
|------|----------------|-----------------|
| **Home feed** | `/(tabs)/index` | `feed`, notifications |
| **Cases** | `/(tabs)/cases`, `case/[id]`, `case/new`, `case/recommendations/[id]` | `cases` |
| **Discussions** | `/(tabs)/community`, `discussion/[id]`, `discussion/new` | `discussions` |
| **Messages** | `/(tabs)/messages`, `messages/[id]` | `messages` + WebSocket |
| **Physicians** | `physicians/all`, `physicians/[id]` | `user` |
| **Drugs** | `tools/drug-lookup`, `tools/interaction-checker` | `drugs` |
| **Recommendations** | Case detail and recommendation screens | `cases` (drafts, review events) |
| **Moderation** | `admin/moderation` | `reports`, `user` (ban/role) |
| **Profile & settings** | `/(tabs)/profile`, `settings/*` | `user`, uploads |
| **Social** | Physician profile, `settings/blocked-users` | follow, block ([social.md](domains/social.md)) |
| **Notifications** | Drawer + `settings/notifications` | `notifications` + WebSocket |

## Platforms and responsive layout

- **iOS / Android**: Portrait-first; bottom tab navigation via `PersistentNavBar` on narrow layouts.
- **Web / wide tablet**: At width >= 1024px (`useResponsiveLayout`), **Wide** layout shows `PersistentNavBar` on the left and main content on the right.
- Feature UIs are split into `Compact.tsx` and `Wide.tsx` under `src/core/<Feature>/` where layout differs materially.

## Relationship to RecoMedAPI

- **REST**: All CRUD goes through `src/api` against `values.apiUrl` (default local `http://127.0.0.1:8000/api`).
- **Auth**: Django REST Framework **Token** authentication (`Authorization: Token <token>`).
- **Realtime**: WebSocket URLs derived from the API host; short-lived **tickets** from `POST /users/ws-ticket/`.
- Business rules (who may ban, approve recommendations, etc.) are enforced on the server; the client mirrors them for UX only.

Refer to **RecoMedAPI** docs. Each client domain spec aligns with a backend domain where applicable.

## Out of scope (client)

- Native EHR / EMR integrations (Epic, Cerner, etc.)
- Offline-first sync or guaranteed offline case editing
- Clinical decision support regulated as a medical device (app is collaboration tooling; not a diagnostic device claim)
- Server administration, database migrations, or AI model hosting (RecoMedAPI responsibility)
- Push notification delivery infrastructure (client may gate UI; delivery is backend/platform concern)

## Glossary

Shared terms: [appendix/glossary.md](appendix/glossary.md).
