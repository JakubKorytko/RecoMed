import React, { createContext, useContext, useState } from 'react';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, ImageUploader } from '@api';
import useProfileEditLabels from '#app/ProfileEdit/Context/useProfileEditLabels';
import type { ProfileEditContextValue } from '#app/ProfileEdit/Context/types';
import type { APITypes } from '@api';

const ProfileEditContext = createContext<ProfileEditContextValue | null>(null);

function ProfileEditProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentUser, refreshCurrentUser } = useDataBank();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const [name, setName] = useState(currentUser?.name ?? 'Unnamed User');
  const [email, setEmail] = useState(currentUser?.email ?? 'No email');
  const [hospital, setHospital] = useState(
    currentUser?.hospital ?? 'No hospital',
  );
  const [specialization, setSpecialization] =
    useState<APITypes.User.Specialization>(
      currentUser?.specialization ?? 'internal',
    );
  const [yearsOfExperience, setYearsOfExperience] = useState(
    String(currentUser?.yearsOfExperience ?? 0),
  );
  const [bio, setBio] = useState(currentUser?.bio ?? 'No bio');
  const [credentials, setCredentials] = useState(
    currentUser?.credentials.join(', ') ?? 'No credentials',
  );
  const [saving, setSaving] = useState(false);
  const [showSpecPicker, setShowSpecPicker] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoUploadProgress, setPhotoUploadProgress] = useState(0);

  const modals = contentGroup('profile.edit.modals');
  const specializations = contentGroup(
    'profile.edit.specializations',
  ) as Record<APITypes.User.Specialization, string>;

  const labels = useProfileEditLabels();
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

    setSaving(true);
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
    setSaving(false);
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
                if (!result || result.status !== 'ok') {
                  throw new Error('Avatar upload failed');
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

  if (!currentUser) {
    router.replace('/');
    return null;
  }

  const value: ProfileEditContextValue = {
    labels,
    modals,
    specializations,
    insetsBottom: insets.bottom,
    currentUser,
    form: {
      name,
      email,
      hospital,
      specialization,
      yearsOfExperience,
      bio,
      credentials,
    },
    ui: {
      saving,
      showSpecPicker,
      photoUploading,
      photoUploadProgress,
    },
    actions: {
      setName,
      setEmail,
      setHospital,
      setSpecialization,
      setYearsOfExperience,
      setBio,
      setCredentials,
      toggleSpecPicker: () => setShowSpecPicker((prev) => !prev),
      handleChangePhoto,
      handleUpdateVerification,
      handleSave,
      handleBack: () => router.back(),
    },
  };

  return (
    <ProfileEditContext.Provider value={value}>
      {children}
    </ProfileEditContext.Provider>
  );
}

function useProfileEdit() {
  const context = useContext(ProfileEditContext);
  if (!context) {
    throw new Error('useProfileEdit must be used within ProfileEditProvider');
  }
  return context;
}

export { ProfileEditProvider, useProfileEdit };
