import { APIStatus } from '@api';
import type { APIStatusValue } from '@api';
import type { ContentContextType } from '@src/context/types';

const getStatusMessage = (
  status: APIStatusValue,
  content: ContentContextType['content'],
) => {
  if (status === APIStatus.offline) {
    return {
      icon: 'cloud-offline-outline' as const,
      title: content('common.offlineTitle'),
      message: content('common.offlineMessage'),
    };
  }

  if (status === APIStatus.blocked) {
    return {
      icon: 'eye-off-outline' as const,
      title: content('common.blockedContentTitle'),
      message: content('common.blockedContentMessage'),
    };
  }

  if (status === APIStatus.accountBanned) {
    return {
      icon: 'ban-outline' as const,
      title: content('common.bannedProfileTitle'),
      message: content('common.bannedProfileMessage'),
    };
  }

  if (status === APIStatus.caseDeleted) {
    return {
      icon: 'trash-outline' as const,
      title: content('common.deletedCaseTitle'),
      message: content('common.deletedCaseMessage'),
    };
  }

  if (status === APIStatus.discussionDeleted) {
    return {
      icon: 'trash-outline' as const,
      title: content('common.deletedDiscussionTitle'),
      message: content('common.deletedDiscussionMessage'),
    };
  }

  if (status === APIStatus.failed || status === APIStatus.fatal) {
    return {
      icon: 'alert-circle-outline' as const,
      title: content('common.requestFailedTitle'),
      message: content('common.requestFailedMessage'),
    };
  }

  return null;
};

const isProblemStatus = (status: APIStatusValue) =>
  status === APIStatus.offline ||
  status === APIStatus.failed ||
  status === APIStatus.fatal;

export { getStatusMessage, isProblemStatus };
