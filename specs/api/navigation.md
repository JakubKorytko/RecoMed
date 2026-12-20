# Navigation

Expo Router file-based routes under `app/`. Screen files stay thin; logic lives in `src/core/` (`#app/...`).

**Authoritative route list:** the `app/` directory on disk (and Expo typed routes after `expo start`). This spec describes behavior, not every filename.

## Route groups

| Group | URL role |
|-------|----------|
| `(tabs)/` | Home, cases, community, messages, profile (no `(tabs)` in URL) |
| `auth/` | Login, register, reset password, complete profile |
| `case/` | Detail, new/edit modal, recommendations workspace |
| `discussion/` | Detail, new/edit modal |
| `messages/` | Chat thread (compact stack push) |
| `physicians/` | Directory, profile |
| `settings/` | Profile edit, security, blocked users, legal, notifications list |
| `tools/` | Drug lookup, interaction checker |
| `admin/` | Moderation panel |
| `support/` | Help center, about |

## Root stack presentations

Configured in `app/_layout.tsx` (`headerShown: false`, mostly `slide_from_right`):

- **Modal (bottom sheet):** `case/new`, `discussion/new`
- **Card:** auth, settings, tools, most detail screens
- **Tabs group:** default stack for main shell

## Tab navigation (PersistentNavBar)

**Not** Expo `Tabs`. When authenticated and not on an auth screen, `AuthenticatedShell` shows `PersistentNavBar`:

| Tab | Route |
|-----|-------|
| Home | `/(tabs)` |
| Cases | `/(tabs)/cases` (also active for `/case/...`) |
| Community | `/(tabs)/community` |
| Messages | `/(tabs)/messages` |
| Profile | `/(tabs)/profile` (also `/settings/...`) |

- **Compact:** bottom bar.
- **Wide (>= 1024px):** left sidebar.
- Tab switches use `router.replace`. Footer action varies (new case, new message, etc.).

## Deep links and query params

- Scheme: `recomed` (`app.json`).
- Examples: `/case/123`, `/(tabs)/messages?compose=1`, `/(tabs)/messages?chatId=5` (wide split pane).

## Auth routing

Handled by **AuthGate** - see [06-authentication.md](../06-authentication.md) (public routes, profile completion, token retry). `AuthenticatedShell` only shows nav when user load succeeded and path is not auth.

## useAppRouter

Prefer **`useAppRouter()`** from `@navigation` over raw `useRouter()` so navigation can pass **`keepFetchedData`** (preserve `useAPI` cache across transitions). Options: `true` (all hooks) or `string[]` (specific `domain$method` keys). See [10-state-and-caching.md](../10-state-and-caching.md).
