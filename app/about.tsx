import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { useRouter } from 'expo-router';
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

function AboutScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  const handleSocialLink = (platform: string) => {
    const urls: Record<string, string> = {
      twitter: 'https://twitter.com/',
      linkedin: 'https://linkedin.com/',
      website: 'https://google.com',
    };
    void Linking.openURL(urls[platform] || 'https://google.com');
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

        <StatsSection />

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
});

export default AboutScreen;
