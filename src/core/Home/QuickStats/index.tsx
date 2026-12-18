import React from 'react';
import { Text, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useCountUp from '@src/hooks/useCountUp';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { QuickStatsProps, StatItemProps } from './types';

function StatItem({ id, value, label, withDivider, onPress }: StatItemProps) {
  const { colors } = useTheme();
  const shown = useCountUp(value, id);

  return (
    <Interactive
      onPress={onPress}
      accessibilityLabel={label}
      style={[
        styles.item,
        withDivider
          ? { borderLeftWidth: 1, borderLeftColor: colors.border.default }
          : null,
      ]}
      hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'subtle') }}
      pressedScale={0.96}
    >
      <Text style={[styles.number, { color: colors.text.primary }]}>
        {shown.toLocaleString()}
      </Text>
      <Text style={[styles.label, { color: colors.text.tertiary }]}>
        {label}
      </Text>
    </Interactive>
  );
}

function QuickStats({ communityStats }: QuickStatsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const router = useAppRouter();

  const stats = [
    {
      id: 'cases',
      value: communityStats.totalCases,
      label: content('home.cases'),
      onPress: () => router.push('/(tabs)/cases'),
    },
    {
      id: 'discussions',
      value: communityStats.totalDiscussions,
      label: content('home.discussions'),
      onPress: () => router.push('/(tabs)/community'),
    },
    {
      id: 'physicians',
      value: communityStats.totalPhysicians,
      label: content('home.physicians'),
      onPress: () => router.push('/physicians/all'),
    },
  ];

  return (
    <View style={[styles.container, { borderColor: colors.border.default }]}>
      {stats.map((stat, index) => (
        <StatItem key={stat.id} {...stat} withDivider={index > 0} />
      ))}
    </View>
  );
}

export default QuickStats;
