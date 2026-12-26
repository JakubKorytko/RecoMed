import { useState } from 'react';
import useOnChange from '@src/hooks/useOnChange';
import type { APITypes } from '@api';

type NewDiscussions = { count: number; dismiss: () => void };

/** Counts discussions by other authors that showed up after the list first loaded. */
function useNewDiscussions(
  items: APITypes.Discussions.DiscussionListItem[],
  loaded: boolean,
  currentUserId: number | undefined,
): NewDiscussions {
  const [seenId, setSeenId] = useState<number | null>(null);
  const newestId = Math.max(0, ...items.map((item) => item.id));

  useOnChange([loaded], () => {
    if (loaded && seenId === null) setSeenId(newestId);
  });

  // Older pages loaded while scrolling have lower ids, so they are not counted.
  const count =
    seenId === null
      ? 0
      : items.filter(
          (item) => item.id > seenId && item.author.id !== currentUserId,
        ).length;

  return { count, dismiss: () => setSeenId(newestId) };
}

export default useNewDiscussions;
