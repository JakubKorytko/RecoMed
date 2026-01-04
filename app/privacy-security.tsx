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
import Card from "@components/Card";
import Header from "@components/Header";
import { useTheme } from "@src/context/ThemeContext";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";

interface SettingItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  description?: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
  color?: string;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  label,
  description,
  value,
  onPress,
  showArrow = true,
  rightElement,
  color,
}) => {
  const { colors } = useTheme();
  const itemColor = color || colors.text.primary;

  return (
    <TouchableOpacity
      style={[styles.settingItem, { borderBottomColor: colors.border.default }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !rightElement}
    >
      <View style={[styles.settingIcon, { backgroundColor: itemColor + "15" }]}>
        <Ionicons name={icon} size={20} color={itemColor} />
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingLabel, { color: itemColor }]}>{label}</Text>
        {description && (
          <Text
            style={[styles.settingDescription, { color: colors.text.tertiary }]}
          >
            {description}
          </Text>
        )}
        {value && (
          <Text style={[styles.settingValue, { color: colors.text.secondary }]}>
            {value}
          </Text>
        )}
      </View>
      {rightElement}
      {showArrow && !rightElement && onPress && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.neutral[500]}
        />
      )}
    </TouchableOpacity>
  );
};

function PrivacySecurityScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  const { showModal } = useModal();

  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowMessages, setAllowMessages] = useState(true);
  const [showActivity, setShowActivity] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleChangePassword = () => {
    showModal({
      title: "Change Password",
      message: "A password reset link will be sent to your email address.",
      icon: "key-outline",
      buttons: [
        { text: "Cancel", style: "cancel" },
        {
          text: "Send Link",
          primary: true,
          onPress: () =>
            showModal({
              title: "Email Sent",
              message: "Check your inbox for the password reset link.",
              icon: "mail-outline",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
      ],
    });
  };

  const handleActiveSessions = () => {
    showModal({
      title: "Active Sessions",
      message:
        "You are currently logged in on:\n\n📱 iPhone 15 Pro\n    Current session\n    San Francisco, CA\n\n💻 MacBook Pro\n    Last active: 2 hours ago\n    San Francisco, CA",
      icon: "laptop-outline",
      buttons: [
        { text: "OK" },
        {
          text: "Sign Out All",
          style: "destructive",
          onPress: () =>
            showModal({
              title: "Sessions Ended",
              message: "All other sessions have been signed out.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
      ],
    });
  };

  const handleDeleteAccount = () => {
    showModal({
      title: "Delete Account",
      message:
        "This action cannot be undone. All your data will be permanently deleted including:\n\n• Your profile\n• All cases and discussions\n• Messages and comments\n• Reputation and contributions",
      icon: "warning",
      iconColor: colors.error,
      buttons: [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete Account",
          style: "destructive",
          onPress: () =>
            showModal({
              title: "Confirmation Required",
              message:
                "Please contact support@recomed.com to complete account deletion.",
              icon: "mail-outline",
              buttons: [{ text: "OK", primary: true }],
            }),
        },
      ],
    });
  };

  const handleToggle = (
    setting: string,
    value: boolean,
    setter: (v: boolean) => void,
  ) => {
    setter(value);
    showModal({
      title: "Setting Updated",
      message: `${setting} has been ${value ? "enabled" : "disabled"}.`,
      icon: value ? "checkmark-circle" : "close-circle",
      iconColor: value ? colors.success : colors.neutral[400],
      buttons: [{ text: "OK", primary: true }],
    });
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Privacy & Security"
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Privacy Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            Privacy
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="eye-outline"
              label="Show Online Status"
              description="Let others see when you're online"
              showArrow={false}
              rightElement={
                <Switch
                  value={showOnlineStatus}
                  onValueChange={(v) =>
                    handleToggle(
                      "Online status visibility",
                      v,
                      setShowOnlineStatus,
                    )
                  }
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
            <SettingItem
              icon="chatbubble-ellipses-outline"
              label="Allow Messages"
              description="Receive direct messages from any physician"
              showArrow={false}
              rightElement={
                <Switch
                  value={allowMessages}
                  onValueChange={(v) =>
                    handleToggle("Direct messages", v, setAllowMessages)
                  }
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
            <SettingItem
              icon="pulse-outline"
              label="Show Activity"
              description="Display your cases and discussions publicly"
              showArrow={false}
              rightElement={
                <Switch
                  value={showActivity}
                  onValueChange={(v) =>
                    handleToggle("Public activity", v, setShowActivity)
                  }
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
          </Card>
        </View>

        {/* Security Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            Security
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="key-outline"
              label="Change Password"
              description="Update your account password"
              onPress={handleChangePassword}
            />
            <SettingItem
              icon="finger-print-outline"
              label="Biometric Login"
              description="Use Face ID or fingerprint to sign in"
              showArrow={false}
              rightElement={
                <Switch
                  value={biometricEnabled}
                  onValueChange={(v) =>
                    handleToggle("Biometric login", v, setBiometricEnabled)
                  }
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
            <SettingItem
              icon="phone-portrait-outline"
              label="Two-Factor Authentication"
              description="Extra security for your account"
              showArrow={false}
              rightElement={
                <Switch
                  value={twoFactorEnabled}
                  onValueChange={(v) =>
                    handleToggle(
                      "Two-factor authentication",
                      v,
                      setTwoFactorEnabled,
                    )
                  }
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
            <SettingItem
              icon="laptop-outline"
              label="Active Sessions"
              description="Manage devices where you're signed in"
              value="2 devices"
              onPress={handleActiveSessions}
            />
          </Card>
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.secondary }]}>
            Data Management
          </Text>
          <Card style={styles.sectionCard}>
            <SettingItem
              icon="trash-outline"
              label="Delete Account"
              description="Permanently delete your account and all data"
              onPress={handleDeleteAccount}
              color={colors.error}
            />
          </Card>
        </View>

        {/* Info Card */}
        <Card
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.success + "10",
              borderColor: colors.success + "30",
            },
          ]}
        >
          <View style={styles.infoHeader}>
            <Ionicons
              name="shield-checkmark"
              size={24}
              color={colors.success}
            />
            <Text style={[styles.infoTitle, { color: colors.success }]}>
              Your Data is Protected
            </Text>
          </View>
          <Text style={[styles.infoText, { color: colors.text.secondary }]}>
            RecoMed uses industry-standard encryption and security practices to
            protect your data. We are HIPAA compliant and never sell your
            personal information.
          </Text>
        </Card>
      </ScrollView>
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
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.label.lg,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  sectionCard: {
    padding: 0,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Sizes.spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    ...Typography.body.lg,
  },
  settingDescription: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  settingValue: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: Colors.success + "10",
    borderColor: Colors.success + "30",
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  infoTitle: {
    ...Typography.title.sm,
    color: Colors.success,
  },
  infoText: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
});

export default PrivacySecurityScreen;
