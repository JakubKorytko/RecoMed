import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Avatar from "@components/Avatar";
import Card from "@components/Card";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import { useTheme } from "@src/context/ThemeContext";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";
import MenuItem from "#app/Profile/MenuItem";
import {
  createDarkModeModal,
  createHandlePhotoUploadModal,
  createHandleVerificationModal,
  createNotificationModal,
  createSelectedLanguageModal,
  createSignOutModal,
} from "#app/Profile/Modals/helpers";
import LanguageSelectionModal from "#app/Profile/Modals/LanguageSelectionModal";
import { useDataBank } from "@src/context/DataBankContext";
import { useWeakAPI } from "@api";
import { useContent } from "@src/context/ContentContext";
import values from "@src/values";
import type { Language } from "@src/content/types";

function ProfileScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { changeLanguage } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [stats] = useWeakAPI("stats$getUserStats", null, currentUser?.id);

  const handleNotificationsToggle = (value: boolean) => {
    setNotificationsEnabled(value);
    showModal(createNotificationModal(value, colors));
  };

  const handleDarkModeToggle = () => {
    toggleDarkMode();
    showModal(createDarkModeModal(isDarkMode, colors));
  };

  const handleLanguageSelect = () => {
    setLanguageModalVisible(true);
  };

  const selectLanguage = (lang: Language) => {
    setSelectedLanguage(lang);
    changeLanguage(lang);
    setLanguageModalVisible(false);
    showModal(createSelectedLanguageModal(values.languages[lang], colors));
  };

  const handlePhotoUpload = () => {
    showModal(createHandlePhotoUploadModal(showModal, colors));
  };

  const handleVerification = () => {
    showModal(createHandleVerificationModal(showModal, colors));
  };

  const handleSignOut = () => {
    showModal(createSignOutModal(showModal, colors));
  };

  const handleEditBio = () => {
    router.push("/edit-profile");
  };

  const handleEditAvatar = () => {
    handlePhotoUpload();
  };

  if (!currentUser || !stats) {
    return <LoadingSpinner fullScreen message="Loading profile..." />;
  }

  const specColor =
    colors.specializations[currentUser.specialization] || colors.primary[500];

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Profile"
        rightAction={{
          icon: "notifications-outline",
          onPress: () => router.push("/notifications"),
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Avatar
              name={currentUser.name}
              uri={currentUser.avatar}
              size="xl"
              isOnline
              showStatus
            />
            <TouchableOpacity
              style={[
                styles.editAvatarButton,
                {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.background.primary,
                },
              ]}
              onPress={handleEditAvatar}
            >
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={[styles.userName, { color: colors.text.primary }]}>
            {currentUser.name}
          </Text>

          <View style={styles.credentialsRow}>
            {currentUser.credentials.map((cred, index) => (
              <View
                key={index}
                style={[
                  styles.credentialBadge,
                  { backgroundColor: colors.background.tertiary },
                ]}
              >
                <Text
                  style={[
                    styles.credentialText,
                    { color: colors.text.secondary },
                  ]}
                >
                  {cred}
                </Text>
              </View>
            ))}
          </View>

          <View
            style={[
              styles.specializationBadge,
              { backgroundColor: specColor + "20" },
            ]}
          >
            <View
              style={[styles.specializationDot, { backgroundColor: specColor }]}
            />
            <Text style={[styles.specializationText, { color: specColor }]}>
              {currentUser.specialization.charAt(0).toUpperCase() +
                currentUser.specialization.slice(1)}
            </Text>
            <Text
              style={[styles.experienceText, { color: colors.text.tertiary }]}
            >
              {currentUser.yearsOfExperience} years
            </Text>
          </View>

          <View style={styles.hospitalRow}>
            <Ionicons name="medical" size={14} color={colors.neutral[400]} />
            <Text
              style={[styles.hospitalText, { color: colors.text.secondary }]}
            >
              {currentUser.hospital}
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View
          style={[
            styles.statsContainer,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text.primary }]}>
              {stats.casesContributed}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Cases
            </Text>
          </View>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text.primary }]}>
              {stats.discussionsStarted}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Discussions
            </Text>
          </View>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text.primary }]}>
              {stats.totalLikes}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Likes
            </Text>
          </View>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <View style={styles.reputationRow}>
              <Ionicons name="star" size={14} color={colors.warning} />
              <Text style={[styles.statValue, { color: colors.text.primary }]}>
                {stats.reputation.toLocaleString()}
              </Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Reputation
            </Text>
          </View>
        </View>

        {/* Bio */}
        <Card
          style={{
            ...styles.bioCard,
            backgroundColor: colors.background.secondary,
          }}
        >
          <View style={styles.bioHeader}>
            <Text style={[styles.bioTitle, { color: colors.text.primary }]}>
              About
            </Text>
            <TouchableOpacity onPress={handleEditBio}>
              <Ionicons
                name="create-outline"
                size={18}
                color={colors.primary[500]}
              />
            </TouchableOpacity>
          </View>
          <Text style={[styles.bioText, { color: colors.text.secondary }]}>
            {currentUser.bio}
          </Text>
        </Card>

        {/* Menu Sections */}
        <View style={styles.menuSection}>
          <Text
            style={[styles.menuSectionTitle, { color: colors.text.tertiary }]}
          >
            Account
          </Text>
          <Card style={styles.menuCard}>
            <MenuItem
              icon="person-outline"
              label="Edit Profile"
              onPress={() => router.push("/edit-profile")}
            />
            <MenuItem
              icon="shield-checkmark-outline"
              label="Verification"
              value="Verified ✓"
              onPress={handleVerification}
            />
            <MenuItem
              icon="lock-closed-outline"
              label="Privacy & Security"
              onPress={() => router.push("/privacy-security")}
            />
          </Card>
        </View>

        <View style={styles.menuSection}>
          <Text
            style={[styles.menuSectionTitle, { color: colors.text.tertiary }]}
          >
            Preferences
          </Text>
          <Card style={styles.menuCard}>
            <MenuItem
              icon="notifications-outline"
              label="Notifications"
              onPress={() => {}}
              showArrow={false}
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={handleNotificationsToggle}
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <MenuItem
              icon="moon-outline"
              label="Dark Mode"
              onPress={handleDarkModeToggle}
              showArrow={false}
              rightElement={
                <Switch
                  value={isDarkMode}
                  onValueChange={handleDarkModeToggle}
                  trackColor={{
                    false: colors.neutral[400],
                    true: colors.primary[500],
                  }}
                  thumbColor={
                    isDarkMode ? colors.text.primary : colors.neutral[50]
                  }
                />
              }
            />
            <MenuItem
              icon="language-outline"
              label="Language"
              value={values.languages[selectedLanguage]}
              onPress={handleLanguageSelect}
            />
          </Card>
        </View>

        <View style={styles.menuSection}>
          <Text
            style={[styles.menuSectionTitle, { color: colors.text.tertiary }]}
          >
            Support
          </Text>
          <Card style={styles.menuCard}>
            <MenuItem
              icon="help-circle-outline"
              label="Help Center"
              onPress={() => router.push("/help-center")}
            />
            <MenuItem
              icon="document-text-outline"
              label="Terms of Service"
              onPress={() => router.push("/terms-of-service")}
            />
            <MenuItem
              icon="shield-outline"
              label="Privacy Policy"
              onPress={() => router.push("/privacy-policy")}
            />
            <MenuItem
              icon="information-circle-outline"
              label="About RecoMed"
              value="v1.0.0"
              onPress={() => router.push("/about")}
            />
          </Card>
        </View>

        <View style={styles.menuSection}>
          <Card style={styles.menuCard}>
            <MenuItem
              icon="log-out-outline"
              label="Sign Out"
              onPress={handleSignOut}
              showArrow={false}
              color={colors.error}
            />
          </Card>
        </View>

        <Text style={[styles.footer, { color: colors.text.tertiary }]}>
          RecoMed © 2024 • Clinician Collaboration Platform
        </Text>
      </ScrollView>

      {/* Language Selection Modal */}
      <LanguageSelectionModal
        onClose={() => setLanguageModalVisible(false)}
        selectedLanguage={selectedLanguage}
        visible={languageModalVisible}
        onSelect={selectLanguage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  profileHeader: {
    alignItems: "center",
    paddingVertical: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: Sizes.spacing.lg,
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: Colors.background.primary,
  },
  userName: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  credentialsRow: {
    flexDirection: "row",
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.md,
  },
  credentialBadge: {
    backgroundColor: Colors.neutral[800],
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  credentialText: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
  },
  specializationBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    marginBottom: Sizes.spacing.md,
  },
  specializationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Sizes.spacing.sm,
  },
  specializationText: {
    ...Typography.label.md,
    fontWeight: "600",
  },
  experienceText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginLeft: Sizes.spacing.sm,
  },
  hospitalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  hospitalText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: Colors.background.secondary,
    marginHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
  },
  statLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border.default,
  },
  reputationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  bioCard: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
  },
  bioHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Sizes.spacing.sm,
  },
  bioTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  bioText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  menuSection: {
    marginBottom: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.lg,
  },
  menuSectionTitle: {
    ...Typography.label.lg,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  menuCard: {
    padding: 0,
    overflow: "hidden",
  },
  footer: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    textAlign: "center",
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.xl,
  },
});

export default ProfileScreen;
