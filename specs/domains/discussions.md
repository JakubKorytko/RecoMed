# Discussions

**Backend:** Refer to **RecoMedAPI** docs.

Routes:
- `app/discussion/[id].tsx` - Thread detail
- `app/discussion/new.tsx` - Create or edit (modal)
- Listed on Community tab and Home feed (not a dedicated tab)

Core: `src/core/DiscussionDetail/`, `DiscussionNew/`, `Community/CommunityDiscussions`

## Community list (see [community.md](community.md))

`discussions$getAllDiscussions` on Community tab with category tabs and search.
New discussion FAB -> `/discussion/new`.

## Discussion detail (`app/discussion/[id].tsx`)

API: `discussions$getDiscussionById`

Layouts: `DiscussionDetailCompact`, `DiscussionDetailWide`

Header: `useDiscussionHeaderActions` (edit, report, delete where allowed)

Replies:
- Threaded via `ReplyThreadBranch`, `ReplyItem`
- `appendDiscussionReply` optimistic patch on post
- `useDiscussionDetailData` wires composer, like/report, participants

Reply scroll registry:
- `MeasuredRepliesExpandProvider` wraps screen
- `discussionRepliesExpandKey(discussionId, parentId)` auto-expands parent when replying
- `postScrollReplyId` set after post; layouts scroll to new reply
- `onScrollToReplyInput` scrolls thread end when focusing composer

Participants: `DiscussionParticipants` section (avatars/count)

`ReportModal`: same pattern as cases; moderation flag for staff roles

Revalidate on screen focus.

## New discussion (`app/discussion/new.tsx`)

Fields:
- `CategorySelector` (required) - `useDiscussionCategories`
- `TitleField` (max 200)
- `ContentField`
- `TagsSection` (max 5, suggestions from content, custom tags normalized)
- `TipsCard`, `GuidelinesCard`

Validation modals for missing title, content, category.

Submit:
- create: `discussions$createDiscussion` with tags
- edit (`?id=`): `discussions$updateDiscussion` (tags not updated in edit body)
- Success: invalidate discussion cache, replace `/discussion/:id`

Edit prefills from `discussions$getDiscussionById` (weak when no id).

## Discussion vs messages

Community tab is the primary discovery surface for discussions.
Direct messages are separate (Messages tab). Physician profiles link to both content types.

## API summary

- `discussions$getAllDiscussions`
- `discussions$getDiscussionById`
- `discussions$createDiscussion`
- `discussions$updateDiscussion`
- Reply/like endpoints used inside `useDiscussionDetailData` and reply helpers
