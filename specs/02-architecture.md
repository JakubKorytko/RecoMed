# Architecture

## High-level layers

```mermaid
flowchart TB
  subgraph screens ["app/ (Expo Router screens)"]
    Tabs["(tabs)/*"]
    Auth["auth/*"]
    Stacks["case, discussion, messages, settings, admin, tools"]
  end
  subgraph core ["src/core/ (#app alias)"]
    FeatureUI["Compact / Wide UI, hooks, business helpers"]
  end
  subgraph shared ["src/components, src/context, src/hooks"]
    AuthGate["AuthGate"]
    Nav["PersistentNavBar"]
  end
  subgraph api ["src/api"]
    useAPI["useAPI / callAPI"]
    Endpoints["endpoints/*"]
    Socket["socket + WebSocket auth"]
  end
  subgraph backend ["RecoMedAPI"]
    REST["REST /api"]
    WS["WebSockets"]
  end
  screens --> core
  screens --> shared
  core --> api
  shared --> api
  api --> REST
  api --> WS
```

| Layer | Responsibility |
|-------|----------------|
| **Screens** (`app/`) | Thin routes; pass params into core |
| **Core** (`src/core/`, `#app/*`) | Feature UI, hooks, workflows |
| **Assets** (`assets/`, `@assets/*`) | Bundled images and videos, imported with `require('@assets/...')` |
| **Shared UI** | AuthGate, nav, inputs, modals |
| **API** (`src/api/`) | HTTP, models, cache, socket helpers |
| **Backend** | RecoMedAPI REST + WebSockets |

Route map and presentations: [api/navigation.md](api/navigation.md). HTTP details: [12-api-integration.md](12-api-integration.md).

## Expo Router vs core modules

- URLs come from files under `app/` (e.g. `/case/:id` from `app/case/[id].tsx`).
- Main tab destinations use a **custom** `PersistentNavBar`, not Expo's `Tabs` navigator.
- Feature implementation lives in `src/core/<Feature>/` (import `#app/...`).

## App shell

The root layout (`app/_layout.tsx`) wires infrastructure, global concerns, and guards:

| Concern | Doc |
|---------|-----|
| Login, token, profile gate | [06-authentication.md](06-authentication.md) |
| Locale strings | [15-content-i18n.md](15-content-i18n.md) |
| Local token / theme / draft keys | [16-storage-and-persistence.md](16-storage-and-persistence.md) |
| Current user | [10-state-and-caching.md](10-state-and-caching.md) (DataBank) |
| Live notifications socket | [09-realtime.md](09-realtime.md) |
| Nav chrome when authenticated | [11-layout-and-theming.md](11-layout-and-theming.md) |

Do not document React provider nesting here; it changes often and is visible in `_layout.tsx`.

## Compact vs Wide

At viewport width **>= 1024px** (`src/theme/breakpoints.ts`), screens use **Wide** layouts (sidebar nav, dual-pane patterns). Below that, **Compact** (bottom nav). See [11-layout-and-theming.md](11-layout-and-theming.md).

## Related specs

- [01-overview.md](01-overview.md) - product scope
- RecoMedAPI docs - server architecture
