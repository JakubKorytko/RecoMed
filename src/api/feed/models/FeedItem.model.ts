import type { APITypes } from '@api';

type FeedItem =
  | {
      id: number;
      type: Extract<APITypes.Feed.FeedItemType, 'recommendation'>;
      data: APITypes.Cases.MedicalCase | APITypes.Discussions.Discussion;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<APITypes.Feed.FeedItemType, 'discussion'>;
      data: APITypes.Discussions.Discussion;
      createdAt: string;
    }
  | {
      id: number;
      type: Extract<APITypes.Feed.FeedItemType, 'case'>;
      data: APITypes.Cases.MedicalCase;
      createdAt: string;
    };

export default FeedItem;
