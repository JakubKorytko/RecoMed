import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { BlockedRowProps } from './types';

function BlockedRow({ name, onUnblock, style }: BlockedRowProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={[styles.row, style]}>
      <View style={[styles.avatar, { backgroundColor: colors.primary[600] }]}>
        <Text style={styles.avatarText}>{name.slice(0, 1).toUpperCase()}</Text>
      </View>
      <Text style={[styles.name, { color: colors.text.primary }]}>{name}</Text>
      <Interactive
        onPress={onUnblock}
        hoverStyle={{
          backgroundColor: withAlpha(colors.primary[500], 'soft'),
        }}
        style={[
          styles.unblockButton,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
      >
        <Ionicons
          name="lock-open-outline"
          size={16}
          color={colors.primary[500]}
        />
        <Text style={{ color: colors.primary[500] }}>
          {content('physician.blockUser.unblock')}
        </Text>
      </Interactive>
    </View>
  );
}

export default BlockedRow;
