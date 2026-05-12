import React from 'react';
import { Text, View } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import Card from '@components/Card';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import FAQItem from '#app/HelpCenter/FAQItem';
import QuickActions from '#app/HelpCenter/QuickActions';
import Resources from '#app/HelpCenter/Resources';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { HelpCenterViewProps } from './types';

function HelpCenterWide({
  router,
  searchQuery,
  setSearchQuery,
  filteredFAQ,
  openFAQ,
  setOpenFAQ,
  contactSupport,
  reportBug,
  featureRequest,
  communityGuidelines,
  emergencyTitle,
  emergencyMessage,
  emergencyCallLabel,
  callEmergency,
}: HelpCenterViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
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
              onContactSupport={contactSupport}
              onReportBug={reportBug}
              onFeatureRequest={featureRequest}
              onCommunityGuidelines={communityGuidelines}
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
          <InfoBanner
            variant="error"
            title={emergencyTitle}
            message={emergencyMessage}
            actionLabel={emergencyCallLabel}
            onAction={callEmergency}
          />
        </View>
      </View>
    </View>
  );
}

export default HelpCenterWide;
