import React, { createContext, useContext, useState } from 'react';
import { useAPI } from '@api';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useProfileEditLabels from '#app/ProfileEdit/Context/useProfileEditLabels';
import useOnChange from '@src/hooks/useOnChange';
import useProfileEditActions from './useProfileEditActions';
import type {
  ProfileEditContextValue,
  ProfileEditProviderProps,
} from '#app/ProfileEdit/Context/types';
import type { APITypes } from '@api';

const ProfileEditContext = createContext<ProfileEditContextValue | null>(null);

function ProfileEditProvider({ children }: ProfileEditProviderProps) {
  const router = useAppRouter();
  const { currentUser, refreshCurrentUser } = useDataBank();
  const { content, contentGroup } = useContent();
  const { value: profileUser } = useAPI('user$getUserById', {
    userId: currentUser?.id.toString(),
    weak: true,
  });

  const [name, setName] = useState(
    currentUser?.name ?? content('profile.edit.unnamedUser'),
  );
  const [email, setEmail] = useState(
    currentUser?.email ?? content('profile.edit.noEmail'),
  );
  const [hospital, setHospital] = useState(
    currentUser?.hospital ?? content('profile.edit.noHospital'),
  );
  const [specialization, setSpecialization] =
    useState<APITypes.User.Specialization>(
      currentUser?.specialization ?? 'internal',
    );
  const [yearsOfExperience, setYearsOfExperience] = useState('0');
  const [bio, setBio] = useState(content('profile.edit.noBio'));
  const [credentials, setCredentials] = useState(
    content('profile.edit.noCredentials'),
  );

  useOnChange([profileUser], () => {
    if (!profileUser) {
      return;
    }
    setName(profileUser.name);
    setEmail(profileUser.email);
    setHospital(profileUser.hospital);
    setSpecialization(profileUser.specialization);
    setYearsOfExperience(String(profileUser.yearsOfExperience));
    setBio(profileUser.bio);
    setCredentials(
      profileUser.credentials.length
        ? profileUser.credentials.join(', ')
        : content('profile.edit.noCredentials'),
    );
  });
  const [saving] = useState(false);
  const [showSpecPicker, setShowSpecPicker] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoUploadProgress, setPhotoUploadProgress] = useState(0);

  const modals = contentGroup('profile.edit.modals');
  const specializations = contentGroup('profile.edit.specializations');

  const labels = useProfileEditLabels();
  const { handleSave, handleChangePhoto, handleUpdateVerification } =
    useProfileEditActions({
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
    });
  if (!currentUser) {
    router.replace('/');
    return null;
  }

  const value: ProfileEditContextValue = {
    labels,
    modals,
    specializations,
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
