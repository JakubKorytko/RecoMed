import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { PhysicianMemberSinceProps } from './types';

function PhysicianMemberSince({ joinedAt }: PhysicianMemberSinceProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View style={[styles.memberSince, isWide ? styles.memberSinceWide : null]}>
      <Ionicons name="calendar-outline" size={16} color={colors.neutral[400]} />
      <Text style={[styles.memberSinceText, { color: colors.text.tertiary }]}>
        {content('physician.memberSince')}{' '}
        {new Date(joinedAt).toLocaleDateString(locale, {
          month: 'long',
          year: 'numeric',
        })}
      </Text>
    </View>
  );
}

export default PhysicianMemberSince;
