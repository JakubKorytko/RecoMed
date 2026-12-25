import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { LinkCardProps } from './types';

function LinkCard({ icon, title, subtitle, onPress }: LinkCardProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      <Card>
        <Interactive style={styles.row} onPress={onPress}>
          <Ionicons name={icon} size={32} color={colors.primary[500]} />
          <View style={styles.texts}>
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {title}
            </Text>
            <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
              {subtitle}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.text.tertiary}
          />
        </Interactive>
      </Card>
    </View>
  );
}

export default LinkCard;
