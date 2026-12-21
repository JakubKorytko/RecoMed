import React from 'react';
import { Text, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { WelcomeBannerProps } from './types';

function WelcomeBanner({ currentUser, communityStats }: WelcomeBannerProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const nameParts = currentUser.name.trim().split(/\s+/);
  const displayName = nameParts[1] ?? nameParts[0];

  return (
    <View style={styles.banner}>
      <View style={styles.left}>
        <Text style={[styles.text, { color: colors.text.tertiary }]}>
          {content('home.welcomeBack')}
        </Text>
        <Text style={[styles.name, { color: colors.text.primary }]}>
          {displayName}
        </Text>
        <Text style={[styles.subtext, { color: colors.primary[400] }]}>
          {content('home.physiciansActiveToday', communityStats.activeToday)}
        </Text>
      </View>
      <Avatar
        name={currentUser.name}
        uri={currentUser.avatar}
        size="lg"
        isOnline
        showStatus
      />
    </View>
  );
}

export default WelcomeBanner;
