import React from 'react';
import { View } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import FAQSection from '#app/HelpCenter/FAQSection';
import GuidelinesSection from '#app/HelpCenter/GuidelinesSection';
import QuickActions from '#app/HelpCenter/QuickActions';
import Resources from '#app/HelpCenter/Resources';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { HelpCenterViewProps } from './types';

function HelpCenterWide({
  search,
  faq,
  actions,
  emergency,
}: HelpCenterViewProps) {
  const { content } = useContent();

  return (
    <View style={styles.wideBody}>
      <View style={styles.wideLayout}>
        <View style={styles.wideSidebar}>
          <View style={styles.searchContainer}>
            <SearchBar
              value={search.query}
              onChangeText={search.onChange}
              placeholder={content('helpCenter.searchPlaceholder')}
            />
          </View>
          <View style={styles.section}>
            <SectionTitle title={content('helpCenter.getHelp')} />
            <QuickActions
              onContactSupport={actions.contactSupport}
              onReportBug={actions.reportBug}
              onFeatureRequest={actions.featureRequest}
            />
          </View>
          <View style={styles.section}>
            <SectionTitle title={content('helpCenter.resources.title')} />
            <Resources />
          </View>
        </View>
        <View style={styles.wideMain}>
          <FAQSection
            filteredFAQ={faq.items}
            openFAQ={faq.openIndex}
            setOpenFAQ={faq.setOpenIndex}
            searchQuery={search.query}
          />
          <GuidelinesSection />
          <InfoBanner
            variant="error"
            title={emergency.title}
            message={emergency.message}
            actionLabel={emergency.callLabel}
            onAction={actions.callEmergency}
          />
        </View>
      </View>
    </View>
  );
}

export default HelpCenterWide;
