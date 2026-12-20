# Glossary

Terms used across RecoMed client specs and code.

## Compact vs Wide layout

Responsive UI modes from `useResponsiveLayout()` (`src/hooks/useResponsiveLayout.ts`). Viewport width below 1024px is **compact** (phone-style bottom navigation). Width 1024px and above is **wide** (sidebar navigation, multi-column screens). Feature screens typically implement `Compact.tsx` and `Wide.tsx` variants.

## DataBank

`DataBankProvider` (`src/context/DataBankContext.tsx`) holds session-global user state. It loads the current user via `useAPI('user$getCurrentUser')` and exposes `currentUser`, `currentUserStatus`, and `refreshCurrentUser` to the tree. Most authenticated screens read identity from `useDataBank()` instead of calling the user endpoint directly.

## useAPI

React hook in `src/api/hooks/useAPI/` for declarative REST reads and mutations. Returns `{ value, status, revalidate, refresh }` with typed params per `api$method` key. Prefer over raw `callAPI` in components that render loading/error from server data.

## callAPI

Imperative async function in `src/api/callAPI/` for one-off requests (form submit, actions, WebSocket ticket). Same typing as `useAPI`. Handles deduplication, offline detection, and session cache writes.

## Recommendation draft

AI-generated treatment suggestion attached to a medical case (`RecommendationDraft` model). Fields include text, rationale, confidence, citations, grounding context, warning state, and approval metadata. Physicians in **manager roles** can review drafts on the case recommendations screen (`/case/recommendations/[id]`).

## Conversation vs chat thread

- **Conversation** -- REST resource (`messages` API): list item in the Messages tab with participants and last message metadata.
- **Chat thread** -- UI route `/messages/[id]` showing messages for one conversation; may use `useChatSocket` for live updates. Colloquially "chat" refers to the thread screen.

## Manager roles

Clinical roles allowed to manage case workflow and recommendations: `physician`, `specialist`, `resident`, `admin` (see `values.managerRoles`). Distinct from `moderator` and `support_staff`, which gate moderation panel access via `canAccessModerationPanel`.

## EXPO_PUBLIC_ prefix

Expo embeds only environment variables starting with `EXPO_PUBLIC_` into the client bundle at build time. Used for API base URL and deployment flags. Never put secrets (API keys, private tokens) in these vars; they are visible in the compiled app.

## Ticket (WebSocket)

Short-lived token from `POST /api/users/ws-ticket/`, passed as `?ticket=` on WebSocket connect URLs. Consumed once by the backend. Separate ticket per socket connection. See [api/websockets.md](../api/websockets.md).

## APIStatus

Symbol-based request state (`idle`, `loading`, `success`, `failed`, `fatal`, `offline`, plus domain codes like `blocked`, `caseDeleted`). Compared with `===` to `APIStatus.success`, not string equality.

## AuthGate

Root navigation guard that enforces login, token refresh, and profile completion redirects before protected screens render.

## PersistentNavBar

Custom tab bar (not Expo Tabs) shown inside `AuthenticatedShell` for authenticated users.

## #app alias

Babel/TypeScript alias for `src/core/` feature modules (e.g. `#app/Chat/useChatSocket`).
