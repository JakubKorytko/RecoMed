import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import InfoBanner from '@components/InfoBanner';
import Card from '@components/Card';
import Header from '@components/Header';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import FAQItem from '#app/HelpCenter/FAQItem';
import QuickActions from '#app/HelpCenter/QuickActions';
import Resources from '#app/HelpCenter/Resources';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import values from '@src/values';

function HelpCenterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqData = Object.values(contentGroup('faq.questions'));
  const contactSupport = contentGroup('helpCenter.contactSupport');
  const reportBug = contentGroup('helpCenter.reportBug');
  const featureRequest = contentGroup('helpCenter.featureRequest');
  const communityGuidelines = contentGroup('helpCenter.communityGuidelines');
  const emergency = contentGroup('helpCenter.emergency');

  const filteredFAQ = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleContactSupport = () => {
    Alert.alert(contactSupport.title, contactSupport.message, [
      {
        text: contactSupport.email,
        onPress: () => {
          void Linking.openURL(`mailto:${values.email.support}`);
        },
      },
      {
        text: contactSupport.liveChat,
        onPress: () =>
          Alert.alert(contactSupport.liveChat, contactSupport.liveChatMessage),
      },
      { text: contactSupport.cancel, style: 'cancel' },
    ]);
  };

  const handleReportBug = () => {
    Alert.alert(reportBug.title, reportBug.message, [
      { text: contactSupport.cancel, style: 'cancel' },
      {
        text: reportBug.report,
        onPress: () =>
          Alert.alert(reportBug.thankYou, reportBug.thankYouMessage),
      },
    ]);
  };

  const handleFeatureRequest = () => {
    Alert.alert(featureRequest.title, featureRequest.message, [
      { text: contactSupport.cancel, style: 'cancel' },
      {
        text: featureRequest.submit,
        onPress: () =>
          Alert.alert(featureRequest.thankYou, featureRequest.thankYouMessage),
      },
    ]);
  };

  const handleCommunityGuidelines = () => {
    Alert.alert(communityGuidelines.title, communityGuidelines.message, [
      { text: communityGuidelines.gotIt },
    ]);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('helpCenter.title')}
        showBack
        onBack={() => router.back()}
      />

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
            placeholder={content('helpCenter.searchPlaceholder')}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <SectionTitle title={content('helpCenter.getHelp')} />
          <QuickActions
            onContactSupport={handleContactSupport}
            onReportBug={handleReportBug}
            onFeatureRequest={handleFeatureRequest}
            onCommunityGuidelines={handleCommunityGuidelines}
          />
        </View>

        {/* FAQ */}
        <View style={styles.section}>
          <SectionTitle title={content('helpCenter.faq')} />
          <Card style={styles.faqCard}>
            {filteredFAQ.length === 0 ? (
              <Text style={[styles.noResults, { color: colors.text.tertiary }]}>
                {content('helpCenter.noResults', searchQuery)}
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
          <SectionTitle title={content('helpCenter.resources.title')} />
          <Resources router={router} />
        </View>

        {/* Emergency Notice */}
        <InfoBanner
          variant="error"
          title={emergency.title}
          message={emergency.message}
          actionLabel={emergency.call911}
          onAction={() => {
            void Linking.openURL(`tel:${values.emergency.phone}`);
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
  faqCard: {
    padding: 0,
    overflow: 'hidden',
  },
  noResults: {
    ...Typography.body.md,
    textAlign: 'center',
    padding: Sizes.spacing.xl,
  },
});

export default HelpCenterScreen;
