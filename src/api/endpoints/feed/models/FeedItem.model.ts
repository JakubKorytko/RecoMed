import type MedicalCaseListItem from '@api/endpoints/cases/models/MedicalCaseListItem.model';
import type DiscussionListItem from '@api/endpoints/discussions/models/DiscussionListItem.model';
import type { FeedItemType } from './types';

type FeedItem =
  | {
      id: number;
      type: Extract<FeedItemType, 'recommendation'>;
      data: MedicalCaseListItem | DiscussionListItem;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<FeedItemType, 'discussion'>;
      data: DiscussionListItem;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<FeedItemType, 'case'>;
      data: MedicalCaseListItem;
      createdAt: string;
    };

export default FeedItem;
