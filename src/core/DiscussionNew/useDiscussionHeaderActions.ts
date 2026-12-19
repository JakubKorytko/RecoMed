import { Share } from 'react-native';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import { shouldShowSavePostAction } from '@src/utils/featureFlags';
import type { UseDiscussionHeaderActions } from '#app/DiscussionNew/types';
import type { HeaderAction } from '@components/Header/types';
import type { ModalButton } from '@components/CustomModal/types';

function useDiscussionHeaderActions({
  discussion,
  id,
  setReportTarget,
}: UseDiscussionHeaderActions) {
  const { currentUser } = useDataBank();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  const handleBookmark = () => {
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('common.comingSoonMessage'),
      icon: 'bookmark-outline',
      iconColor: colors.primary[500],
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleShare = async () => {
    if (!discussion) return;
    try {
      await Share.share({
        title: discussion.title,
        message: `${discussion.title}\n\n${discussion.content}`,
      });
    } catch (_) {
      showModal({
        title: content('discussions.new.discussionFailedTitle'),
        message: content('discussions.new.discussionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
  };

  const canModify = Boolean(
    discussion &&
    (currentUser?.id === discussion.author.id ||
      currentUser?.role === 'admin' ||
      currentUser?.role === 'moderator'),
  );

  const headerActions: HeaderAction[] = [];

  if (shouldShowSavePostAction()) {
    headerActions.push({ icon: 'bookmark-outline', onPress: handleBookmark });
  }

  headerActions.push({
    icon: 'share-outline',
    onPress: () => {
      void handleShare();
    },
  });

  const handleDelete = () => {
    showModal({
      title: content('common.confirm'),
      message: content('discussions.deleteDiscussionConfirmMessage'),
      icon: 'trash-outline',
      iconColor: colors.error,
      buttons: [
        { text: content('common.cancel') },
        {
          text: content('common.delete'),
          style: 'destructive',
          onPress: () => {
            // avoid async function directly on onPress - call an async IIFE
            void (async () => {
              const res = await callAPI('discussions$deleteDiscussion', {
                params: { discussionId: id },
                body: undefined,
              });
              if (res.status === APIStatus.success) {
                APISessionCache.invalidateDiscussionLists();
                router.replace('/community');
                return;
              }
              showModal({
                title: content('common.error'),
                message: content('discussions.deleteDiscussionFailedMessage'),
                icon: 'alert-circle-outline',
                iconColor: colors.error,
                buttons: [{ text: content('common.ok'), primary: true }],
              });
            })();
          },
        },
      ],
    });
  };

  const openMore = () => {
    const buttons: ModalButton[] = [];
    if (canModify) {
      buttons.push({
        text: content('cases.edit'),
        onPress: () => router.push(`/discussion/new?id=${id}`),
      });
      buttons.push({
        text: content('common.delete'),
        style: 'destructive',
        onPress: handleDelete,
      });
    }
    buttons.push({
      text: content('discussions.report'),
      onPress: () =>
        setReportTarget({
          targetType: 'discussion',
          targetId: Number(id),
          targetAuthorId: discussion?.author.id,
        }),
    });
    buttons.push({ text: content('common.cancel'), style: 'cancel' });
    showModal({ title: content('cases.moreActions'), buttons });
  };

  headerActions.push({ icon: 'ellipsis-horizontal', onPress: openMore });

  return headerActions;
}

export default useDiscussionHeaderActions;
