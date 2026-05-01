import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { PhysicianStatsProps } from './types';

function PhysicianStats({ physician }: PhysicianStatsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const showExtendedProfile = shouldShowReputationSurfaces();

  return (
    <View
      style={[
        styles.statsContainer,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View style={styles.statItem}>
        <Text style={[styles.statValue, { color: colors.text.primary }]}>
          {physician.casesContributed}
        </Text>
        <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
          {content('physician.cases')}
        </Text>
      </View>
      <View
        style={[styles.statDivider, { backgroundColor: colors.border.default }]}
      />
      <View style={styles.statItem}>
        <Text style={[styles.statValue, { color: colors.text.primary }]}>
          {physician.discussionsStarted}
        </Text>
        <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
          {content('physician.discussions')}
        </Text>
      </View>
      {showExtendedProfile ? (
        <>
          <View
            style={[
              styles.statDivider,
              { backgroundColor: colors.border.default },
            ]}
          />
          <View style={styles.statItem}>
            <View style={styles.reputationRow}>
              <Ionicons name="star" size={14} color={colors.warning} />
              <Text style={[styles.statValue, { color: colors.text.primary }]}>
                {physician.reputation.toLocaleString()}
              </Text>
            </View>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              {content('physician.reputation')}
            </Text>
          </View>
        </>
      ) : null}
    </View>
  );
}

export default PhysicianStats;
