import { Ionicons } from '@expo/vector-icons';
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
    {
      icon: 'folder-open' as keyof typeof Ionicons.glyphMap,
      value: communityStats.totalCases,
      label: content('home.cases'),
      color: colors.primary[400],
    },
    {
      icon: 'chatbubbles' as keyof typeof Ionicons.glyphMap,
      value: communityStats.totalDiscussions,
      label: content('home.discussions'),
      color: colors.secondary[400],
    },
    {
      icon: 'people' as keyof typeof Ionicons.glyphMap,
      value: communityStats.totalPhysicians,
      label: content('home.physicians'),
      color: colors.success,
    },
  ];

  return (
    <View style={styles.container}>
      {stats.map((stat, index) => (
        <View
          key={index}
          style={[
            styles.card,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Ionicons name={stat.icon} size={24} color={stat.color} />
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
