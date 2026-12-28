import { APISessionCache, APIStatus, callAPI, ImageUploader } from '@api';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useUploadErrorMessage from '@src/hooks/useUploadErrorMessage';
import type { ProfileEditActionsArgs, ProfileFieldErrors } from './types';
import type { APITypes } from '@api';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// A well-formed address is refused when another account holds it.
const isRejectedEmail = (error: unknown) =>
  Boolean(error && typeof error === 'object' && 'email' in error);

function useProfileEditActions({
  router,
  refreshCurrentUser,
  name,
  email,
  hospital,
  specialization,
  yearsOfExperience,
  bio,
  setErrors,
  onSaveRejected,
  setSaving,
  pendingPhoto,
  setPendingPhoto,
  setPhotoUploading,
  setPhotoUploadProgress,
}: ProfileEditActionsArgs) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const uploadErrorMessage = useUploadErrorMessage();
  const { showModal } = useModal();
  const modals = contentGroup('profile.edit.modals');

  const showUploadFailed = (error?: unknown) => {
    showModal({
      title: content('common.uploadFailedTitle'),
      message: uploadErrorMessage(error),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const uploadPhoto = async (asset: APITypes.Images.PickedImage) => {
    try {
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
        showUploadFailed();
        return false;
      }
      return true;
    } catch (error) {
      setPhotoUploading(false);
      setPhotoUploadProgress(0);
      showUploadFailed(error);
      return false;
    }
  };

  const handleSave = async () => {
    const errors: ProfileFieldErrors = {};
    if (!name.trim()) errors.name = modals.enterName;
    else if (name.trim().split(/\s+/).length < 2)
      errors.name = modals.enterFullName;
    if (!email.trim()) errors.email = modals.enterEmail;
    else if (!EMAIL_PATTERN.test(email.trim()))
      errors.email = modals.invalidEmail;
    if (!hospital.trim()) errors.hospital = modals.enterHospital;
    setErrors(errors);
    if (Object.keys(errors).length > 0) {
      onSaveRejected();
      return;
    }

    setSaving(true);
    const [firstName, ...restName] = name.trim().split(/\s+/);
    const lastName = restName.join(' ');
    const result = await callAPI('user$updateProfile', {
      params: undefined,
      body: {
        firstName,
        lastName,
        email: email.trim(),
        hospital: hospital.trim(),
        specialization,
        yearsOfExperience: Number(yearsOfExperience) || 0,
        bio: bio.trim(),
      },
    });

    if (result.status !== APIStatus.success || !result.value) {
      setSaving(false);
      if (isRejectedEmail(result.error)) {
        setErrors({ email: modals.emailTaken });
        onSaveRejected();
        return;
      }
      showModal({
        title: modals.profileUpdateFailed,
        message: modals.profileUpdateFailedMessage,
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    // Profile screens would otherwise mount with the values from before the save.
    APISessionCache.invalidateSessionCache('user$getUserById');
    if (pendingPhoto && !(await uploadPhoto(pendingPhoto))) {
      setSaving(false);
      return;
    }
    await refreshCurrentUser();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  // The photo is only held here until Save, so leaving the screen discards it.
  const holdPhoto = (asset: APITypes.Images.PickedImage) => {
    try {
      ImageUploader.validateUploadSize('avatar', asset.size);
      setPendingPhoto(asset);
    } catch (error) {
      showUploadFailed(error);
    }
  };

  const handleChangePhoto = () => {
    void (async () => {
      try {
        const asset = await ImageUploader.pickImageFromLibrary();
        if (asset) holdPhoto(asset);
      } catch (error) {
        showUploadFailed(error);
      }
    })();
  };

  const dropPhoto = (assets: APITypes.Images.PickedImage[]) => {
    if (assets.length === 0) return;
    const [asset] = assets;
    if (asset.mimeType.startsWith('image/')) holdPhoto(asset);
    else showUploadFailed(new Error(content('common.imagesOnly')));
  };

  return { handleSave, handleChangePhoto, dropPhoto };
}

export default useProfileEditActions;
