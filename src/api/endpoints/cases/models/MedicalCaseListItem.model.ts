import type MedicalCaseBase from './MedicalCaseBase.model';
import type UserCard from '@api/endpoints/user/models/UserCard.model';

/** List, feed, and tab endpoints (matches API MedicalCaseListSerializer). */
interface MedicalCaseListItem extends MedicalCaseBase {
  commentCount: number;
  imageCount: number;
  currentAssignee?: UserCard | null;
  secondOpinionAssignee?: UserCard | null;
}

export default MedicalCaseListItem;
