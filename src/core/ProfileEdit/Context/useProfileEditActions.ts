import { APIStatus, callAPI, ImageUploader } from '@api';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import type { ProfileEditActionsArgs } from './types';

function useProfileEditActions({
  router,
  refreshCurrentUser,
  name,
  email,
  hospital,
  specialization,
  yearsOfExperience,
  bio,
  setPhotoUploading,
  setPhotoUploadProgress,
}: ProfileEditActionsArgs) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { showModal } = useModal();
  const modals = contentGroup('profile.edit.modals');

  const handleSave = async () => {
    if (!name.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: modals.enterName,
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!email.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: modals.enterEmail,
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!hospital.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: modals.enterHospital,
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    const [firstName, ...restName] = name.trim().split(' ');
    const lastName = restName.join(' ').trim();
    const result = await callAPI('user$updateProfile', {
      params: undefined,
      body: {
        firstName,
        lastName: lastName || firstName,
        email: email.trim(),
        hospital: hospital.trim(),
        specialization,
        yearsOfExperience: Number(yearsOfExperience) || 0,
        bio: bio.trim(),
      },
    });

    if (result.status !== APIStatus.success || !result.value) {
      showModal({
        title: modals.profileUpdateFailed,
        message: modals.profileUpdateFailedMessage,
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    showModal({
      title: modals.profileUpdated,
      message: modals.profileUpdatedMessage,
      icon: 'checkmark-circle',
      iconColor: colors.success,
      buttons: [
        {
          text: content('common.ok'),
          onPress: () => {
            void refreshCurrentUser();
            router.back();
          },
          primary: true,
        },
      ],
    });
  };

  const handleChangePhoto = () => {
    showModal({
      title: modals.changePhoto,
      message: modals.changePhotoMessage,
      icon: 'camera',
      buttons: [
        {
          text: content('common.chooseFromLibrary'),
          primary: true,
          onPress: () => {
            void (async () => {
              try {
                const asset = await ImageUploader.pickImageFromLibrary();
                if (!asset) return;
                ImageUploader.validateUploadSize('avatar', asset.size);
                setPhotoUploading(true);
                setPhotoUploadProgress(0);
                const result = await ImageUploader.upload(
                  'avatar',
                  { asset },
                  (progress) => setPhotoUploadProgress(progress),
                );
                setPhotoUploading(false);
                setPhotoUploadProgress(1);
                if (result.status !== 'ok') {
                  showModal({
                    title: content('common.uploadFailedTitle'),
                    message: content('common.uploadFailedMessage'),
                    icon: 'alert-circle-outline',
                    iconColor: colors.error,
                    buttons: [{ text: content('common.ok'), primary: true }],
                  });
                  return;
                }
                showModal({
                  title: modals.photoUpdated,
                  message: modals.photoUpdatedMessage,
                  icon: 'checkmark-circle',
                  iconColor: colors.success,
                  buttons: [
                    {
                      text: content('common.ok'),
                      primary: true,
                      onPress: () => {
                        void refreshCurrentUser();
                        router.back();
                      },
                    },
                  ],
                });
              } catch (error) {
                setPhotoUploading(false);
                setPhotoUploadProgress(0);
                showModal({
                  title: content('common.uploadFailedTitle'),
                  message:
                    error instanceof Error
                      ? error.message
                      : content('common.uploadFailedMessage'),
                  icon: 'alert-circle-outline',
                  iconColor: colors.error,
                  buttons: [{ text: content('common.ok'), primary: true }],
                });
              }
            })();
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleUpdateVerification = () => {
    showModal({
      title: modals.updateVerification,
      message: content('common.comingSoonMessage'),
      icon: 'document-text',
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  return { handleSave, handleChangePhoto, handleUpdateVerification };
}

export default useProfileEditActions;
