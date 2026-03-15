import { useRouter } from 'expo-router';
import { Share } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import type { APITypes } from '@api';

type UsePhysicianProfileActionsParams = {
  physician: APITypes.User.User | null;
};

function usePhysicianProfileActions({
  physician,
}: UsePhysicianProfileActionsParams) {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const handleMoreOptions = () => {
    if (!physician) return;

    const options = contentGroup('physician.options');
    const shareProfile = contentGroup('physician.shareProfile');
    const reportUser = contentGroup('physician.reportUser');
    const blockUser = contentGroup('physician.blockUser');
    const reasons = contentGroup('physician.reportUser.reasons');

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
                  physician.specialization,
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
          onPress: () =>
            showModal({
              title: reportUser.title,
              message: reportUser.message,
              icon: 'flag',
              iconColor: colors.warning,
              buttons: [
                { text: reasons.inappropriateContent },
                { text: reasons.spam },
                { text: reasons.fakeProfile },
                {
                  text: reasons.other,
                  onPress: () =>
                    showModal({
                      title: reportUser.submitted.title,
                      message: reportUser.submitted.message,
                      icon: 'checkmark-circle',
                      iconColor: colors.success,
                      buttons: [{ text: content('common.ok'), primary: true }],
                    }),
                },
                { text: content('common.cancel'), style: 'cancel' },
              ],
            }),
        },
        {
          text: options.blockUser,
          style: 'destructive',
          onPress: () =>
            showModal({
              title: blockUser.title,
              message: blockUser.message(physician.name),
              icon: 'ban',
              iconColor: colors.error,
              buttons: [
                { text: content('common.cancel'), style: 'cancel' },
                {
                  text: blockUser.block,
                  style: 'destructive',
                  onPress: () =>
                    showModal({
                      title: blockUser.blocked.title,
                      message: blockUser.blocked.message(physician.name),
                      icon: 'checkmark-circle',
                      iconColor: colors.success,
                      buttons: [{ text: content('common.ok'), primary: true }],
                    }),
                },
              ],
            }),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleMessage = () => {
    if (!physician) return;
    router.push(`/chat/new-${physician.id}`);
  };

  return { handleMoreOptions, handleMessage };
}

export default usePhysicianProfileActions;
