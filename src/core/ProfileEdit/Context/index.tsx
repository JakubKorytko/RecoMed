import React, { createContext, useContext, useState } from 'react';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import useProfileEditLabels from '#app/ProfileEdit/Context/useProfileEditLabels';
import type { ProfileEditContextValue } from '#app/ProfileEdit/Context/types';
import type { APITypes } from '@api';

const ProfileEditContext = createContext<ProfileEditContextValue | null>(null);

function ProfileEditProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentUser } = useDataBank();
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
    await new Promise((resolve) => setTimeout(resolve, 1500));

    showModal({
      title: modals.profileUpdated,
      message: modals.profileUpdatedMessage,
      icon: 'checkmark-circle',
      iconColor: colors.success,
      buttons: [
        {
          text: content('common.ok'),
          onPress: () => router.back(),
          primary: true,
        },
      ],
    });

    setSaving(false);
  };

  const handleChangePhoto = () => {
    showModal({
      title: modals.changePhoto,
      message: modals.changePhotoMessage,
      icon: 'camera',
      buttons: [
        {
          text: content('common.takePhoto'),
          onPress: () =>
            showModal({
              title: modals.photoUpdated,
              message: modals.photoUpdatedMessage,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        {
          text: content('common.chooseFromLibrary'),
          primary: true,
          onPress: () =>
            showModal({
              title: modals.photoUpdated,
              message: modals.photoUpdatedMessage,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        { text: content('common.removePhoto'), style: 'destructive' },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleUpdateVerification = () => {
    showModal({
      title: modals.updateVerification,
      message: modals.updateVerificationMessage,
      icon: 'document-text',
      buttons: [
        {
          text: modals.uploadMedicalLicense,
          onPress: () =>
            showModal({
              title: modals.documentSubmitted,
              message: modals.medicalLicenseSubmitted,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        {
          text: modals.uploadBoardCertification,
          onPress: () =>
            showModal({
              title: modals.documentSubmitted,
              message: modals.boardCertificationSubmitted,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        {
          text: modals.uploadOtherDocument,
          onPress: () =>
            showModal({
              title: modals.documentSubmitted,
              message: modals.documentSubmittedMessage,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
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
