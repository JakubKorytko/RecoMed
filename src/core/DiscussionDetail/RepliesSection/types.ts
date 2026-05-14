import type { ReactNode } from 'react';
import type { ThreadedReply } from '#app/DiscussionDetail/types';

type RepliesSectionProps = {
  threadedReplies: ThreadedReply[];
  discussionId: number;
  renderReply: (reply: ThreadedReply, depth?: number) => ReactNode;
};

export type { RepliesSectionProps };
