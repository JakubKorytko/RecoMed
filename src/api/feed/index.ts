// ============ Feed API ============
import mockDiscussions from "@api/discussions/data";
import { simulateAPIOperation } from "@api/helpers";
import mockCases from "@api/cases/data";
import type { API } from "@api/types";
import type { FeedItem } from "@src/types/misc";

const feedApi = {
  $getFeed: async (): Promise<FeedItem[]> => {
    await simulateAPIOperation(600);
    const caseItems: FeedItem[] = mockCases.map((c) => ({
      id: c.id,
      type: "case" as const,
      data: c,
      createdAt: c.createdAt,
    }));

    const discussionItems: FeedItem[] = mockDiscussions.map((d) => ({
      id: d.id,
      type: "discussion" as const,
      data: d,
      createdAt: d.createdAt,
    }));

    return [...caseItems, ...discussionItems].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },

  $refreshFeed: async (): Promise<FeedItem[]> => {
    await simulateAPIOperation(800);
    return feedApi.$getFeed();
  },
} as const satisfies API;

export default feedApi;
