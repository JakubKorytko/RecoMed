import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function EmptyState() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const empty = contentGroup('profile.blockedUsersEmpty');

  return (
    <View style={styles.empty}>
      <View
        style={[
          styles.emptyIcon,
          { backgroundColor: withAlpha(colors.primary[500], 'subtle') },
        ]}
      >
        <Ionicons
          name="shield-checkmark-outline"
          size={32}
          color={colors.primary[500]}
        />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text.primary }]}>
        {empty.title}
      </Text>
      <Text style={[styles.emptyMessage, { color: colors.text.secondary }]}>
        {empty.message}
      </Text>
    </View>
  );
}

export default EmptyState;
