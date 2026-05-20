# Content and internationalization (i18n)

RecoMed ships **English** and **Polish** UI copy. Strings are not loaded from the API; they live in the client repo and are selected at runtime by language.

## Where copy lives

| Location | Role |
|----------|------|
| `src/content/en/` | English modules (cases, chat, login, …) |
| `src/content/pl/` | Polish modules (mirror structure) |
| `src/content/index.ts` | `getContent` / `getGroupContent` helpers |
| `src/content/meta.ts` | Per-locale metadata (e.g. `locale` for date formatting) |
| `src/content/time.ts` | Locale-specific time phrases |
| `src/content/types.ts` | Typed paths for `content()` and `contentGroup()` |

Each language folder exports a tree of nested objects. Leaf values are either **strings** or **functions** (for interpolation).

## Runtime API (`ContentContext`)

`ContentProvider` (`src/context/ContentContext.tsx`) exposes:

| API | Use |
|-----|-----|
| `content('dotted.path', ...args)` | Single string; trims whitespace; supports function leaves with args |
| `contentGroup('group.path')` | Object of related strings (modals, button labels, menu sections) |
| `language` | Current `'en' \| 'pl'` |
| `locale` | From `getMeta(language).locale` (dates/numbers) |
| `changeLanguage(next)` | Updates state and persists to Storage |

**Rule:** User-visible text in features should go through `useContent()`, not hard-coded English (dev-only logs are fine).

## Language persistence

- Key: `Storage.keys.language` (`language` in storage).
- Loaded on app start; default **en** if unset or invalid.
- Changed from auth screens (`AuthPreferencesBar`) and anywhere else that calls `changeLanguage`.

Theme preference uses the same Storage module (`themeMode`) via `ThemeContext` - see [16-storage-and-persistence.md](16-storage-and-persistence.md).

## Adding a new string

1. Add the key under **both** `src/content/en/<module>.ts` and `src/content/pl/<module>.ts` with the same shape.
2. If the path is new at the type level, TypeScript may require updating `ContentPath` / module exports (follow an existing file pattern).
3. Use in UI: `const { content } = useContent();` then `content('module.section.label')`.
4. For a group of buttons: `const modals = contentGroup('cases.new.modals');` then `modals.title`, etc.

## Adding a third language (checklist)

From comment in `src/content/index.ts`:

1. Add `src/content/<lang>/` tree mirroring `en`.
2. Register in `content` map in `index.ts`.
3. Add meta in `src/content/meta.ts`.
4. Add time helpers in `src/content/time.ts` if needed.
5. Extend `Language` type and `values.languages` in `src/values.ts`.
6. Allow stored value in `ContentContext` load (`storedLanguage === '…'`).

## API requests that depend on language

Some backend calls send a `language` field (e.g. drug interaction check, recommendation generate). Those use `useContent().language` or equivalent - see [domains/drugs.md](domains/drugs.md) and [domains/recommendations.md](domains/recommendations.md).

## Related specs

- [11-layout-and-theming.md](11-layout-and-theming.md) - layout only; i18n details are here
- [16-storage-and-persistence.md](16-storage-and-persistence.md) - `language` key
- Backend copy (emails, legal pages served by API) is out of scope for this client spec
