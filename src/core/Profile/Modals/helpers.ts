import type { Language } from "@src/types/misc";
import type { ModalConfig } from "@src/context/ModalContext";
import type { ThemeColors } from "@src/theme/colors";

const createNotificationModal = (value: boolean, colors: ThemeColors) => ({
  title: value ? "Notifications Enabled" : "Notifications Disabled",
  message: value
    ? "You will receive push notifications for updates."
    : "You will no longer receive push notifications.",
  icon: value ? ("notifications" as const) : ("notifications-off" as const),
  iconColor: value ? colors.success : colors.neutral[400],
  buttons: [{ text: "OK", primary: true }],
});

const createDarkModeModal = (isDarkMode: boolean, colors: ThemeColors) => ({
  title: "Theme Updated",
  message: `${!isDarkMode ? "Dark" : "Light"} mode has been enabled. The app theme has been updated.`,
  icon: !isDarkMode ? ("moon" as const) : ("sunny" as const),
  iconColor: colors.primary[500],
  buttons: [{ text: "OK", primary: true }],
});

const createSelectedLanguageModal = (lang: Language, colors: ThemeColors) => ({
  title: "Language Updated",
  message: `Language has been set to ${lang}.`,
  icon: "language" as const,
  iconColor: colors.success,
  buttons: [{ text: "OK", primary: true }],
});

const createSignedOutModal = (colors: ThemeColors) => ({
  title: "Signed Out",
  message: "You have been signed out successfully.",
  icon: "checkmark-circle" as const,
  iconColor: colors.success,
  buttons: [{ text: "OK", primary: true }],
});

const createDocumentsSubmittedModal = (colors: ThemeColors) => ({
  title: "Documents Submitted",
  message:
    "Your documents have been submitted for review. You will be notified once verified.",
  icon: "checkmark-circle" as const,
  iconColor: colors.success,
  buttons: [{ text: "OK", primary: true }],
});

const createPhotoUpdatedModal = (colors: ThemeColors) => ({
  title: "Photo Updated",
  message: "Your profile photo has been updated successfully.",
  icon: "checkmark-circle" as const,
  iconColor: colors.success,
  buttons: [{ text: "OK", primary: true }],
});

const createUpdateVerificationModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
) => ({
  title: "Update Verification",
  message: "Upload new verification documents to update your credentials.",
  icon: "document-text" as const,
  buttons: [
    {
      text: "Upload Documents",
      primary: true,
      onPress: () => showModal(createDocumentsSubmittedModal(colors)),
    },
    { text: "Cancel", style: "cancel" as const },
  ],
});

const createHandlePhotoUploadModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
) => ({
  title: "Change Profile Photo",
  message: "Choose how you want to update your photo",
  icon: "camera" as const,
  buttons: [
    {
      text: "Take Photo",
      onPress: () => showModal(createPhotoUpdatedModal(colors)),
    },
    {
      text: "Choose from Library",
      primary: true,
      onPress: () => showModal(createPhotoUpdatedModal(colors)),
    },
    { text: "Remove Photo", style: "destructive" as const },
    { text: "Cancel", style: "cancel" as const },
  ],
});

const createHandleVerificationModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
) => ({
  title: "Verification Status",
  message:
    "Your physician credentials have been verified.\n\nVerified on: March 15, 2021\nCredentials: MD, FACC, FSCAI\nInstitution: Massachusetts General Hospital",
  icon: "shield-checkmark" as const,
  iconColor: colors.success,
  buttons: [
    {
      text: "Update Documents",
      onPress: () =>
        showModal(createUpdateVerificationModal(showModal, colors)),
    },
    { text: "OK", primary: true },
  ],
});

const createSignOutModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
) => ({
  title: "Sign Out",
  message: "Are you sure you want to sign out?",
  icon: "log-out" as const,
  iconColor: colors.error,
  buttons: [
    { text: "Cancel", style: "cancel" as const },
    {
      text: "Sign Out",
      style: "destructive" as const,
      onPress: () => {
        showModal(createSignedOutModal(colors));
      },
    },
  ],
});

export {
  createNotificationModal,
  createDarkModeModal,
  createSelectedLanguageModal,
  createSignedOutModal,
  createDocumentsSubmittedModal,
  createPhotoUpdatedModal,
  createUpdateVerificationModal,
  createHandlePhotoUploadModal,
  createHandleVerificationModal,
  createSignOutModal,
};
