import React from 'react';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import AboutSection from '#app/ProfileEdit/AboutSection';
import BasicInfoSection from '#app/ProfileEdit/BasicInfoSection';
import ProfileEditLayout from '#app/ProfileEdit/Layout';
import ProfessionalInfoSection from '#app/ProfileEdit/ProfessionalInfoSection';
import ProfilePhoto from '#app/ProfileEdit/ProfilePhoto';
import VerificationBanner from '#app/ProfileEdit/VerificationBanner';
import { ProfileEditProvider } from '#app/ProfileEdit/Context';

function EditProfileScreen() {
  const { isWide } = useResponsiveLayout();

  return (
    <ProfileEditProvider>
      <ProfileEditLayout showWideSaveAction={isWide}>
        <ProfilePhoto />
        <BasicInfoSection />
        <ProfessionalInfoSection />
        <AboutSection />
        <VerificationBanner />
      </ProfileEditLayout>
    </ProfileEditProvider>
  );
}

export default EditProfileScreen;
