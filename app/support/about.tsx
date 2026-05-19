import React from 'react';
import { View, StyleSheet, Linking } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useAppRouter } from '@navigation';
import { APIStatus, useAPI } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import HeroSection from '#app/About/HeroSection';
import MissionCard from '#app/About/MissionCard';
import FeaturesSection from '#app/About/FeaturesSection';
import StatsSection from '#app/About/StatsSection';
import TeamSection from '#app/About/TeamSection';
import SocialLinks from '#app/About/SocialLinks';
import LegalLinks from '#app/About/LegalLinks';
import Footer from '#app/About/Footer';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import values from '@src/values';
import type { SocialLinkUrls } from '#app/About/types';

function AboutScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { value: communityStats, status: communityStatsStatus } = useAPI(
    'stats$getCommunityStats',
  );

  const handleSocialLink = (platform: string) => {
    const urls: SocialLinkUrls = {
      twitter: values.links.twitter,
      linkedin: values.links.linkedin,
      website: values.links.website,
    };
    void Linking.openURL(urls[platform] || values.links.website);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('about.title')}
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={isWide}
        scrollBarPadding={12}
      >
        <HeroSection />

        <View
          style={[styles.bodyContent, isWide ? styles.bodyContentWide : null]}
        >
          {isWide ? (
            <>
              <View style={styles.wideLayout}>
                <View style={styles.wideColumn}>
                  <MissionCard />
                  <ApiStatusView
                    status={communityStatsStatus}
                    placeholderCount={1}
                    placeholderItemStyle={{ minHeight: 124, borderRadius: 18 }}
                    placeholderContainerStyle={{ paddingHorizontal: 0 }}
                    viewStyle={styles.statsSection}
                  >
                    {communityStats &&
                    communityStatsStatus === APIStatus.success ? (
                      <StatsSection communityStats={communityStats} />
                    ) : null}
                  </ApiStatusView>
                  <TeamSection />
                </View>

                <View style={styles.wideColumn}>
                  <LegalLinks />
                  <FeaturesSection />
                  <SocialLinks onSocialLink={handleSocialLink} />
                  <Footer />
                </View>
              </View>
            </>
          ) : (
            <>
              <MissionCard />

              <FeaturesSection />

              <ApiStatusView
                status={communityStatsStatus}
                placeholderCount={1}
                placeholderItemStyle={{ minHeight: 124, borderRadius: 18 }}
                placeholderContainerStyle={{ paddingHorizontal: 0 }}
                viewStyle={styles.statsSection}
              >
                {communityStats &&
                communityStatsStatus === APIStatus.success ? (
                  <StatsSection communityStats={communityStats} />
                ) : null}
              </ApiStatusView>

              <TeamSection />

              <SocialLinks onSocialLink={handleSocialLink} />

              <LegalLinks />

              <Footer />
            </>
          )}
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
  bodyContent: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.xl,
  },
  bodyContentWide: {
    paddingHorizontal: Sizes.spacing.xl,
  },
  wideLayout: {
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  wideColumn: {
    flex: 1,
    minWidth: 0,
    gap: Sizes.spacing.xl,
  },
  statsSection: {
    marginBottom: 0,
  },
});

export default AboutScreen;
