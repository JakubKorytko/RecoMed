import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { shouldShowActivePhysicians } from '@src/utils/featureFlags';
import styles from './styles';
import type { WelcomeBannerProps } from './types';

function WelcomeBanner({ currentUser, communityStats }: WelcomeBannerProps) {
  const { content } = useContent();

  return (
    <View style={styles.banner}>
      <LinearGradient
        colors={['#0F766E', '#0D9488', '#14B8A6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.left}>
            <Text style={styles.text}>{content('home.welcomeBack')}</Text>
            <Text style={styles.name}>{currentUser.name.split(' ')[1]}</Text>
            {shouldShowActivePhysicians() && (
              <Text style={styles.subtext}>
                {content(
                  'home.physiciansActiveToday',
                  communityStats.activeToday,
                )}
              </Text>
            )}
          </View>
          <Avatar
            name={currentUser.name}
            uri={currentUser.avatar}
            size="xl"
            isOnline
            showStatus
          />
        </View>
      </LinearGradient>
    </View>
  );
}

export default WelcomeBanner;
