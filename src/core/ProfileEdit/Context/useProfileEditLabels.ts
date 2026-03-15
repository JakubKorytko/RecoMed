import { useMemo } from 'react';
import { useContent } from '@src/context/ContentContext';

function useProfileEditLabels() {
  const { content } = useContent();

  return useMemo(
    () => ({
      title: content('profile.edit.title'),
      changePhoto: content('profile.edit.changeProfilePhoto'),
      basicInfo: content('profile.edit.basicInformation'),
      fullName: content('profile.edit.fullName'),
      enterFullName: content('profile.edit.enterFullName'),
      email: content('profile.edit.email'),
      enterEmail: content('profile.edit.enterEmail'),
      professionalInfo: content('profile.edit.professionalInformation'),
      hospitalInstitution: content('profile.edit.hospitalInstitution'),
      enterHospital: content('profile.edit.enterHospital'),
      specializationRequired: content('profile.edit.specializationRequired'),
      selectSpecialization: content('profile.edit.selectSpecialization'),
      yearsOfExperience: content('profile.edit.yearsOfExperience'),
      years: content('profile.edit.years'),
      credentials: content('profile.edit.credentials'),
      enterCredentials: content('profile.edit.enterCredentials'),
      credentialsHint: content('profile.edit.credentialsHint'),
      about: content('profile.about'),
      bio: content('profile.edit.bio'),
      writeBio: content('profile.edit.writeBio'),
      bioHint: content('profile.edit.bioHint'),
      verifiedTitle: content('profile.edit.verifiedPhysician'),
      verifiedMessage: content('profile.edit.credentialsVerified'),
      save: content('profile.edit.saveChanges'),
      saving: content('common.saving'),
      update: content('common.update'),
    }),
    [content],
  );
}

export default useProfileEditLabels;
