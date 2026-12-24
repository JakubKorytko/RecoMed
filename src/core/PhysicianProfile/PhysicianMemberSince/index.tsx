import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { PhysicianMemberSinceProps } from './types';

// Polish needs the genitive month, which Intl only gives next to a day number.
const formatMonth = (value: string, locale: string) => {
  const isPolish = locale.startsWith('pl');
  const text = new Date(value).toLocaleDateString(locale, {
    day: isPolish ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
  });
  return isPolish ? text.replace(/^\d+\s+/, '') : text;
};

function PhysicianMemberSince({ joinedAt }: PhysicianMemberSinceProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View style={[styles.memberSince, isWide ? styles.memberSinceWide : null]}>
      <Ionicons name="calendar-outline" size={16} color={colors.neutral[400]} />
      <Text style={[styles.memberSinceText, { color: colors.text.tertiary }]}>
        {content('physician.memberSince')} {formatMonth(joinedAt, locale)}
      </Text>
    </View>
  );
}

export default PhysicianMemberSince;
