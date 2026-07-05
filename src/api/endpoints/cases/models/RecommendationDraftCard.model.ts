import type {
  RecommendationCreatedBy,
  RecommendationWarningState,
} from './types';
import type { UserTypes } from '@api/endpoints/user';

/** GET /cases/:id/recommendations/ list items. */
interface RecommendationDraftCard {
  id: number;
  text: string;
  rationale: string;
  confidence: number;
  createdBy: RecommendationCreatedBy;
  warningState: RecommendationWarningState;
  isFinal: boolean;
  approvedBy: UserTypes.UserCard | null;
  approvedAt: string | null;
  overrideOf: number | null;
  hasOverrides: boolean;
  author: UserTypes.UserCard | null;
  createdAt: string;
  updatedAt: string;
}

export default RecommendationDraftCard;
