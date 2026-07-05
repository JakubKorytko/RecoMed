import type { UserTypes } from '@api/endpoints/user';

interface RecommendationReviewEvent {
  id: number;
  action:
    | 'draft_created'
    | 'approved'
    | 'override_created'
    | 'approval_blocked';
  notes: string;
  actor: UserTypes.UserCard | null;
  createdAt: string;
  recommendation: number;
}

export default RecommendationReviewEvent;
