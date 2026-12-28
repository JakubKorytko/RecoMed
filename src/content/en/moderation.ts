import type { BanDuration } from '#app/Moderation/shared.types';

const moderation = {
  adminRoleManagementTitle: 'Admin Role Management',
  userManagementTitle: 'User Management',
  searchUsersByNameSpecHospital: 'Search users by name/specialization/hospital',
  roleChangeHistoryTitle: 'Role Change History',
  noRoleChanges: 'No role changes recorded.',
  changedBy: (name: string) => `Changed by: ${name}`,
  at: (date: string) => `At: ${date}`,
  failedToUpdateUserRole: (userId: number) =>
    `Failed to update user #${userId} role.`,
  updatedUserRole: (userId: number, role: string) =>
    `Updated user #${userId} role to ${role}.`,
  userBanManagementTitle: 'User Ban Management',
  banHistoryTitle: 'Ban History',
  noBanActionsRecorded: 'No ban actions recorded.',
  bannedBy: (name: string) => `By: ${name}`,
  bannedUntil: (date: string) => `Until: ${date}`,
  durationName: (code: string) =>
    ({
      none: 'None',
      '1w': '1 week',
      '2w': '2 weeks',
      '1m': '1 month',
      '3m': '3 months',
      permanent: 'Permanent',
    })[code] ?? code,
  banActionName: (action: string) =>
    ({ banned: 'Banned', unbanned: 'Unbanned' })[action] ?? action,
  banDuration: (code: string) => `Duration: ${code}`,
  banReasonLabel: 'Ban reason (at least 3 characters)',
  banReason: (reason: string) => `Reason: ${reason}`,
  bannedAt: (date: string) => `At: ${date}`,
  openReportsTitle: 'Open Reports',
  noOpenReports: 'No open reports.',
  targetTypes: {
    case: 'Case',
    discussion: 'Discussion',
    case_comment: 'Case comment',
    discussion_reply: 'Discussion reply',
    profile: 'Profile',
    message: 'Message',
  },
  reportReason: (reason: string) => `Report reason: ${reason}`,
  author: (name: string) => `Author: ${name}`,
  reference: (url: string) => `Reference: ${url}`,
  snapshot: (content: string) => `Snapshot: ${content}`,
  details: (details: string) => `Details: ${details}`,
  removalReason: 'Decision reason (at least 3 characters)',
  category: 'Category (optional)',
  removeContent: 'Remove Content',
  removeContentAfterReport: 'Remove content after report',
  rejectReport: 'Reject Report',
  banAuthorAfterRemove: 'Ban author after remove:',
  unBan: 'Unban',
  chooseBanDuration: 'Ban duration:',
  banUser: 'Ban User',
  unBanUser: 'Unban User',
  noUsersFound: 'No users found.',
  typeAQuery: 'Type a query to find users',
  banFor: (duration: string) => `Ban for: ${duration}`,
  isBanned: (
    isBannedPermanently: boolean,
    bannedUntil: string | undefined | null,
  ) =>
    isBannedPermanently || bannedUntil
      ? `Banned (${isBannedPermanently ? 'permanent' : bannedUntil})`
      : 'Not banned',
  moderationTitle: 'Moderation',
  moderationAction: 'Moderation action',
  reviewerAccessTitle: 'Moderators only',
  youDoNotHaveReviewerAccess: 'This area is for moderators and administrators.',
  noHistoryYet: 'No history yet.',
  removalHistoryTitle: 'Removal History',
  noResolvedReportsYet: 'No resolved reports yet.',
  resolutionAction: (action: string) => `Action: ${action}`,
  resolutionReason: (reason: string) => `Reason: ${reason}`,
  resolutionCategory: (category: string) => `Category: ${category}`,
  reviewedAt: (date: string) => `Reviewed at: ${date}`,
  banOrNot: (duration: BanDuration | '') =>
    duration ? `Ban ${duration}` : 'No ban',
  currentRole: 'Current role',
  roleNames: {
    physician: 'Physician',
    specialist: 'Specialist',
    resident: 'Resident',
    admin: 'Admin',
    moderator: 'Moderator',
    support_staff: 'Support staff',
  },
  resolutionActionNames: {
    banned: 'User banned',
    removed: 'Content removed',
    rejected: 'Report rejected',
  },
};

export default moderation;
