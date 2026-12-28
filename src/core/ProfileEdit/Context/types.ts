import type { ReactNode } from 'react';
import type { ContentPrimitiveValue } from '@src/content/types';
import type { APITypes } from '@api';

type ProfileFieldErrors = {
  name?: string;
  email?: string;
  hospital?: string;
};

type ProfileEditProviderProps = {
  children: ReactNode;
};

type ProfileEditContextValue = {
  labels: {
    title: string;
    changePhoto: string;
    basicInfo: string;
    fullName: string;
    enterFullName: string;
    email: string;
    enterEmail: string;
    professionalInfo: string;
    hospitalInstitution: string;
    enterHospital: string;
    specialization: string;
    selectSpecialization: string;
    yearsOfExperience: string;
    years: string;
    credentials: string;
    enterCredentials: string;
    credentialsHint: string;
    about: string;
    bio: string;
    writeBio: string;
    bioHint: string;
    save: string;
    saving: string;
    update: string;
  };
  modals: ContentPrimitiveValue<'profile.edit.modals'>;
  specializations: Record<APITypes.User.Specialization, string>;
  currentUser: APITypes.User.UserSession;
  photoUri?: string;
  form: {
    name: string;
    email: string;
    hospital: string;
    specialization: APITypes.User.Specialization;
    yearsOfExperience: string;
    bio: string;
    credentials: string;
  };
  ui: {
    errors: ProfileFieldErrors;
    rejectedSaves: number;
    saving: boolean;
    showSpecPicker: boolean;
    photoUploading: boolean;
    photoUploadProgress: number;
  };
  actions: {
    setName: (value: string) => void;
    setEmail: (value: string) => void;
    setHospital: (value: string) => void;
    setSpecialization: (value: APITypes.User.Specialization) => void;
    setYearsOfExperience: (value: string) => void;
    setBio: (value: string) => void;
    setCredentials: (value: string) => void;
    toggleSpecPicker: () => void;
    handleChangePhoto: () => void;
    dropPhoto: (assets: APITypes.Images.PickedImage[]) => void;
    handleSave: () => Promise<void>;
    handleBack: () => void;
  };
};

type ProfileEditActionsArgs = {
  router: {
    back: () => void;
    canGoBack: () => boolean;
    replace: (href: '/') => void;
  };
  refreshCurrentUser: () => Promise<void>;
  name: string;
  email: string;
  hospital: string;
  specialization: APITypes.User.Specialization;
  yearsOfExperience: string;
  bio: string;
  setErrors: (errors: ProfileFieldErrors) => void;
  onSaveRejected: () => void;
  setSaving: (value: boolean) => void;
  pendingPhoto: APITypes.Images.PickedImage | null;
  setPendingPhoto: (asset: APITypes.Images.PickedImage) => void;
  setPhotoUploading: (value: boolean) => void;
  setPhotoUploadProgress: (value: number) => void;
};

export type {
  ProfileEditProviderProps,
  ProfileEditContextValue,
  ProfileFieldErrors,
  ProfileEditActionsArgs,
};
