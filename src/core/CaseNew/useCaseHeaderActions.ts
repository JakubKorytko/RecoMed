import { Share } from 'react-native';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useSavedPost from '#app/SavedPosts/useSavedPost';
import type { UseCaseHeaderActions } from '#app/CaseNew/types';
import type { HeaderAction } from '@components/Header/types';

function useCaseHeaderActions({
  id,
  caseData,
  setReportTarget,
}: UseCaseHeaderActions) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const { isWide } = useResponsiveLayout();
  const { isSaved, toggleSaved } = useSavedPost({
    targetType: 'case',
    targetId: id,
  });

  const handleShare = async () => {
    if (!caseData) return;

    try {
      await Share.share({
        title: caseData.title,
        message: content('cases.checkOutThisMedicalCase', {
          title: caseData.title,
          diagnosis: caseData.diagnosis,
        }),
      });
    } catch (_) {
      showModal({
        title: content('cases.shareCase'),
        message: content('cases.shareCaseMessage'),
        icon: 'share-outline',
        iconColor: colors.primary[500],
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
  };

  const actions: HeaderAction[] = [];
  actions.push({
    icon: isSaved ? 'bookmark' : 'bookmark-outline',
    label: content(isSaved ? 'savedPosts.unsave' : 'savedPosts.save'),
    onPress: () => {
      void toggleSaved();
    },
  });
  actions.push({
    icon: 'share-outline',
    label: content('cases.shareCase'),
    onPress: () => {
      void handleShare();
    },
  });

  // show edit/delete for owner or moderators/admins
  const canManage = Boolean(
    caseData &&
    (caseData.author.id === currentUser?.id ||
      currentUser?.role === 'admin' ||
      currentUser?.role === 'moderator'),
  );

  if (canManage) {
    actions.push({
      icon: 'create-outline',
      label: content('cases.edit'),
      onPress: () => router.push(`/case/new?id=${id}`),
    });
    actions.push({
      icon: 'trash-outline',
      label: content('cases.delete'),
      onPress: () =>
        showModal({
          title: content('cases.deleteCaseTitle'),
          message: content('cases.deleteCaseConfirm'),
          icon: 'trash-outline',
          iconColor: colors.error,
          buttons: [
            { text: content('common.cancel') },
            {
              text: content('cases.delete'),
              style: 'destructive',
              onPress: () => {
                void (async () => {
                  const result = await callAPI('cases$deleteCase', {
                    params: { caseId: id },
                    body: undefined,
                  });
                  if (result.status === APIStatus.success) {
                    APISessionCache.invalidateCaseData(id);
                    showModal({
                      title: content('cases.deleteSuccessTitle'),
                      message: content('cases.deleteSuccessMessage'),
                      icon: 'checkmark-circle-outline',
                      iconColor: colors.success,
                      buttons: [
                        {
                          text: content('common.ok'),
                          primary: true,
                          onPress: () => router.replace('/(tabs)/cases'),
                        },
                      ],
                    });
                    return;
                  }
                  showModal({
                    title: content('cases.deleteFailedTitle'),
                    message: content('cases.deleteFailedMessage'),
                    icon: 'alert-circle-outline',
                    iconColor: colors.error,
                    buttons: [{ text: content('common.ok'), primary: true }],
                  });
                })();
              },
            },
          ],
        }),
    });
  }

  if (canManage && !isWide) {
    const [edit, remove] = actions.splice(-2);
    actions.push({
      icon: 'ellipsis-horizontal',
      label: content('cases.moreActions'),
      onPress: () =>
        showModal({
          title: content('cases.moreActions'),
          buttons: [
            { text: edit.label ?? '', onPress: edit.onPress },
            {
              text: remove.label ?? '',
              style: 'destructive',
              onPress: remove.onPress,
            },
            { text: content('common.cancel'), style: 'cancel' },
          ],
        }),
    });
  }

  actions.push({
    icon: 'flag-outline',
    label: content('discussions.report'),
    onPress: () =>
      setReportTarget({
        targetType: 'case',
        targetId: Number(id),
        targetAuthorId: caseData?.author.id,
      }),
  });

  return actions;
}

export default useCaseHeaderActions;
