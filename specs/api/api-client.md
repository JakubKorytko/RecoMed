# API Client

All HTTP traffic to RecoMedAPI goes through `src/api/`. Screens and hooks should use `useAPI` or `callAPI`; do not call `fetch` directly except inside the upload helper.

## Module layout

```
src/api/
  index.ts                 Public exports (callAPI, useAPI, AuthSession, ...)
  callAPI/                 Imperative requests + deduplication
  hooks/useAPI/            Declarative data hooks
  hooks/useRegisterFetchedData.ts
  hooks/useRevalidateOnFocus.ts
  endpoints/               Per-domain route bindings (user, cases, messages, ...)
  helpers/
    bindRoutes.ts          URL templates, fetch wrapper, auth headers
    mapStatusForError.ts   Domain-specific status refinement
    authSession.ts         Token read/write via secure storage
    transformer.ts         snake_case <-> camelCase (Django)
    fetchedDataPreserve.ts Navigation cache preservation
  cache/                   Session cache for callAPI / useAPI
  socket/                  WebSocket payload parsing
  types/                   APIMethods, APIResult, hook options
```

## Type-safe route names

Each endpoint module exports methods named `$methodName`. The combined registry in `endpoints/index.ts` produces keys like `user$getCurrentUser`, `cases$getCaseById`, `messages$sendMessage`.

`callAPI('user$getCurrentUser', { params: undefined, body: undefined })` and `useAPI('user$getCurrentUser')` are fully typed for params, body, and return value.

## Adding a new endpoint binding

1. Add the Django path to a `routes` object in the relevant `endpoints/<domain>/index.ts` file, using `:param` placeholders for path segments.
2. Expose a `$method` on the domain API object using `routes.foo.get/post/patch/delete`.
3. If the route requires login, wrap methods in `Auth({ ... })` from `@api/APIWrappers` (adds `opt$method` middleware).
4. Add or extend models under `endpoints/<domain>/models/`.
5. Types flow automatically into `APIMethods` via the `APIs` map; run `npm run ts-check`.

Example pattern (user module):

```typescript
const routes = bindRoutes({
  getThing: '/things/:id/',
});

const api = Auth({
  $getThing: routes.getThing.get<Thing>(),
});
```

## Auth header injection

`bindRoutes.apiRequest` reads the token from `Storage` (secure store) and sets:

```
Authorization: Token <key>
```

Tokens are persisted on login/register via transforms in `endpoints/user/index.ts` (`AuthSession.persistAuthToken`). Logout clears the token and session cache.

`credentials: 'include'` is set on fetch for cookie compatibility, but the primary auth mechanism is the DRF token header.

## Multipart and file uploads

JSON bodies are serialized with `DjangoTransform.to`. For `FormData`, the client omits `Content-Type` so the browser/runtime sets the multipart boundary.

Image uploads use `ImageUploader` (`endpoints/uploads/images/index.ts`): picks from the library, validates size, and POSTs via `XMLHttpRequest` with the same `Authorization` header. Avatar and case-attachment flows use presigned or direct upload endpoints defined in `endpoints/uploads/`.

Regular REST methods accept `body: FormData` through `bindRoutes` post/patch helpers when needed.

## callAPI behavior

- Returns `{ value, status, error }` where `status` is an `APIStatus` symbol.
- Deduplicates in-flight identical requests (except `user$createWebSocketTicket`, which must not be deduped).
- Caches successful responses in `APISessionCache`.
- Treats `APIRequestError` (4xx/5xx) as `failed` (<500) or `fatal` (>=500).
- Detects offline via `navigator.onLine` and dev `forcedOffline` setting.

## useAPI behavior

- Fetches on mount and when params change; supports `weak: true` to wait until params are defined.
- Supports `placeholder` for skeleton UI.
- Exposes `revalidate()` (silent) and `refresh()` (shows loading).
- Integrates with `DataPreserve` for navigation cache and `APISessionCache` for repeat visits.

## Error types and mapStatusForError

`APIRequestError` carries `status`, `statusText`, and parsed `data` (often `{ code, detail }` from Django).

Default mapping in `callAPI`:

| Condition | APIStatus |
|-----------|-----------|
| HTTP 4xx | failed |
| HTTP 5xx | fatal |
| Network failure | fatal |
| Offline | offline |

`mapStatusForError(api, result)` refines `failed` using backend `code` fields:

| API method | code | Refined status |
|------------|------|----------------|
| user$getUserById | account_banned | accountBanned |
| user$getUserById | profile_blocked | blocked |
| cases$getCaseById | case_deleted | caseDeleted |
| cases$getCaseById | case_blocked | blocked |
| discussions$getDiscussionById | discussion_deleted | discussionDeleted |
| discussions$getDiscussionById | discussion_blocked | blocked |

Use this in screens that need dedicated empty/error UI for deleted or blocked content.

## Testing API hooks

There is no Jest harness wired to components yet. Unit tests today are small `*.spec.ts` files run manually or via a future test runner.

To test logic that calls the API:

1. Mock `callAPI` at the module boundary (`jest.mock('@api', () => ({ callAPI: jest.fn(), ... }))` when Jest is added).
2. Or extract pure helpers (see `profileCompletionGuard.spec.ts`, `route.spec.ts`) and test those without mocking fetch.
3. For hook integration tests, prefer testing the fetch layer (`callAPI/index.ts`) and transformers in isolation.

Manual verification: run **RecoMedAPI** locally, refer to **RecoMedAPI** docs, use Swagger (e.g. `/api/docs/` on the running server), and exercise flows in the app with Metro network logging (`callAPI` logs each request in development).
