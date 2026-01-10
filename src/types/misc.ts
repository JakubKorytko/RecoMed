import type { Discussion } from '@src/types/discussion';
import type { MedicalCase } from '@src/types/case';
import type values from '@src/values';
import type { ValueOf } from 'type-fest';

interface Notification {
  id: string;
  type:
    | 'case_comment'
    | 'discussion_reply'
    | 'mention'
    | 'case_update'
    | 'new_message';
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  relatedId: string;
}

interface FeedItem {
  id: string;
  type: 'case' | 'discussion' | 'recommendation';
  data: MedicalCase | Discussion;
  createdAt: string;
}

type CommunityStats = {
  totalPhysicians: number;
  totalCases: number;
  totalDiscussions: number;
  activeToday: number;
};

type UserStats = {
  casesContributed: number;
  discussionsStarted: number;
  totalLikes: number;
  reputation: number;
};

type LanguageName = ValueOf<typeof values.languages>;

export type { Notification, FeedItem, LanguageName, CommunityStats, UserStats };
