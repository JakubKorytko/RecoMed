import { Share } from 'react-native';
import useSpecialty from '@src/utils/useSpecialty';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import getConversationRoute from '#app/Messages/getConversationRoute';
import { APIStatus, callAPI } from '@api';
import type { UsePhysicianProfileActionsParams } from '#app/PhysicianProfile/types';
import type { APIResult } from '@api';

function readErrorCode<T extends APIResult<never>>(result: T) {
  const { error } = result;
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return '';
  }
  return String(error.code);
}

function usePhysicianProfileActions({
  physician,
  isBlocked,
  onToggleBlock,
  onReport,
}: UsePhysicianProfileActionsParams) {
  const { specialtyLabel } = useSpecialty();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();
  const { isWide } = useResponsiveLayout();

  const handleMoreOptions = () => {
    if (!physician) return;

    const options = contentGroup('physician.options');
    const shareProfile = contentGroup('physician.shareProfile');
    const blockUser = contentGroup('physician.blockUser');

    showModal({
      title: options.title,
      message: options.message,
      icon: 'ellipsis-horizontal',
      buttons: [
        {
          text: options.shareProfile,
          onPress: () => {
            try {
              void Share.share({
                title: physician.name,
                message: shareProfile.shareMessage(
                  physician.name,
                  specialtyLabel(physician.specialization),
                  physician.hospital,
                ),
              });
            } catch (_) {
              showModal({
                title: shareProfile.title,
                message: shareProfile.message,
                icon: 'link',
                iconColor: colors.success,
                buttons: [{ text: content('common.ok'), primary: true }],
              });
            }
          },
        },
        {
          text: options.reportUser,
          onPress: onReport,
        },
        {
          text: isBlocked
            ? content('physician.blockUser.unblock')
            : options.blockUser,
          style: 'destructive',
          onPress: () => {
            showModal({
              title: isBlocked
                ? content('physician.blockUser.unblockTitle')
                : blockUser.title,
              message: isBlocked
                ? content('physician.blockUser.unblockMessage', physician.name)
                : blockUser.message(physician.name),
              icon: 'ban',
              iconColor: colors.error,
              buttons: [
                { text: content('common.cancel'), style: 'cancel' },
                {
                  text: isBlocked
                    ? content('physician.blockUser.unblock')
                    : blockUser.block,
                  style: 'destructive',
                  onPress: () => {
                    void onToggleBlock();
                  },
                },
              ],
            });
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleMessage = async () => {
    if (!physician) return;
    const result = await callAPI('messages$startConversation', {
      params: undefined,
      body: { userId: physician.id.toString() },
    });
    if (result.status === APIStatus.success && result.value?.id) {
      router.push(getConversationRoute(result.value.id, isWide));
      return;
    }
    const code = readErrorCode(result);
    if (code === 'conversation_blocked') {
      showModal({
        title: content('physician.blockUser.blocked.title'),
        message: content('physician.blockUser.cannotMessage'),
        icon: 'ban',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (code === 'messages_disabled') {
      showModal({
        title: content('physician.messagesOff.title'),
        message: content('physician.messagesOff.message'),
        icon: 'chatbubble-ellipses-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.actionFailedTitle'),
      message: content('common.actionFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  return { handleMoreOptions, handleMessage };
}

export default usePhysicianProfileActions;
