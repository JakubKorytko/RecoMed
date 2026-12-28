import React, { createContext, useContext, useState } from 'react';
import { APIStatus, useAPI } from '@api';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useProfileEditLabels from '#app/ProfileEdit/Context/useProfileEditLabels';
import useOnChange from '@src/hooks/useOnChange';
import useProfileEditActions from './useProfileEditActions';
import type {
  ProfileEditContextValue,
  ProfileEditProviderProps,
  ProfileFieldErrors,
} from '#app/ProfileEdit/Context/types';
import type { APITypes } from '@api';

const ProfileEditContext = createContext<ProfileEditContextValue | null>(null);

function ProfileEditProvider({ children }: ProfileEditProviderProps) {
  const router = useAppRouter();
  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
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
  const [bio, setBio] = useState('');
  const [credentials, setCredentials] = useState('');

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
    setCredentials(profileUser.credentials.join(', '));
  });
  const [errors, setErrors] = useState<ProfileFieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [pendingPhoto, setPendingPhoto] =
    useState<APITypes.Images.PickedImage | null>(null);
  const [showSpecPicker, setShowSpecPicker] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [rejectedSaves, setRejectedSaves] = useState(0);
  const [photoUploadProgress, setPhotoUploadProgress] = useState(0);

  // Typing in a field drops its own error so the message does not linger.
  const clearing =
    (field: keyof ProfileFieldErrors, setter: (value: string) => void) =>
    (value: string) => {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setter(value);
    };

  const modals = contentGroup('profile.edit.modals');
  const specializations = contentGroup('profile.edit.specializations');

  const labels = useProfileEditLabels();
  const { handleSave, handleChangePhoto, dropPhoto } = useProfileEditActions({
    router,
    refreshCurrentUser,
    name,
    email,
    hospital,
    specialization,
    yearsOfExperience,
    bio,
    setErrors,
    onSaveRejected: () => setRejectedSaves((count) => count + 1),
    setSaving,
    pendingPhoto,
    setPendingPhoto,
    setPhotoUploading,
    setPhotoUploadProgress,
  });
  if (!currentUser) {
    // A cold load starts without the user, so only a finished load means signed out.
    const isLoading =
      currentUserStatus === APIStatus.loading ||
      currentUserStatus === APIStatus.idle;
    if (!isLoading) router.replace('/');
    return null;
  }

  const value: ProfileEditContextValue = {
    labels,
    modals,
    specializations,
    currentUser,
    photoUri: pendingPhoto?.uri ?? currentUser.avatar ?? undefined,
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
      errors,
      rejectedSaves,
      saving,
      showSpecPicker,
      photoUploading,
      photoUploadProgress,
    },
    actions: {
      setName: clearing('name', setName),
      setEmail: clearing('email', setEmail),
      setHospital: clearing('hospital', setHospital),
      setSpecialization,
      setYearsOfExperience,
      setBio,
      setCredentials,
      toggleSpecPicker: () => setShowSpecPicker((prev) => !prev),
      handleChangePhoto,
      dropPhoto,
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
