# RecoMed Client - Specification Index

RecoMed is an Expo/React Native client for clinician collaboration (cases, discussions, messaging, drug tools, recommendations, moderation). It pairs with the **RecoMedAPI** Django backend (separate repository). These specs describe client behavior, architecture, and integration; refer to **RecoMedAPI** docs for server rules and OpenAPI.

## Recommended reading order

1. [01-overview.md](01-overview.md) - product scope and platforms
2. [02-architecture.md](02-architecture.md) - layers, routing, providers
3. [03-tech-stack.md](03-tech-stack.md) - dependencies and tooling
4. [05-configuration.md](05-configuration.md) - env vars and constants
5. [06-authentication.md](06-authentication.md) - login, tokens, AuthGate
6. [07-authorization.md](07-authorization.md) - roles and UI guards
7. [08-client-data-model.md](08-client-data-model.md) - API models and transforms
8. Domain specs under [domains/](domains/) as needed for a feature area
9. [15-content-i18n.md](15-content-i18n.md), [16-storage-and-persistence.md](16-storage-and-persistence.md) for locale and local keys
10. [12-api-integration.md](12-api-integration.md), [09-realtime.md](09-realtime.md) for data and sockets

## All spec documents

| Document | Description |
|----------|-------------|
| [01-overview.md](01-overview.md) | Product vision, personas, feature areas, out of scope |
| [02-architecture.md](02-architecture.md) | Screen vs core vs API layers, providers, layouts |
| [03-tech-stack.md](03-tech-stack.md) | Expo, React Native, libraries, npm scripts |
| [04-build-and-release.md](04-build-and-release.md) | Dev builds, native/web export, store config |
| [05-configuration.md](05-configuration.md) | `EXPO_PUBLIC_*`, `values.ts`, `app.json` |
| [06-authentication.md](06-authentication.md) | Login, register, tokens, profile completion |
| [07-authorization.md](07-authorization.md) | Roles, moderation access, permission matrix |
| [08-client-data-model.md](08-client-data-model.md) | Endpoint models, transforms, pagination |
| [09-realtime.md](09-realtime.md) | WebSockets for chat and notifications |
| [10-state-and-caching.md](10-state-and-caching.md) | `useAPI`, session cache, DataPreserve |
| [11-layout-and-theming.md](11-layout-and-theming.md) | Compact/Wide, theme tokens |
| [15-content-i18n.md](15-content-i18n.md) | en/pl copy, `content()`, adding strings |
| [16-storage-and-persistence.md](16-storage-and-persistence.md) | Token, theme, language, case draft keys |
| [12-api-integration.md](12-api-integration.md) | `callAPI`, bindRoutes, error statuses |
| [13-security.md](13-security.md) | Token storage, client security boundaries |
| [14-observability.md](14-observability.md) | Logging and dev diagnostics |
| [api/api-client.md](api/api-client.md) | API client patterns |
| [api/navigation.md](api/navigation.md) | Expo Router and `useAppRouter` |
| [api/websockets.md](api/websockets.md) | Ticket auth and socket URLs |
| [domains/](domains/) | Per-feature behavior (cases, chat, drugs, verification, saved posts, privacy, demo mode, ...) |
| [operations/](operations/) | Local dev, lint, testing, backend wiring |
| [appendix/glossary.md](appendix/glossary.md) | Shared terminology |
| [appendix/changelog.md](appendix/changelog.md) | Spec change history |

## specs/ vs docs/ vs RecoMedAPI

| Location | Purpose |
|----------|---------|
| **`specs/`** (this tree) | Durable product and architecture reference for the client |
| **`docs/`** | Short runbooks (quick start, connect to backend, device testing) |
| **RecoMedAPI** | Server specs, auth, permissions, OpenAPI - refer to **RecoMedAPI** docs |
| **OpenAPI / schema** | Served by the running API; client models are maintained manually in `src/api/endpoints/*/models` |

When behavior differs, the backend and its OpenAPI win for API semantics; update client models and specs together.

## Document status

| Status | Meaning |
|--------|---------|
| **Complete** | Filled from codebase; intended as accurate reference |
| **Draft** | Partially written; may lag implementation |
| **Stub** | Placeholder outline only |

All specs in this tree: **Complete** as of **2026-05-19** (aligned with current Expo client codebase).

## Keeping specs accurate

| Change type | Update |
|-------------|--------|
| New screen or route | `api/navigation.md` + relevant `domains/*.md` |
| New `domain$method` | `domains/*.md` + endpoint models; **RecoMedAPI** docs / OpenAPI if server changed |
| Auth / roles | `06-authentication.md`, `07-authorization.md`, and **RecoMedAPI** docs |
| Env var | `.env.example`, `05-configuration.md` |
| User-visible copy | `src/content/en` + `pl`, [15-content-i18n.md](15-content-i18n.md) |

**Prefer:** product behavior and API method names in domain specs. **Avoid:** duplicating React provider trees, full file trees, or tables that copy a single source file (e.g. `mapStatusForError` lives in [api/api-client.md](api/api-client.md) only).

**Source of truth for HTTP shapes:** refer to **RecoMedAPI** docs; the running server publishes OpenAPI / schema (e.g. under `/api/docs/` or `/api/schema/`).

## Platform targets

| Platform | Support | Notes |
|----------|---------|-------|
| **iOS** | Yes | Simulator and device via Expo Go or dev build |
| **Android** | Yes | Emulator (`10.0.2.2` API default) and device |
| **Web** | Yes | Static export configured in `app.json`; responsive Wide layout at 1024px+ |

Primary layout intent: **Compact** on phones, **Wide** on tablet and web (persistent side nav, dual-pane patterns in `src/core/*/Compact.tsx` and `Wide.tsx`).
