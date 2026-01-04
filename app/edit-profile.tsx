import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Avatar from "@components/Avatar";
import FormField from "@components/FormField";
import Header from "@components/Header";
import Button from "@components/Button";
import InfoBanner from "@components/InfoBanner";
import SectionTitle from "@components/SectionTitle";
import { useTheme } from "@src/context/ThemeContext";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";
import { useDataBank } from "@src/context/DataBankContext";
import type { Specialization } from "@src/types/user";

const SPECIALIZATIONS: { key: Specialization; label: string }[] = [
  { key: "cardiology", label: "Cardiology" },
  { key: "neurology", label: "Neurology" },
  { key: "oncology", label: "Oncology" },
  { key: "pediatrics", label: "Pediatrics" },
  { key: "radiology", label: "Radiology" },
  { key: "surgery", label: "Surgery" },
  { key: "emergency", label: "Emergency Medicine" },
  { key: "internal", label: "Internal Medicine" },
  { key: "dermatology", label: "Dermatology" },
  { key: "psychiatry", label: "Psychiatry" },
  { key: "orthopedics", label: "Orthopedics" },
  { key: "gastroenterology", label: "Gastroenterology" },
];

function EditProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { showModal } = useModal();

  const [name, setName] = useState(currentUser?.name ?? "Unnamed User");
  const [email, setEmail] = useState(currentUser?.email ?? "No email");
  const [hospital, setHospital] = useState(
    currentUser?.hospital ?? "No hospital",
  );
  const [specialization, setSpecialization] = useState<Specialization>(
    currentUser?.specialization ?? "internal",
  );
  const [yearsOfExperience, setYearsOfExperience] = useState(
    String(currentUser?.yearsOfExperience ?? 0),
  );
  const [bio, setBio] = useState(currentUser?.bio ?? "No bio");
  const [credentials, setCredentials] = useState(
    currentUser?.credentials.join(", ") ?? "No credentials",
  );

  const [saving, setSaving] = useState(false);
  const [showSpecPicker, setShowSpecPicker] = useState(false);

  if (!currentUser) {
    router.replace("/");
    return null;
  }

  const handleSave = async () => {
    if (!name?.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter your name.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    if (!email?.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter your email.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    if (!hospital.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter your hospital/institution.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }

    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    showModal({
      title: "Profile Updated",
      message: "Your profile has been updated successfully.",
      icon: "checkmark-circle",
      iconColor: colors.success,
      buttons: [{ text: "OK", onPress: () => router.back(), primary: true }],
    });

    setSaving(false);
  };

  const handleChangePhoto = () => {
    showModal({
      title: "Change Photo",
      message: "Choose how you want to update your photo",
      icon: "camera",
      buttons: [
        {
          text: "Take Photo",
          onPress: () =>
            showModal({
              title: "Photo Updated",
              message: "Your profile photo has been updated successfully.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        {
          text: "Choose from Library",
          primary: true,
          onPress: () =>
            showModal({
              title: "Photo Updated",
              message: "Your profile photo has been updated successfully.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        { text: "Remove Photo", style: "destructive" },
        { text: "Cancel", style: "cancel" },
      ],
    });
  };

  const handleUpdateVerification = () => {
    showModal({
      title: "Update Verification",
      message: "Upload new verification documents to update your credentials.",
      icon: "document-text",
      buttons: [
        {
          text: "Upload Medical License",
          onPress: () =>
            showModal({
              title: "Document Submitted",
              message: "Your medical license has been submitted for review.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        {
          text: "Upload Board Certification",
          onPress: () =>
            showModal({
              title: "Document Submitted",
              message:
                "Your board certification has been submitted for review.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        {
          text: "Upload Other Document",
          onPress: () =>
            showModal({
              title: "Document Submitted",
              message: "Your document has been submitted for review.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        { text: "Cancel", style: "cancel" },
      ],
    });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header title="Edit Profile" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Profile Photo */}
        <View style={styles.photoSection}>
          <View style={styles.avatarContainer}>
            <Avatar name={name} uri={currentUser.avatar} size="xl" />
            <TouchableOpacity
              style={[
                styles.changePhotoButton,
                {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.background.primary,
                },
              ]}
              onPress={handleChangePhoto}
            >
              <Ionicons name="camera" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={handleChangePhoto}>
            <Text
              style={[styles.changePhotoText, { color: colors.primary[500] }]}
            >
              Change Profile Photo
            </Text>
          </TouchableOpacity>
        </View>

        {/* Basic Information */}
        <View style={styles.section}>
          <SectionTitle title="Basic Information" />
          <FormField
            label="Full Name"
            required
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
          />
          <FormField
            label="Email"
            required
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Professional Information */}
        <View style={styles.section}>
          <SectionTitle title="Professional Information" />
          <FormField
            label="Hospital/Institution"
            required
            placeholder="Enter your hospital or institution"
            value={hospital}
            onChangeText={setHospital}
          />

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              Specialization *
            </Text>
            <TouchableOpacity
              style={[
                styles.selectButton,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => setShowSpecPicker(!showSpecPicker)}
            >
              <Text
                style={[
                  styles.selectButtonText,
                  { color: colors.text.primary },
                ]}
              >
                {SPECIALIZATIONS.find((s) => s.key === specialization)?.label ||
                  "Select specialization"}
              </Text>
              <Ionicons
                name={showSpecPicker ? "chevron-up" : "chevron-down"}
                size={20}
                color={colors.neutral[400]}
              />
            </TouchableOpacity>

            {showSpecPicker && (
              <View
                style={[
                  styles.specPicker,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                ]}
              >
                {SPECIALIZATIONS.map((spec) => (
                  <TouchableOpacity
                    key={spec.key}
                    style={[
                      styles.specOption,
                      { borderBottomColor: colors.border.default },
                      specialization === spec.key && {
                        backgroundColor: colors.primary[500] + "15",
                      },
                    ]}
                    onPress={() => {
                      setSpecialization(spec.key);
                      setShowSpecPicker(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.specOptionText,
                        { color: colors.text.secondary },
                        specialization === spec.key && {
                          color: colors.primary[500],
                          fontWeight: "600",
                        },
                      ]}
                    >
                      {spec.label}
                    </Text>
                    {specialization === spec.key && (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={colors.primary[500]}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <FormField
            label="Years of Experience"
            placeholder="Years"
            value={yearsOfExperience}
            onChangeText={setYearsOfExperience}
            keyboardType="numeric"
            maxLength={2}
            containerStyle={{ width: 120 }}
          />

          <FormField
            label="Credentials"
            placeholder="Enter your credentials"
            value={credentials}
            onChangeText={setCredentials}
            hint="Separate with commas (e.g., MD, FACC, PhD)"
          />
        </View>

        {/* About */}
        <View style={styles.section}>
          <SectionTitle title="About" />
          <FormField
            label="Bio"
            placeholder="Write a brief bio..."
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            maxLength={500}
            showCharCount
            hint="Tell other physicians about yourself"
          />
        </View>

        {/* Verification Status */}
        <InfoBanner
          variant="success"
          title="Verified Physician"
          message="Your credentials have been verified"
          icon="shield-checkmark"
          rightElement={
            <TouchableOpacity
              style={styles.verificationLink}
              onPress={handleUpdateVerification}
            >
              <Text
                style={[
                  styles.verificationLinkText,
                  { color: colors.primary[500] },
                ]}
              >
                Update
              </Text>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={colors.primary[500]}
              />
            </TouchableOpacity>
          }
        />
      </ScrollView>

      {/* Save Button */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: insets.bottom + Sizes.spacing.md,
            backgroundColor: colors.background.secondary,
            borderTopColor: colors.border.default,
          },
        ]}
      >
        <Button
          title={saving ? "Saving..." : "Save Changes"}
          onPress={() => {
            void handleSave();
          }}
          loading={saving}
          fullWidth
          size="lg"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
  photoSection: {
    alignItems: "center",
    marginBottom: Sizes.spacing.xl,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: Sizes.spacing.md,
  },
  changePhotoButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
  },
  changePhotoText: {
    ...Typography.label.md,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  inputGroup: {
    marginBottom: Sizes.spacing.lg,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  selectButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
  },
  selectButtonText: {
    ...Typography.body.md,
  },
  specPicker: {
    borderRadius: Sizes.borderRadius.md,
    marginTop: Sizes.spacing.sm,
    borderWidth: 1,
    maxHeight: 200,
    overflow: "hidden",
  },
  specOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  specOptionText: {
    ...Typography.body.md,
  },
  verificationLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  verificationLinkText: {
    ...Typography.label.md,
  },
  footer: {
    padding: Sizes.spacing.lg,
    borderTopWidth: 1,
  },
});

export default EditProfileScreen;
