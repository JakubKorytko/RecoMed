import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import InfoBanner from "@components/InfoBanner";
import Card from "@components/Card";
import Header from "@components/Header";
import ListItem from "@components/ListItem";
import SearchBar from "@components/SearchBar";
import SectionTitle from "@components/SectionTitle";
import { useTheme } from "@src/context/ThemeContext";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.faqItem, { borderBottomColor: colors.border.default }]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.faqHeader}>
        <Text style={[styles.faqQuestion, { color: colors.text.primary }]}>
          {question}
        </Text>
        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={20}
          color={colors.neutral[400]}
        />
      </View>
      {isOpen && (
        <Text style={[styles.faqAnswer, { color: colors.text.secondary }]}>
          {answer}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const FAQ_DATA = [
  {
    question: "How do I share a medical case?",
    answer:
      'Tap the "+" button on the Cases tab or use the "New Case" quick action on the Home screen. Fill in the patient details (de-identified), symptoms, and any relevant medical images. Your case will be visible to other verified physicians.',
  },
  {
    question: "How is my data protected?",
    answer:
      "RecoMed uses end-to-end encryption for all communications, AES-256 encryption for stored data, and maintains HIPAA-compliant infrastructure. We never sell your data and regularly conduct security audits.",
  },
  {
    question: "How do I get verified as a physician?",
    answer:
      "During signup, provide your medical license number, NPI, and institution details. Our team verifies credentials within 24-48 hours. You'll receive an email once verified.",
  },
  {
    question: "Can I use RecoMed for official medical advice?",
    answer:
      "RecoMed is designed for peer collaboration and education, not for providing official medical advice. All clinical decisions remain the responsibility of the treating physician. Always use professional judgment.",
  },
  {
    question: "How do I message another physician?",
    answer:
      'Visit their profile by tapping their name or avatar anywhere in the app, then tap "Message". You can also find physicians in the Community tab or start a conversation from the Messages tab.',
  },
  {
    question: "What should I do if I see inappropriate content?",
    answer:
      'Tap the three dots menu on any case, discussion, or message and select "Report". Describe the issue and our moderation team will review it within 24 hours.',
  },
  {
    question: "How do I delete my account?",
    answer:
      "Go to Profile > Privacy & Security > Delete Account. Note that this action is permanent and will remove all your cases, discussions, and messages.",
  },
  {
    question: "Can I use RecoMed offline?",
    answer:
      "RecoMed requires an internet connection to function. However, previously viewed content may be cached and available for a limited time offline.",
  },
];

function HelpCenterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredFAQ = FAQ_DATA.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleContactSupport = () => {
    Alert.alert("Contact Support", "How would you like to reach us?", [
      {
        text: "Email",
        onPress: () => {
          void Linking.openURL("mailto:support@recomed.com");
        },
      },
      {
        text: "Live Chat",
        onPress: () =>
          Alert.alert("Live Chat", "Connecting you with a support agent..."),
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleReportBug = () => {
    Alert.alert("Report a Bug", "Please describe the issue you encountered:", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Report",
        onPress: () =>
          Alert.alert(
            "Thank You",
            "Your bug report has been submitted. Our team will investigate.",
          ),
      },
    ]);
  };

  const handleFeatureRequest = () => {
    Alert.alert(
      "Feature Request",
      "We love hearing your ideas! Submit a feature request:",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Submit",
          onPress: () =>
            Alert.alert(
              "Thank You",
              "Your feature request has been submitted. We review all suggestions.",
            ),
        },
      ],
    );
  };

  const handleCommunityGuidelines = () => {
    Alert.alert(
      "Community Guidelines",
      "1. Be respectful and professional\n\n2. Protect patient privacy always\n\n3. Share evidence-based information\n\n4. Report inappropriate content\n\n5. No spam or self-promotion\n\n6. Verify before sharing\n\n7. Acknowledge limitations\n\n8. Support fellow physicians",
      [{ text: "Got It" }],
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Help Center" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search for help..."
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <SectionTitle title="Get Help" />
          <Card style={styles.actionsCard}>
            <ListItem
              icon="chatbubble-ellipses-outline"
              iconColor={colors.primary[500]}
              iconBackground={colors.primary[500] + "20"}
              title="Contact Support"
              subtitle="Chat with our support team"
              onPress={handleContactSupport}
            />
            <ListItem
              icon="bug-outline"
              iconColor={colors.error}
              iconBackground={colors.error + "20"}
              title="Report a Bug"
              subtitle="Help us improve RecoMed"
              onPress={handleReportBug}
            />
            <ListItem
              icon="bulb-outline"
              iconColor={colors.warning}
              iconBackground={colors.warning + "20"}
              title="Feature Request"
              subtitle="Suggest new features"
              onPress={handleFeatureRequest}
            />
            <ListItem
              icon="book-outline"
              iconColor={colors.info}
              iconBackground={colors.info + "20"}
              title="Community Guidelines"
              subtitle="Rules for using RecoMed"
              onPress={handleCommunityGuidelines}
              showBorder={false}
            />
          </Card>
        </View>

        {/* FAQ */}
        <View style={styles.section}>
          <SectionTitle title="Frequently Asked Questions" />
          <Card style={styles.faqCard}>
            {filteredFAQ.length === 0 ? (
              <Text style={[styles.noResults, { color: colors.text.tertiary }]}>
                No results found for {`"${searchQuery}"`}
              </Text>
            ) : (
              filteredFAQ.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFAQ === index}
                  onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
                />
              ))
            )}
          </Card>
        </View>

        {/* Resources */}
        <View style={styles.section}>
          <SectionTitle title="Resources" />
          <View style={styles.resourcesGrid}>
            <TouchableOpacity
              style={[
                styles.resourceCard,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <Ionicons
                name="videocam-outline"
                size={28}
                color={colors.primary[500]}
              />
              <Text
                style={[styles.resourceTitle, { color: colors.text.primary }]}
              >
                Video Tutorials
              </Text>
              <Text
                style={[
                  styles.resourceSubtitle,
                  { color: colors.text.tertiary },
                ]}
              >
                Learn how to use RecoMed
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.resourceCard,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <Ionicons
                name="newspaper-outline"
                size={28}
                color={colors.secondary[500]}
              />
              <Text
                style={[styles.resourceTitle, { color: colors.text.primary }]}
              >
                Blog
              </Text>
              <Text
                style={[
                  styles.resourceSubtitle,
                  { color: colors.text.tertiary },
                ]}
              >
                Tips and best practices
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.resourceCard,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => router.push("/privacy-policy")}
            >
              <Ionicons
                name="shield-outline"
                size={28}
                color={colors.success}
              />
              <Text
                style={[styles.resourceTitle, { color: colors.text.primary }]}
              >
                Privacy Policy
              </Text>
              <Text
                style={[
                  styles.resourceSubtitle,
                  { color: colors.text.tertiary },
                ]}
              >
                How we protect your data
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.resourceCard,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
              onPress={() => router.push("/terms-of-service")}
            >
              <Ionicons
                name="document-text-outline"
                size={28}
                color={colors.warning}
              />
              <Text
                style={[styles.resourceTitle, { color: colors.text.primary }]}
              >
                Terms of Service
              </Text>
              <Text
                style={[
                  styles.resourceSubtitle,
                  { color: colors.text.tertiary },
                ]}
              >
                Usage guidelines
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Emergency Notice */}
        <InfoBanner
          variant="error"
          title="Medical Emergency?"
          message="RecoMed is not for emergencies. If you or a patient needs immediate medical attention, please call emergency services or go to the nearest hospital."
          actionLabel="Call 911"
          onAction={() => {
            void Linking.openURL("tel:911");
          }}
        />
      </ScrollView>
    </View>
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
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    marginBottom: Sizes.spacing.lg,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  actionsCard: {
    padding: 0,
    overflow: "hidden",
  },
  faqCard: {
    padding: 0,
    overflow: "hidden",
  },
  faqItem: {
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestion: {
    ...Typography.title.sm,
    flex: 1,
    marginRight: Sizes.spacing.md,
  },
  faqAnswer: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
    lineHeight: 22,
  },
  noResults: {
    ...Typography.body.md,
    textAlign: "center",
    padding: Sizes.spacing.xl,
  },
  resourcesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.md,
  },
  resourceCard: {
    width: "47%",
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    alignItems: "center",
    borderWidth: 1,
  },
  resourceTitle: {
    ...Typography.label.md,
    marginTop: Sizes.spacing.sm,
    textAlign: "center",
  },
  resourceSubtitle: {
    ...Typography.body.sm,
    marginTop: 4,
    textAlign: "center",
  },
});

export default HelpCenterScreen;
