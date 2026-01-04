import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@src/theme/colors";
import { useTheme } from "@src/context/ThemeContext";
import Header from "@components/Header";
import Typography from "@src/theme/typography";
import Sizes from "@src/theme/sizes";
import Card from "@components/Card";
import { useContent } from "@src/context/ContentContext";
import type { ThemeColors } from "@src/theme/colors";

interface TermsSectionProps {
  number: string;
  title: string;
  content: string;
  colors: ThemeColors;
}

const TermsSection: React.FC<TermsSectionProps> = ({
  number,
  title,
  content,
  colors,
}) => (
  <View style={styles.termsSection}>
    <View style={styles.termsTitleRow}>
      <View
        style={[styles.termsNumber, { backgroundColor: colors.primary[500] }]}
      >
        <Text style={styles.termsNumberText}>{number}</Text>
      </View>
      <Text style={[styles.termsTitle, { color: colors.text.primary }]}>
        {title}
      </Text>
    </View>
    <Text style={[styles.termsContent, { color: colors.text.secondary }]}>
      {content}
    </Text>
  </View>
);

function TermsOfServiceScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Terms of Service" showBack onBack={() => router.back()} />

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
            Effective: December 1, 2024
          </Text>
        </View>

        {/* Introduction */}
        <Card
          style={[
            styles.introCard,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <Text style={[styles.introTitle, { color: colors.text.primary }]}>
            Welcome to RecoMed
          </Text>
          <Text style={[styles.introText, { color: colors.text.secondary }]}>
            By accessing or using RecoMed, you agree to be bound by these Terms
            of Service. Please read them carefully before using our platform.
          </Text>
        </Card>

        {/* Important Notice */}
        <Card
          style={[
            styles.warningCard,
            {
              backgroundColor: colors.warning + "10",
              borderColor: colors.warning + "30",
            },
          ]}
        >
          <View style={styles.warningHeader}>
            <Ionicons name="warning" size={20} color={colors.warning} />
            <Text style={[styles.warningTitle, { color: colors.warning }]}>
              Important Notice
            </Text>
          </View>
          <Text style={[styles.warningText, { color: colors.text.secondary }]}>
            RecoMed is a collaboration tool for healthcare professionals. It is
            NOT intended to replace professional medical judgment. All clinical
            decisions remain the responsibility of the treating physician.
          </Text>
        </Card>

        <Card
          style={[
            styles.termsCard,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <TermsSection
            number="1"
            title="Eligibility"
            colors={colors}
            content={content("termsOfService.toUseRecoMed")}
          />

          <TermsSection
            number="2"
            title="Account Responsibilities"
            colors={colors}
            content={`You are responsible for:

• Maintaining the confidentiality of your account
• All activities that occur under your account
• Notifying us immediately of unauthorized access
• Keeping your professional information current
• Using a strong, unique password

You may not share your account credentials or allow others to access your account.`}
          />

          <TermsSection
            number="3"
            title="Professional Conduct"
            colors={colors}
            content={`When using RecoMed, you agree to:

• Maintain professional and respectful communication
• Provide accurate and evidence-based information
• Respect patient confidentiality at all times
• Never share identifiable patient information
• Report inaccurate or harmful content
• Comply with all applicable medical regulations
• Acknowledge limitations of remote consultations`}
          />

          <TermsSection
            number="4"
            title="Patient Privacy & HIPAA"
            colors={colors}
            content={`You must comply with HIPAA and all applicable privacy laws:

• Never share Protected Health Information (PHI)
• De-identify all patient information in cases
• Use case studies for educational purposes only
• Obtain proper consent when required
• Report any suspected privacy breaches

Violation of patient privacy may result in immediate termination and legal action.`}
          />

          <TermsSection
            number="5"
            title="Content Guidelines"
            colors={colors}
            content={`Content you share must:

• Be accurate and evidence-based
• Not infringe on intellectual property rights
• Not contain spam or promotional material
• Not include malicious or harmful content
• Comply with professional medical standards

We reserve the right to remove content that violates these guidelines.`}
          />

          <TermsSection
            number="6"
            title="Intellectual Property"
            colors={colors}
            content={`• RecoMed owns all platform content and technology
• You retain rights to content you create
• You grant us license to display your content
• You may not copy or reproduce platform features
• Trademarks and logos are protected

Content shared on RecoMed may be used for platform improvement and research (anonymized).`}
          />

          <TermsSection
            number="7"
            title="Limitation of Liability"
            colors={colors}
            content={`RecoMed is provided "as is" without warranties:

• We do not guarantee accuracy of user content
• We are not liable for clinical decisions
• We are not responsible for third-party content
• Our liability is limited to the fullest extent by law
• We do not provide medical advice or diagnosis

You use RecoMed at your own professional discretion.`}
          />

          <TermsSection
            number="8"
            title="Termination"
            colors={colors}
            content={`We may terminate or suspend your account for:

• Violation of these Terms
• Unprofessional conduct
• False credential information
• Privacy or security breaches
• Extended periods of inactivity

You may delete your account at any time through Settings.`}
          />

          <TermsSection
            number="9"
            title="Changes to Terms"
            colors={colors}
            content={`We may update these Terms at any time:

• We will notify you of material changes
• Continued use constitutes acceptance
• You may terminate if you disagree with changes
• Previous versions available upon request

We encourage you to review these Terms periodically.`}
          />
        </Card>

        {/* Agreement */}
        <Card
          style={[
            styles.agreementCard,
            {
              backgroundColor: colors.success + "10",
              borderColor: colors.success + "30",
            },
          ]}
        >
          <Ionicons name="checkmark-circle" size={32} color={colors.success} />
          <Text
            style={[styles.agreementText, { color: colors.text.secondary }]}
          >
            By using RecoMed, you acknowledge that you have read, understood,
            and agree to be bound by these Terms of Service.
          </Text>
        </Card>

        {/* Contact */}
        <View style={styles.contactSection}>
          <Text style={[styles.contactTitle, { color: colors.text.tertiary }]}>
            Questions about these terms?
          </Text>
          <Text style={[styles.contactLink, { color: colors.primary[500] }]}>
            legal@recomed.com
          </Text>
        </View>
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
    marginBottom: Sizes.spacing.md,
  },
  introTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  warningCard: {
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.warning + "10",
    borderColor: Colors.warning + "30",
    borderWidth: 1,
  },
  warningHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  warningTitle: {
    ...Typography.title.sm,
    color: Colors.warning,
  },
  warningText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  termsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  termsSection: {
    marginBottom: Sizes.spacing.xl,
  },
  termsTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Sizes.spacing.md,
  },
  termsNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    marginRight: Sizes.spacing.md,
  },
  termsNumberText: {
    ...Typography.label.md,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  termsTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    flex: 1,
  },
  termsContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
    marginLeft: 40,
  },
  agreementCard: {
    alignItems: "center",
    backgroundColor: Colors.success + "10",
    borderColor: Colors.success + "30",
    borderWidth: 1,
  },
  agreementText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    textAlign: "center",
    marginTop: Sizes.spacing.md,
    lineHeight: 22,
  },
  contactSection: {
    alignItems: "center",
    marginTop: Sizes.spacing.lg,
  },
  contactTitle: {
    ...Typography.body.md,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.xs,
  },
  contactLink: {
    ...Typography.label.lg,
    color: Colors.primary[500],
  },
});

export default TermsOfServiceScreen;
