import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import useSpecialty from '@src/utils/useSpecialty';
import Interactive from '@components/Interactive';
import { transformTransition } from '@src/theme/animations';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PhysicianCardProps } from './types';

const ARROW_SHIFT = transformTransition(150);

function PhysicianCard({ physician, onPress, style }: PhysicianCardProps) {
  const { specialtyLabel } = useSpecialty();
  const { colors } = useTheme();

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
              {specialtyLabel(physician.specialization)}
            </Text>
            <Text style={[styles.hospital, { color: colors.text.tertiary }]}>
              {physician.hospital}
            </Text>
          </View>
          <View style={styles.stats}>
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
