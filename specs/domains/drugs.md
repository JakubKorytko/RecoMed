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
- Optional `CategoriesGrid` + `drugs$getDrugsByCategory` when `shouldShowDrugCategories()`
- `RecentSearches` via `user$saveRecentSearch` / `user$removeRecentSearch`
- Drug detail: `drugs$getDrugById`, external links (`openURL`)
- `InteractionCheckerCard` shortcut -> interaction checker route or callback

Search model: `query`, `results`, `searching`, `category` state

Empty/loading states with `ApiStatusView`, `EmptyState`, `LoadingSpinner`

## Interaction checker

`InteractionCheckerPanel`:
- Shared `useSearchHandler` with filter excluding already selected drugs
- `SelectedDrugs` list (max 5 drugs)
- Category browse same as lookup when flag enabled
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

Validation modals:
- Fewer than 2 drugs selected
- 5 drug limit reached

Results: `InteractionResults` component shows pairs, severity, recommendations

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
