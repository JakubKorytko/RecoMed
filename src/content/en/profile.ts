import { merge, squash } from '@src/content/helpers';
import { formatDateAndTime } from '@src/utils/formatters';
import values from '@src/values';
import meta from './meta';
import type { APITypes } from '@api';

const { _ } = squash;

const profile = {
  title: 'Profile',
  about: 'About',
  years: (count: number) => `${count} years`,
  stats: {
    cases: 'Cases',
    discussions: 'Discussions',
    likes: 'Likes',
    reputation: 'Reputation',
  },
  sections: {
    account: 'Account',
    preferences: 'Preferences',
    support: 'Support',
  },
  blockedUsersEmpty: {
    title: 'No blocked users',
    message:
      'People you block will show up here. You can unblock them at any time.',
  },
  menuItems: {
    editProfile: 'Edit Profile',
    verification: 'Verification',
    privacyAndSecurity: 'Privacy & Security',
    blockedUsers: 'Blocked Users',
    changePassword: 'Change Password',
    deleteAccount: 'Delete Account',
    dataProtectionInfo: 'Data Protection Info',
    notifications: 'Notifications',
    darkMode: 'Dark Mode',
    language: 'Language',
    helpCenter: 'Help Center',
    moderationPanel: 'Moderation Panel',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    aboutRecoMed: `About ${values.appName}`,
    signOut: 'Sign Out',
  },
  verified: 'Verified ✓',
  version: `v${values.version}`,
  footer: `${values.appName} © ${values.copyrightYear} • Clinician Collaboration Platform`,
  modals: {
    notificationsEnabled: 'Notifications Enabled',
    notificationsEnabledMessage:
      'You will receive push notifications for updates.',
    notificationsDisabled: 'Notifications Disabled',
    notificationsDisabledMessage:
      'You will no longer receive push notifications.',
    themeUpdated: 'Theme Updated',
    themeUpdatedMessage: (isDarkMode: boolean) =>
      `${!isDarkMode ? 'Dark' : 'Light'} mode has been enabled. The app theme has been updated.`,
    languageUpdated: 'Language Updated',
    languageUpdatedMessage: (lang: string) =>
      `Language has been set to ${lang}.`,
    signedOut: 'Signed Out',
    signedOutMessage: 'You have been signed out successfully.',
    documentsSubmitted: 'Documents Submitted',
    documentsSubmittedMessage: merge(
      'Your documents have been submitted for review. You will be notified once verified.',
    ),
    photoUpdated: 'Photo Updated',
    photoUpdatedMessage: 'Your profile photo has been updated successfully.',
    updateVerification: 'Update Verification',
    updateVerificationMessage:
      'Upload new verification documents to update your credentials.',
    uploadDocuments: 'Upload Documents',
    changeProfilePhoto: 'Change Profile Photo',
    changeProfilePhotoMessage: 'Choose how you want to update your photo',
    takePhoto: 'Take Photo',
    chooseFromLibrary: 'Choose from Library',
    removePhoto: 'Remove Photo',
    verificationStatus: 'Verification Status',
    verificationStatusMessage: ({
      date,
      credentials,
      institution,
    }: APITypes.User.VerificationStatus) =>
      squash(
        'Your physician credentials have been verified.',
        _,
        `Verified on: ${formatDateAndTime(date, 'date', meta.locale)}`,
        `Credentials: ${credentials}`,
        `Institution: ${institution}`,
      ),
    updateDocuments: 'Update Documents',
    signOut: 'Sign Out',
    signOutMessage: 'Are you sure you want to sign out?',
  },
  languageSelection: {
    selectLanguage: 'Select Language',
  },
  completionGate: {
    title: 'Complete your profile to continue',
    description:
      'You need to complete required profile details before using core app features.',
    signOut: 'Sign Out',
  },
  edit: {
    title: 'Edit Profile',
    changeProfilePhoto: 'Change Profile Photo',
    basicInformation: 'Basic Information',
    unnamedUser: 'Unnamed User',
    fullName: 'Full Name',
    enterFullName: 'Enter your full name',
    email: 'Email',
    noEmail: 'No email',
    enterEmail: 'Enter your email',
    professionalInformation: 'Professional Information',
    hospitalInstitution: 'Hospital/Institution',
    noHospital: 'No hospital',
    enterHospital: 'Enter your hospital or institution',
    specialization: 'Specialization',
    specializationRequired: 'Specialization *',
    selectSpecialization: 'Select specialization',
    yearsOfExperience: 'Years of Experience',
    years: 'Years',
    credentials: 'Credentials',
    noCredentials: 'No credentials',
    enterCredentials: 'Enter your credentials',
    credentialsHint: 'Separate with commas (e.g., MD, FACC, PhD)',
    bio: 'Bio',
    noBio: 'No bio',
    writeBio: 'Write a brief bio...',
    bioHint: 'Tell other physicians about yourself',
    verifiedPhysician: 'Verified Physician',
    credentialsVerified: 'Your credentials have been verified',
    update: 'Update',
    saving: 'Saving...',
    saveChanges: 'Save Changes',
    modals: {
      enterName: 'Please enter your name.',
      enterEmail: 'Please enter your email.',
      enterHospital: 'Please enter your hospital/institution.',
      profileUpdateFailed: 'Update Failed',
      profileUpdateFailedMessage:
        'We could not update your profile. Please try again.',
      profileUpdated: 'Profile Updated',
      profileUpdatedMessage: 'Your profile has been updated successfully.',
      changePhoto: 'Change Photo',
      changePhotoMessage: 'Choose how you want to update your photo',
      photoUpdated: 'Photo Updated',
      photoUpdatedMessage: 'Your profile photo has been updated successfully.',
      updateVerification: 'Update Verification',
      updateVerificationMessage:
        'Upload new verification documents to update your credentials.',
      uploadMedicalLicense: 'Upload Medical License',
      uploadBoardCertification: 'Upload Board Certification',
      uploadOtherDocument: 'Upload Other Document',
      documentSubmitted: 'Document Submitted',
      medicalLicenseSubmitted:
        'Your medical license has been submitted for review.',
      boardCertificationSubmitted:
        'Your board certification has been submitted for review.',
      documentSubmittedMessage: 'Your document has been submitted for review.',
    },
    specializations: {
      cardiology: 'Cardiology',
      neurology: 'Neurology',
      oncology: 'Oncology',
      pediatrics: 'Pediatrics',
      radiology: 'Radiology',
      surgery: 'Surgery',
      emergency: 'Emergency Medicine',
      internal: 'Internal Medicine',
      dermatology: 'Dermatology',
      psychiatry: 'Psychiatry',
      orthopedics: 'Orthopedics',
      gastroenterology: 'Gastroenterology',
      none: 'None',
    },
  },
} as const;

export default profile;
