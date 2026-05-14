import React from 'react';
import { View } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import FAQSection from '#app/HelpCenter/FAQSection';
import QuickActions from '#app/HelpCenter/QuickActions';
import Resources from '#app/HelpCenter/Resources';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { HelpCenterViewProps } from './types';

function HelpCenterCompact({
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
  const { content } = useContent();

  return (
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
          onContactSupport={contactSupport}
          onReportBug={reportBug}
          onFeatureRequest={featureRequest}
          onCommunityGuidelines={communityGuidelines}
        />
      </View>
      <FAQSection
        filteredFAQ={filteredFAQ}
        openFAQ={openFAQ}
        setOpenFAQ={setOpenFAQ}
        searchQuery={searchQuery}
      />
      <View style={styles.section}>
        <SectionTitle title={content('helpCenter.resources.title')} />
        <Resources router={router} />
      </View>
      <InfoBanner
        variant="error"
        title={emergencyTitle}
        message={emergencyMessage}
        actionLabel={emergencyCallLabel}
        onAction={callEmergency}
      />
    </>
  );
}

export default HelpCenterCompact;
