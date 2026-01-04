import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@src/context/ThemeContext";
import Header from "@components/Header";
import Card from "@components/Card";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";

interface FeatureItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  icon,
  title,
  description,
  color,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.featureItem}>
      <View style={[styles.featureIcon, { backgroundColor: color + "20" }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.featureContent}>
        <Text style={[styles.featureTitle, { color: colors.text.primary }]}>
          {title}
        </Text>
        <Text
          style={[styles.featureDescription, { color: colors.text.secondary }]}
        >
          {description}
        </Text>
      </View>
    </View>
  );
};

interface TeamMemberProps {
  name: string;
  role: string;
  avatar: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.teamMember,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View
        style={[styles.teamAvatar, { backgroundColor: colors.primary[600] }]}
      >
        <Text style={[styles.teamAvatarText, { color: "#FFFFFF" }]}>
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </Text>
      </View>
      <Text style={[styles.teamName, { color: colors.text.primary }]}>
        {name}
      </Text>
      <Text style={[styles.teamRole, { color: colors.text.tertiary }]}>
        {role}
      </Text>
    </View>
  );
};

function AboutScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const handleSocialLink = (platform: string) => {
    const urls: Record<string, string> = {
      twitter: "https://twitter.com/",
      linkedin: "https://linkedin.com/",
      website: "https://google.com",
    };
    void Linking.openURL(urls[platform] || "https://google.com");
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="About RecoMed" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={["#0F766E", "#0D9488", "#14B8A6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <View style={styles.logoContainer}>
              <Ionicons name="medical" size={48} color="#FFFFFF" />
            </View>
            <Text style={styles.heroTitle}>RecoMed</Text>
            <Text style={styles.heroSubtitle}>
              Clinician Collaboration Platform
            </Text>
            <View style={styles.versionBadge}>
              <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Mission */}
        <Card
          style={[
            styles.missionCard,
            {
              backgroundColor: colors.primary[500] + "10",
              borderColor: colors.primary[500] + "30",
            },
          ]}
        >
          <Text style={[styles.missionTitle, { color: colors.primary[500] }]}>
            Our Mission
          </Text>
          <Text style={[styles.missionText, { color: colors.text.secondary }]}>
            To empower healthcare professionals with AI-driven insights and
            collaborative tools, enabling better clinical decisions and improved
            patient outcomes worldwide.
          </Text>
        </Card>

        {/* Features */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            What We Offer
          </Text>
          <Card
            style={[
              styles.featuresCard,
              { backgroundColor: colors.background.secondary },
            ]}
          >
            <FeatureItem
              icon="people"
              title="Physician Community"
              description="Connect with verified healthcare professionals worldwide"
              color={colors.primary[500]}
            />
            <FeatureItem
              icon="folder-open"
              title="Case Sharing"
              description="Share and discuss complex medical cases securely"
              color={colors.secondary[500]}
            />
            <FeatureItem
              icon="chatbubbles"
              title="Expert Discussions"
              description="Engage in evidence-based medical discussions"
              color={colors.info}
            />
            <FeatureItem
              icon="flask"
              title="Drug Information"
              description="Access comprehensive drug data and interactions"
              color={colors.warning}
            />
            <FeatureItem
              icon="sparkles"
              title="AI-Powered Insights"
              description="Get intelligent recommendations using advanced AI"
              color={colors.specializations.neurology}
            />
            <FeatureItem
              icon="shield-checkmark"
              title="HIPAA Compliant"
              description="Enterprise-grade security for patient data protection"
              color={colors.success}
            />
          </Card>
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
            <Text style={[styles.statValue, { color: colors.primary[500] }]}>
              2,847+
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Physicians
            </Text>
          </View>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary[500] }]}>
              12,453
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Cases Shared
            </Text>
          </View>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary[500] }]}>
              50+
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Countries
            </Text>
          </View>
        </View>

        {/* Team */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Leadership Team
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.teamScroll}
          >
            <TeamMember
              name="Dr. Sarah Chen"
              role="CEO & Co-founder"
              avatar=""
            />
            <TeamMember
              name="Dr. Michael Roberts"
              role="Chief Medical Officer"
              avatar=""
            />
            <TeamMember name="Emily Watson" role="CTO" avatar="" />
            <TeamMember name="James Park" role="Head of Product" avatar="" />
          </ScrollView>
        </View>

        {/* Social Links */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Connect With Us
          </Text>
          <View style={styles.socialLinks}>
            <TouchableOpacity
              style={[
                styles.socialButton,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => handleSocialLink("twitter")}
            >
              <Ionicons name="logo-twitter" size={24} color="#1DA1F2" />
              <Text
                style={[styles.socialText, { color: colors.text.secondary }]}
              >
                Twitter
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.socialButton,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => handleSocialLink("linkedin")}
            >
              <Ionicons name="logo-linkedin" size={24} color="#0A66C2" />
              <Text
                style={[styles.socialText, { color: colors.text.secondary }]}
              >
                LinkedIn
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.socialButton,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => handleSocialLink("website")}
            >
              <Ionicons
                name="globe-outline"
                size={24}
                color={colors.primary[500]}
              />
              <Text
                style={[styles.socialText, { color: colors.text.secondary }]}
              >
                Website
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legal Links */}
        <Card
          style={[
            styles.legalCard,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.legalLink,
              { borderBottomColor: colors.border.default },
            ]}
            onPress={() => router.push("/terms-of-service")}
          >
            <Ionicons
              name="document-text-outline"
              size={20}
              color={colors.text.secondary}
            />
            <Text
              style={[styles.legalLinkText, { color: colors.text.secondary }]}
            >
              Terms of Service
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.neutral[500]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.legalLink,
              { borderBottomColor: colors.border.default },
            ]}
            onPress={() => router.push("/privacy-policy")}
          >
            <Ionicons
              name="shield-outline"
              size={20}
              color={colors.text.secondary}
            />
            <Text
              style={[styles.legalLinkText, { color: colors.text.secondary }]}
            >
              Privacy Policy
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.neutral[500]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.legalLink, { borderBottomWidth: 0 }]}
          >
            <Ionicons
              name="document-outline"
              size={20}
              color={colors.text.secondary}
            />
            <Text
              style={[styles.legalLinkText, { color: colors.text.secondary }]}
            >
              Open Source Licenses
            </Text>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.neutral[500]}
            />
          </TouchableOpacity>
        </Card>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.text.secondary }]}>
            Made with ❤️ for healthcare professionals
          </Text>
          <Text style={[styles.copyright, { color: colors.text.tertiary }]}>
            © 2024 RecoMed Inc. All rights reserved.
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
    paddingBottom: Sizes.spacing.xxxl,
  },
  heroSection: {
    marginBottom: Sizes.spacing.lg,
  },
  heroGradient: {
    alignItems: "center",
    paddingVertical: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.md,
  },
  heroTitle: {
    ...Typography.display.sm,
    color: "#FFFFFF",
    marginBottom: Sizes.spacing.xs,
  },
  heroSubtitle: {
    ...Typography.body.lg,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: Sizes.spacing.lg,
  },
  versionBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  versionText: {
    ...Typography.label.md,
    color: "#FFFFFF",
  },
  missionCard: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.primary[500] + "10",
    borderColor: Colors.primary[500] + "30",
    borderWidth: 1,
  },
  missionTitle: {
    ...Typography.title.md,
    color: Colors.primary[400],
    marginBottom: Sizes.spacing.sm,
  },
  missionText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
  featuresCard: {
    padding: Sizes.spacing.md,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Sizes.spacing.lg,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Sizes.spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  featureDescription: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: Colors.background.secondary,
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.xl,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    ...Typography.headline.md,
    color: Colors.primary[500],
  },
  statLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: "80%",
    backgroundColor: Colors.border.default,
  },
  teamScroll: {
    gap: Sizes.spacing.md,
  },
  teamMember: {
    width: 120,
    alignItems: "center",
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  teamAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary[600],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.sm,
  },
  teamAvatarText: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  teamName: {
    ...Typography.label.md,
    color: Colors.text.primary,
    textAlign: "center",
  },
  teamRole: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    textAlign: "center",
    marginTop: 2,
  },
  socialLinks: {
    flexDirection: "row",
    gap: Sizes.spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Sizes.spacing.sm,
    backgroundColor: Colors.background.secondary,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  socialText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  legalCard: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    padding: 0,
    overflow: "hidden",
  },
  legalLink: {
    flexDirection: "row",
    alignItems: "center",
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
    gap: Sizes.spacing.md,
  },
  legalLinkText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    flex: 1,
  },
  footer: {
    alignItems: "center",
    paddingVertical: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  footerText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.sm,
  },
  copyright: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
});

export default AboutScreen;
