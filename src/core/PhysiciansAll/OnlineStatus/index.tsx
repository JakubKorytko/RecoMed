import React from 'react';
import { Text, View } from 'react-native';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function OnlineStatus() {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels } = usePhysiciansAll();
  const showExtendedProfile = shouldShowOnlineIndicators();

  if (!showExtendedProfile) {
    return null;
  }

  return (
    <View style={[styles.container, isWide ? styles.containerWide : null]}>
      <View style={[styles.indicator, { backgroundColor: colors.success }]} />
      <Text style={[styles.text, { color: colors.success }]}>
        {labels.onlineText}
      </Text>
    </View>
  );
}

export default OnlineStatus;
