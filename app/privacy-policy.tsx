import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useTheme } from "@src/context/ThemeContext";
import Header from "@components/Header";
import Card from "@components/Card";

interface PolicySectionProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  content: string;
  color?: string;
}

const PolicySection: React.FC<PolicySectionProps> = ({
  icon,
  title,
  content,
  color,
}) => {
  const { colors } = useTheme();
  const iconColor = color || colors.primary[500];

  return (
    <Card
      style={[
        styles.policyCard,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <View style={styles.policyHeader}>
        <View
          style={[styles.policyIcon, { backgroundColor: iconColor + "20" }]}
        >
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
        <Text style={[styles.policyTitle, { color: colors.text.primary }]}>
          {title}
        </Text>
      </View>
      <Text style={[styles.policyContent, { color: colors.text.secondary }]}>
        {content}
      </Text>
    </Card>
  );
};

function PrivacyPolicyScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Privacy Policy" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Last Updated */}
        <View style={styles.lastUpdated}>
          <Ionicons
            name="time-outline"
            size={16}
            color={colors.text.tertiary}
          />
          <Text
            style={[styles.lastUpdatedText, { color: colors.text.tertiary }]}
          >
            Last updated: December 1, 2024
          </Text>
        </View>

        {/* Introduction */}
        <Card
          style={[
            styles.introCard,
            {
              backgroundColor: colors.primary[500] + "10",
              borderColor: colors.primary[500] + "30",
            },
          ]}
        >
          <Text style={[styles.introText, { color: colors.text.secondary }]}>
            RecoMed ({'"we," "our," or "us"'}) is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our medical
            collaboration platform.
          </Text>
        </Card>

        <PolicySection
          icon="finger-print-outline"
          title="Information We Collect"
          color={colors.primary[500]}
          content={`We collect information you provide directly:

• Account information (name, email, credentials)
• Professional details (hospital, specialization, experience)
• Content you create (cases, discussions, comments)
• Messages with other physicians
• Profile photos and preferences

We automatically collect:
• Device information and identifiers
• Log data and usage statistics
• Location data (with your permission)`}
        />

        <PolicySection
          icon="construct-outline"
          title="How We Use Your Information"
          color={colors.info}
          content={`We use your information to:

• Provide and maintain our services
• Facilitate collaboration between physicians
• Verify professional credentials
• Send notifications about activity
• Improve our platform and features
• Ensure platform security and prevent fraud
• Comply with legal obligations
• Communicate important updates`}
        />

        <PolicySection
          icon="share-social-outline"
          title="Information Sharing"
          color={colors.warning}
          content={`We may share information with:

• Other verified physicians (based on your privacy settings)
• Service providers who assist our operations
• Legal authorities when required by law
• Research institutions (anonymized data only)

We NEVER:
• Sell your personal information
• Share patient data with third parties
• Use your data for advertising`}
        />

        <PolicySection
          icon="shield-checkmark-outline"
          title="Data Security"
          color={colors.success}
          content={`We implement robust security measures:

• End-to-end encryption for messages
• AES-256 encryption for data at rest
• HIPAA-compliant infrastructure
• Regular security audits and penetration testing
• Multi-factor authentication support
• Automatic session timeouts
• Secure data centers with 24/7 monitoring`}
        />

        <PolicySection
          icon="person-outline"
          title="Your Rights"
          color={colors.specializations.neurology}
          content={`You have the right to:

• Access your personal data
• Correct inaccurate information
• Delete your account and data
• Export your data in portable format
• Opt-out of non-essential communications
• Restrict processing of your data
• Object to automated decision-making

To exercise these rights, visit Settings > Privacy & Security or contact our support team.`}
        />

        <PolicySection
          icon="globe-outline"
          title="Data Retention"
          color={colors.specializations.oncology}
          content={`We retain your data for:

• Active accounts: As long as your account exists
• Deleted accounts: Up to 30 days for recovery
• Legal requirements: As required by applicable laws
• Anonymized data: May be retained indefinitely for research

You can request immediate deletion by contacting support.`}
        />

        <PolicySection
          icon="notifications-outline"
          title="Updates to This Policy"
          color={colors.text.secondary}
          content={`We may update this Privacy Policy from time to time. We will notify you of any material changes by:

• Posting the new policy on this page
• Sending an email notification
• Displaying an in-app notification

Your continued use of RecoMed after changes constitutes acceptance of the updated policy.`}
        />

        {/* Contact */}
        <Card
          style={[
            styles.contactCard,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <View style={styles.contactHeader}>
            <Ionicons
              name="mail-outline"
              size={24}
              color={colors.primary[500]}
            />
            <Text style={[styles.contactTitle, { color: colors.text.primary }]}>
              Questions?
            </Text>
          </View>
          <Text style={[styles.contactText, { color: colors.text.secondary }]}>
            If you have any questions about this Privacy Policy, please contact
            us:
          </Text>
          <View style={styles.contactInfo}>
            <Text style={[styles.contactLink, { color: colors.primary[500] }]}>
              privacy@recomed.com
            </Text>
            <Text
              style={[styles.contactAddress, { color: colors.text.tertiary }]}
            >
              RecoMed Inc.{"\n"}
              123 Medical Center Drive{"\n"}
              San Francisco, CA 94102
            </Text>
          </View>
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
  lastUpdated: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  lastUpdatedText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  introCard: {
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.primary[500] + "10",
    borderColor: Colors.primary[500] + "30",
    borderWidth: 1,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  policyCard: {
    marginBottom: Sizes.spacing.md,
  },
  policyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Sizes.spacing.md,
  },
  policyIcon: {
    width: 36,
    height: 36,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Sizes.spacing.md,
  },
  policyTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  policyContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  contactCard: {
    marginTop: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
  },
  contactHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  contactTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  contactText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.md,
  },
  contactInfo: {
    gap: Sizes.spacing.sm,
  },
  contactLink: {
    ...Typography.body.md,
    color: Colors.primary[500],
  },
  contactAddress: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    lineHeight: 20,
  },
});

export default PrivacyPolicyScreen;
