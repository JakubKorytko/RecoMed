import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { ProfileStatsProps } from './types';

function ProfileStats({ stats }: ProfileStatsProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const statLabels = contentGroup('profile.stats');
  const showExtendedProfile = shouldShowReputationSurfaces();

  const statItems = [
    {
      value: stats.casesContributed,
      label: statLabels.cases,
    },
    {
      value: stats.discussionsStarted,
      label: statLabels.discussions,
    },
    {
      value: stats.totalLikes,
      label: statLabels.likes,
    },
    ...(showExtendedProfile
      ? [
          {
            value: stats.reputation,
            label: statLabels.reputation,
            hasIcon: true,
          },
        ]
      : []),
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      {statItems.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <View
              style={[
                styles.divider,
                { backgroundColor: colors.border.default },
              ]}
            />
          )}
          <View style={styles.item}>
            {item.hasIcon ? (
              <View style={styles.reputationRow}>
                <Ionicons name="star" size={14} color={colors.warning} />
                <Text style={[styles.value, { color: colors.text.primary }]}>
                  {item.value.toLocaleString()}
                </Text>
              </View>
            ) : (
              <Text style={[styles.value, { color: colors.text.primary }]}>
                {item.value}
              </Text>
            )}
            <Text style={[styles.label, { color: colors.text.tertiary }]}>
              {item.label}
            </Text>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}

export default ProfileStats;
