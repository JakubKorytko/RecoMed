import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { APITypes } from '@api';

type StatsSectionProps = {
  communityStats: APITypes.Stats.CommunityStats;
};

function StatsSection({ communityStats }: StatsSectionProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const stats = contentGroup('about.stats');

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
      <>
        <View style={styles.item}>
          <Text style={[styles.value, { color: colors.primary[500] }]}>
            {communityStats.totalPhysicians.toLocaleString()}
          </Text>
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {stats.physicians}
          </Text>
        </View>
        <View
          style={[styles.divider, { backgroundColor: colors.border.default }]}
        />
        <View style={styles.item}>
          <Text style={[styles.value, { color: colors.primary[500] }]}>
            {communityStats.totalCases.toLocaleString()}
          </Text>
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {stats.casesShared}
          </Text>
        </View>
        <View
          style={[styles.divider, { backgroundColor: colors.border.default }]}
        />
        <View style={styles.item}>
          <Text style={[styles.value, { color: colors.primary[500] }]}>
            {communityStats.totalDiscussions.toLocaleString()}
          </Text>
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {stats.discussionsCreated}
          </Text>
        </View>
      </>
    </View>
  );
}

export default StatsSection;
