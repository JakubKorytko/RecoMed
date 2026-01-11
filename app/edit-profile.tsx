import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '@components/Avatar';
import FormField from '@components/FormField';
import Header from '@components/Header';
import Button from '@components/Button';
import InfoBanner from '@components/InfoBanner';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useContent } from '@src/context/ContentContext';
import type { APITypes } from '@api';

function EditProfileScreen() {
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

  if (!currentUser) {
    router.replace('/');
    return null;
  }

  const modals = contentGroup('profile.edit.modals');
  const specializations = contentGroup('profile.edit.specializations');

  const handleSave = async () => {
    if (!name?.trim()) {
      showModal({
        title: content('common.missingInformation'),
        message: modals.enterName,
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    if (!email?.trim()) {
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

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={content('profile.edit.title')}
        showBack
        onBack={() => router.back()}
      />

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
              {content('profile.edit.changeProfilePhoto')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Basic Information */}
        <View style={styles.section}>
          <SectionTitle title={content('profile.edit.basicInformation')} />
          <FormField
            label={content('profile.edit.fullName')}
            required
            placeholder={content('profile.edit.enterFullName')}
            value={name}
            onChangeText={setName}
          />
          <FormField
            label={content('profile.edit.email')}
            required
            placeholder={content('profile.edit.enterEmail')}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Professional Information */}
        <View style={styles.section}>
          <SectionTitle
            title={content('profile.edit.professionalInformation')}
          />
          <FormField
            label={content('profile.edit.hospitalInstitution')}
            required
            placeholder={content('profile.edit.enterHospital')}
            value={hospital}
            onChangeText={setHospital}
          />

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text.primary }]}>
              {content('profile.edit.specializationRequired')}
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
                {specializations[specialization] ||
                  content('profile.edit.selectSpecialization')}
              </Text>
              <Ionicons
                name={showSpecPicker ? 'chevron-up' : 'chevron-down'}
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
                {Object.keys(specializations).map((specKey) => {
                  const key = specKey as APITypes.User.Specialization;
                  return (
                    <TouchableOpacity
                      key={key}
                      style={[
                        styles.specOption,
                        { borderBottomColor: colors.border.default },
                        specialization === key && {
                          backgroundColor: colors.primary[500] + '15',
                        },
                      ]}
                      onPress={() => {
                        setSpecialization(key);
                        setShowSpecPicker(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.specOptionText,
                          { color: colors.text.secondary },
                          specialization === key && {
                            color: colors.primary[500],
                            fontWeight: '600',
                          },
                        ]}
                      >
                        {specializations[key]}
                      </Text>
                      {specialization === key && (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color={colors.primary[500]}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>

          <FormField
            label={content('profile.edit.yearsOfExperience')}
            placeholder={content('profile.edit.years')}
            value={yearsOfExperience}
            onChangeText={setYearsOfExperience}
            keyboardType="numeric"
            maxLength={2}
            containerStyle={{ width: 120 }}
          />

          <FormField
            label={content('profile.edit.credentials')}
            placeholder={content('profile.edit.enterCredentials')}
            value={credentials}
            onChangeText={setCredentials}
            hint={content('profile.edit.credentialsHint')}
          />
        </View>

        {/* About */}
        <View style={styles.section}>
          <SectionTitle title={content('profile.about')} />
          <FormField
            label={content('profile.edit.bio')}
            placeholder={content('profile.edit.writeBio')}
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            maxLength={500}
            showCharCount
            hint={content('profile.edit.bioHint')}
          />
        </View>

        {/* Verification Status */}
        <InfoBanner
          variant="success"
          title={content('profile.edit.verifiedPhysician')}
          message={content('profile.edit.credentialsVerified')}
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
                {content('common.update')}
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
          title={
            saving
              ? content('common.saving')
              : content('profile.edit.saveChanges')
          }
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
    alignItems: 'center',
    marginBottom: Sizes.spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Sizes.spacing.md,
  },
  changePhotoButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    overflow: 'hidden',
  },
  specOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  specOptionText: {
    ...Typography.body.md,
  },
  verificationLink: {
    flexDirection: 'row',
    alignItems: 'center',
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
