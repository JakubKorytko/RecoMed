import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PhysicianCardProps } from './types';

function PhysicianCard({ physician, onPress, style }: PhysicianCardProps) {
  const { colors } = useTheme();
  const showExtendedProfile = shouldShowReputationSurfaces();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        style,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
      onPress={onPress}
    >
      <Avatar
        name={physician.name}
        uri={physician.avatar}
        size="lg"
        isOnline={physician.isOnline}
        showStatus
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text.primary }]}>
          {physician.name}
        </Text>
        <Text style={[styles.specialization, { color: colors.primary[500] }]}>
          {physician.specialization.charAt(0).toUpperCase() +
            physician.specialization.slice(1)}
        </Text>
        <Text style={[styles.hospital, { color: colors.text.tertiary }]}>
          {physician.hospital}
        </Text>
      </View>
      <View style={styles.stats}>
        {showExtendedProfile ? (
          <View
            style={[
              styles.reputationBadge,
              { backgroundColor: withAlpha(colors.warning, 'soft') },
            ]}
          >
            <Ionicons name="star" size={12} color={colors.warning} />
            <Text style={[styles.reputationText, { color: colors.warning }]}>
              {physician.reputation}
            </Text>
          </View>
        ) : null}
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.neutral[500]}
        />
      </View>
    </TouchableOpacity>
  );
}

export default PhysicianCard;
