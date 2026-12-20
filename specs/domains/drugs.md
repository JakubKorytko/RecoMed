# Drugs and Tools

**Backend:** Refer to **RecoMedAPI** docs.

Routes:
- `app/tools/drug-lookup.tsx` - Standalone drug search
- `app/tools/interaction-checker.tsx` - Standalone interaction check
- Embedded in Home wide panel via `?tool=drug-lookup` | `interaction-checker`

Core:
- `src/core/DrugLookup/DrugLookupPanel`
- `src/core/InteractionChecker/InteractionCheckerPanel`
- `src/core/Drugs/useSearchHandler`

## Drug lookup

`DrugLookupPanel` (embedded or full screen):
- `useSearchHandler` - debounced 300ms `drugs$searchDrugs`
- `CategoriesGrid` + `drugs$getDrugsByCategory` (see "Browse by category")
- `RecentSearches` via `user$saveRecentSearch` / `user$removeRecentSearch`
- Drug detail: `drugs$getDrugById`, external links (`openURL`)
- `InteractionCheckerCard` shortcut -> interaction checker route or callback

Search model: `query`, `results`, `searching`, `category` state

Empty/loading states with `ApiStatusView`, `EmptyState`, `LoadingSpinner`

## Interaction checker

`InteractionCheckerPanel`:
- Shared `useSearchHandler` with filter excluding already selected drugs
- `SelectedDrugs` list (max 5 drugs)
- Category browse same as lookup
- Check button calls `drugs$checkInteractions`

API integration (`src/api/endpoints/drugs/index.ts`):
- `POST /drugs/check_interactions/`
- Body: `{ language, drugs: buildSelectedDrugsForInteractionCheck(selected) }`
- `language` from `useContent()` (`en`/`pl` content)

Response handling:
- `interactions`: `InteractionResult[]`
- `nonInteractionWarnings`: `NonInteractionWarning[]`
- `interactionCheckNotice` string for AI disclaimer / partial results
- `contentGroup` `interactionChecker.recommendations` for severity labels

Validation modal:
- 5 drug limit reached (the check button appears only from 2 selected drugs)

Results: `InteractionResults` component shows pairs, severity, recommendations

## Browse by category

Six categories (keys): `cardiovascular`, `antibiotics`, `painRelief`, `diabetes`, `mentalHealth`, `gastrointestinal`.

- API: `GET /drugs/by_category/?category=:category` (`drugs$getDrugsByCategory`), returns `DrugInfo[]`
- The backend builds each list from openFDA pharmacologic classes and DailyMed labels (up to 12 drugs per category), not from a table maintained in this repo
- Results are cached on the server for 24 hours; the first request for a category can be slow
- If an upstream request fails for one class or label the list is returned without it instead of failing the whole category
- Selecting a drug opens the same detail view as search results

## Selected drugs list

`SelectedDrugs` component:
- Add from search results or category list
- Remove clears results state and resets `hasChecked`
- Resets interaction results when selection changes

## Language selection

Results and check request use active app language from `ContentContext`.
Backend returns localized interaction text per `language` field in request.

## Home integration

`useHomeData` `openDrugLookup`:
- Wide: `setWideTool('drugLookup')` with URL param
- Compact: `router.push` `/tools/drug-lookup`

Interaction checker similarly via `setWideTool('interactionChecker')` or `/tools/interaction-checker`.
