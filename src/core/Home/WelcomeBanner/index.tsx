import React from 'react';
import { Text, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { shouldShowActivePhysicians } from '@src/utils/featureFlags';
import styles from './styles';
import type { WelcomeBannerProps } from './types';

function WelcomeBanner({ currentUser, communityStats }: WelcomeBannerProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.banner}>
      <View style={styles.left}>
        <Text style={[styles.text, { color: colors.text.tertiary }]}>
          {content('home.welcomeBack')}
        </Text>
        <Text style={[styles.name, { color: colors.text.primary }]}>
          {currentUser.name.split(' ')[1]}
        </Text>
        {shouldShowActivePhysicians() && (
          <Text style={[styles.subtext, { color: colors.primary[400] }]}>
            {content('home.physiciansActiveToday', communityStats.activeToday)}
          </Text>
        )}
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
