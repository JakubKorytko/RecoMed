import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { useRouter } from 'expo-router';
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
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import values from '@src/values';

function AboutScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { value: communityStats, status: communityStatsStatus } = useAPI(
    'stats$getCommunityStats',
  );

  const handleSocialLink = (platform: string) => {
    const urls: Record<string, string> = {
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
        showsVerticalScrollIndicator={false}
      >
        <HeroSection />

        <MissionCard />

        <FeaturesSection />

        <ApiStatusView
          status={communityStatsStatus}
          placeholderCount={1}
          placeholderItemStyle={{ minHeight: 124, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: 0 }}
          viewStyle={styles.statsSection}
        >
          {communityStats && communityStatsStatus === APIStatus.success ? (
            <StatsSection communityStats={communityStats} />
          ) : null}
        </ApiStatusView>

        <TeamSection />

        <SocialLinks onSocialLink={handleSocialLink} />

        <LegalLinks router={router} />

        <Footer />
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
  statsSection: {
    marginBottom: Sizes.spacing.xl,
  },
});

export default AboutScreen;
