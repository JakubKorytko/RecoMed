import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FlatList from '@components/FlatList';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { BlockedUsersViewProps } from './types';

function BlockedUsersCompact({
  blockedUsers,
  onUnblock,
}: BlockedUsersViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <FlatList
      data={blockedUsers}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.compactListContent}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          {content('profile.menuItems.blockedUsers')}
        </Text>
      }
      renderItem={({ item }) => (
        <View style={[styles.compactRow, { borderColor: colors.neutral[300] }]}>
          <Text style={[styles.compactName, { color: colors.text.primary }]}>
            {item.name}
          </Text>
          <TouchableOpacity
            onPress={() => onUnblock(item.id)}
            style={styles.compactUnblockButton}
          >
            <Ionicons
              name="lock-open-outline"
              size={16}
              color={colors.primary[500]}
            />
            <Text style={{ color: colors.primary[500] }}>
              {content('physician.blockUser.unblock')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

export default BlockedUsersCompact;
