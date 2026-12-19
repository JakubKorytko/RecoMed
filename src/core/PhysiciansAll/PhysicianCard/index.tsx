import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import { transformTransition } from '@src/theme/animations';
import Avatar from '@components/Avatar';
import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PhysicianCardProps } from './types';

const ARROW_SHIFT = transformTransition(150);

function PhysicianCard({ physician, onPress, style }: PhysicianCardProps) {
  const { colors } = useTheme();
  const showExtendedProfile = shouldShowReputationSurfaces();

  return (
    <Interactive
      hoverStyle={{
        borderColor: withAlpha(colors.primary[500], 'intense'),
        backgroundColor: colors.background.tertiary,
      }}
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
      {({ hovered }) => (
        <>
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
            <Text
              style={[styles.specialization, { color: colors.primary[500] }]}
            >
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
                <Text
                  style={[styles.reputationText, { color: colors.warning }]}
                >
                  {physician.reputation}
                </Text>
              </View>
            ) : null}
            <Animated.View
              style={[
                ARROW_SHIFT,
                { transform: [{ translateX: hovered ? 4 : 0 }] },
              ]}
            >
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.neutral[500]}
              />
            </Animated.View>
          </View>
        </>
      )}
    </Interactive>
  );
}

export default PhysicianCard;
