import type { APITypes } from '@api';

interface FeedItem {
  id: number;
  type: APITypes.Feed.FeedItemType;
  data: APITypes.Cases.MedicalCase | APITypes.Discussions.Discussion;
  createdAt: string;
}

export default FeedItem;
