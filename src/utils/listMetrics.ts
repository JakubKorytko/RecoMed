import type { APITypes } from '@api';

const getCaseCommentCount = (
  caseData: APITypes.Cases.MedicalCaseListItem,
): number => caseData.commentCount;

const getCaseImageCount = (
  caseData: APITypes.Cases.MedicalCaseListItem,
): number => caseData.imageCount;

const getDiscussionReplyCount = (
  discussion: APITypes.Discussions.DiscussionListItem,
): number => discussion.replyCount;

const getDiscussionParticipantCount = (
  discussion: APITypes.Discussions.DiscussionListItem,
): number => discussion.participantCount;

export {
  getCaseCommentCount,
  getCaseImageCount,
  getDiscussionReplyCount,
  getDiscussionParticipantCount,
};
