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
  const [seenIds, setSeenIds] = useState<number[] | null>(null);

  useOnChange([loaded], () => {
    if (loaded && seenIds === null) setSeenIds(items.map((item) => item.id));
  });

  const count = seenIds
    ? items.filter(
        (item) =>
          !seenIds.includes(item.id) && item.author.id !== currentUserId,
      ).length
    : 0;

  return {
    count,
    dismiss: () => setSeenIds(items.map((item) => item.id)),
  };
}

export default useNewDiscussions;
