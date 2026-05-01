import React from 'react';
import AboutSection from '#app/ProfileEdit/AboutSection';
import BasicInfoSection from '#app/ProfileEdit/BasicInfoSection';
import ProfileEditLayout from '#app/ProfileEdit/Layout';
import ProfessionalInfoSection from '#app/ProfileEdit/ProfessionalInfoSection';
import ProfilePhoto from '#app/ProfileEdit/ProfilePhoto';
import VerificationBanner from '#app/ProfileEdit/VerificationBanner';
import { shouldShowVerificationSection } from '@src/utils/featureFlags';
import { ProfileEditProvider } from '#app/ProfileEdit/Context';

function EditProfileScreen() {
  const showExtendedProfile = shouldShowVerificationSection();

  return (
    <ProfileEditProvider>
      <ProfileEditLayout>
        <ProfilePhoto />
        <BasicInfoSection />
        <ProfessionalInfoSection />
        <AboutSection />
        {showExtendedProfile ? <VerificationBanner /> : null}
      </ProfileEditLayout>
    </ProfileEditProvider>
  );
}

export default EditProfileScreen;
