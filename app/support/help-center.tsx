import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Linking,
  Platform,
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
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import values from '@src/values';

function HelpCenterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const { isWide } = useResponsiveLayout();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqData = Object.values(contentGroup('faq.questions'));
  const mailDrafts = contentGroup('helpCenter.mailDrafts');
  const communityGuidelines = contentGroup('helpCenter.communityGuidelines');
  const emergency = contentGroup('helpCenter.emergency');

  const filteredFAQ = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const userName =
    currentUser?.name ?? currentUser?.username ?? content('common.unknown');
  const userId = currentUser?.id;

  const openSupportEmail = async (subject: string, body: string) => {
    const url = `mailto:${values.email.support}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    await Linking.openURL(url);
  };

  const handleContactSupport = () => {
    void openSupportEmail(
      mailDrafts.supportSubject(userName),
      mailDrafts.supportBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const handleReportBug = () => {
    void openSupportEmail(
      mailDrafts.bugSubject(userName),
      mailDrafts.bugBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const handleFeatureRequest = () => {
    void openSupportEmail(
      mailDrafts.featureSubject(userName),
      mailDrafts.featureBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const handleCommunityGuidelines = () => {
    showModal({
      title: communityGuidelines.title,
      message: communityGuidelines.message,
      icon: 'shield-checkmark-outline',
      iconColor: colors.primary[500],
      scrollViewStyles: {
        maxHeight: 400,
        padding: 10,
      },
      buttons: [{ text: communityGuidelines.gotIt, primary: true }],
    });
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
        {isWide ? (
          <View style={styles.wideBody}>
            <View style={styles.wideLayout}>
              <View style={styles.wideSidebar}>
                <View style={styles.searchContainer}>
                  <SearchBar
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder={content('helpCenter.searchPlaceholder')}
                  />
                </View>

                <View style={styles.section}>
                  <SectionTitle title={content('helpCenter.getHelp')} />
                  <QuickActions
                    onContactSupport={handleContactSupport}
                    onReportBug={handleReportBug}
                    onFeatureRequest={handleFeatureRequest}
                    onCommunityGuidelines={handleCommunityGuidelines}
                  />
                </View>

                <View style={styles.section}>
                  <SectionTitle title={content('helpCenter.resources.title')} />
                  <Resources router={router} />
                </View>
              </View>

              <View style={styles.wideMain}>
                <View style={styles.section}>
                  <SectionTitle title={content('helpCenter.faq')} />
                  <Card style={styles.faqCard}>
                    {filteredFAQ.length === 0 ? (
                      <Text
                        style={[
                          styles.noResults,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        {content('helpCenter.noResults', searchQuery)}
                      </Text>
                    ) : (
                      filteredFAQ.map((faq, index) => (
                        <FAQItem
                          key={index}
                          question={faq.question}
                          answer={faq.answer}
                          isOpen={openFAQ === index}
                          onToggle={() =>
                            setOpenFAQ(openFAQ === index ? null : index)
                          }
                        />
                      ))
                    )}
                  </Card>
                </View>

                <InfoBanner
                  variant="error"
                  title={emergency.title}
                  message={emergency.message}
                  actionLabel={emergency.call911}
                  onAction={() => {
                    void Linking.openURL(`tel:${values.emergency.phone}`);
                  }}
                />
              </View>
            </View>
          </View>
        ) : (
          <>
            <View style={styles.searchContainer}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder={content('helpCenter.searchPlaceholder')}
              />
            </View>

            <View style={styles.section}>
              <SectionTitle title={content('helpCenter.getHelp')} />
              <QuickActions
                onContactSupport={handleContactSupport}
                onReportBug={handleReportBug}
                onFeatureRequest={handleFeatureRequest}
                onCommunityGuidelines={handleCommunityGuidelines}
              />
            </View>

            <View style={styles.section}>
              <SectionTitle title={content('helpCenter.faq')} />
              <Card style={styles.faqCard}>
                {filteredFAQ.length === 0 ? (
                  <Text
                    style={[styles.noResults, { color: colors.text.tertiary }]}
                  >
                    {content('helpCenter.noResults', searchQuery)}
                  </Text>
                ) : (
                  filteredFAQ.map((faq, index) => (
                    <FAQItem
                      key={index}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openFAQ === index}
                      onToggle={() =>
                        setOpenFAQ(openFAQ === index ? null : index)
                      }
                    />
                  ))
                )}
              </Card>
            </View>

            <View style={styles.section}>
              <SectionTitle title={content('helpCenter.resources.title')} />
              <Resources router={router} />
            </View>

            <InfoBanner
              variant="error"
              title={emergency.title}
              message={emergency.message}
              actionLabel={emergency.call911}
              onAction={() => {
                void Linking.openURL(`tel:${values.emergency.phone}`);
              }}
            />
          </>
        )}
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
  wideLayout: {
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  wideBody: {
    marginTop: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.lg,
    paddingRight: Sizes.spacing.lg,
  },
  wideSidebar: {
    flexBasis: 380,
    flexGrow: 0,
    flexShrink: 0,
    gap: Sizes.spacing.lg,
  },
  wideMain: {
    flex: 1,
    minWidth: 0,
    maxWidth: 820,
    flexBasis: 820,
    alignSelf: 'flex-start',
    gap: Sizes.spacing.xl,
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
