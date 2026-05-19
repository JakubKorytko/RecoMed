import type MedicalCase from '@api/endpoints/cases/models/MedicalCase.model';
import type Discussion from '@api/endpoints/discussions/models/Discussion.model';
import type { FeedItemType } from './types';

type FeedItem =
  | {
      id: number;
      type: Extract<FeedItemType, 'recommendation'>;
      data: MedicalCase | Discussion;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<FeedItemType, 'discussion'>;
      data: Discussion;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<FeedItemType, 'case'>;
      data: MedicalCase;
      createdAt: string;
    };

export default FeedItem;
