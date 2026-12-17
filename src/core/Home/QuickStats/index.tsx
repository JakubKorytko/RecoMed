import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { QuickStatsProps } from './types';

function QuickStats({ communityStats }: QuickStatsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const stats = [
    { value: communityStats.totalCases, label: content('home.cases') },
    {
      value: communityStats.totalDiscussions,
      label: content('home.discussions'),
    },
    {
      value: communityStats.totalPhysicians,
      label: content('home.physicians'),
    },
  ];

  return (
    <View style={[styles.container, { borderColor: colors.border.default }]}>
      {stats.map((stat, index) => (
        <View
          key={stat.label}
          style={[
            styles.item,
            index > 0
              ? { borderLeftWidth: 1, borderLeftColor: colors.border.default }
              : null,
          ]}
        >
          <Text style={[styles.number, { color: colors.text.primary }]}>
            {stat.value.toLocaleString()}
          </Text>
          <Text style={[styles.label, { color: colors.text.tertiary }]}>
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default QuickStats;
