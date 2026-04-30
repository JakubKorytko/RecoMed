import type { APITypes } from '@api';

interface RecommendationReviewEvent {
  id: number;
  action:
    | 'draft_created'
    | 'approved'
    | 'override_created'
    | 'approval_blocked';
  notes: string;
  actor: APITypes.User.User | null;
  createdAt: string;
  recommendation: number;
}

export default RecommendationReviewEvent;
