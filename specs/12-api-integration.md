# API integration (overview)

All RecoMedAPI traffic goes through `src/api/`. Screens use **`useAPI`** for reads and **`callAPI`** for mutations unless a dedicated helper applies (e.g. image upload).

## Naming

Methods are typed as **`domain$methodName`** (e.g. `cases$getCaseById`, `user$login`). Params and return types come from `src/api/endpoints/*/models`.

## When to use which

| Tool | Use for |
|------|---------|
| **useAPI** | Lists and detail on screen mount; `revalidate()` after focus or events |
| **callAPI** | Login, send message, approve recommendation, reports, one-off actions |
| **ImageUploader** | Avatar and case attachments (multipart, not plain `fetch`) |

Branch on `result.status === APIStatus.success` (or hook `status`) before updating UI.

## Cross-cutting behavior

- **Auth header:** `Authorization: Token <key>` on REST (see [06-authentication.md](06-authentication.md)).
- **Transforms:** camelCase in TypeScript, snake_case on the wire (`DjangoTransform`).
- **Cache:** in-memory session cache + optional navigation preserve ([10-state-and-caching.md](10-state-and-caching.md)).
- **Errors:** HTTP mapping and domain codes like `case_deleted` -> see [api/api-client.md](api/api-client.md#error-types-and-mapstatusforerror).

## Backend contract

- Base URL: `values.apiUrl` from [05-configuration.md](05-configuration.md).
- Authoritative routes and bodies: refer to **RecoMedAPI** docs; OpenAPI is served by the running server (e.g. `/api/docs/`).
- Client models are **hand-maintained**; run `npm run ts-check` after API changes ([08-client-data-model.md](08-client-data-model.md)).

## Detailed docs

| Topic | Spec |
|-------|------|
| Module layout, adding endpoints, mapStatusForError | [api/api-client.md](api/api-client.md) |
| WebSocket tickets | [api/websockets.md](api/websockets.md), [09-realtime.md](09-realtime.md) |
| Uploads | [domains/uploads.md](domains/uploads.md) |
| Server REST conventions | Refer to **RecoMedAPI** docs |
