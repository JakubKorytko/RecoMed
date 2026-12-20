# Saved Posts

**Backend:** Refer to **RecoMedAPI** docs. Endpoints under `/api/users/saved/`.

Routes:
- `app/settings/saved-posts.tsx` - list of saved cases and discussions

Core: `src/core/SavedPosts/` (`index.tsx` list, `useSavedPost.ts` toggle hook)

## API

| Call | Route | Notes |
|------|-------|-------|
| `user$getSavedPosts` | GET `/users/saved/` | `SavedPost[]`: `targetType` (`case` or `discussion`), `targetId`, `title`, `authorName`, `savedAt` |
| `user$savePost` | POST `/users/saved/:targetType/:targetId/` | Saves (POST, not PUT: the route builder supports get/post/patch/delete) |
| `user$unsavePost` | DELETE `/users/saved/:targetType/:targetId/` | Removes |

## Toggle in headers

`useSavedPost` is used by the case and discussion detail headers. It reads the saved list to compute `isSaved`, shows a bookmark action with an `accessibilityLabel` (`savedPosts.save` / `savedPosts.unsave`), and invalidates the saved list after a change.

## List screen

- `FlatList` of saved items, newest first, tap opens `/case/:id` or `/discussion/:id`
- Empty state when nothing is saved
- Entry point: Profile menu ("Saved posts") in Compact and Wide layouts

## Server rules

- Authors the viewer has blocked are hidden from the list and cannot be saved.
- Deleted or moderation-hidden posts are not returned.
- Deleting an account removes the user's saved posts.
