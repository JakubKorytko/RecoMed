import React from 'react';
import FlatList from '@components/FlatList';
import { useTheme } from '@src/context/ThemeContext';
import BlockedRow from './BlockedRow';
import CountHeader from './CountHeader';
import EmptyState from './EmptyState';
import styles from './styles';
import type { BlockedUsersViewProps } from './types';

function BlockedUsersCompact({
  blockedUsers,
  onUnblock,
}: BlockedUsersViewProps) {
  const { colors } = useTheme();

  return (
    <FlatList
      data={blockedUsers}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.compactListContent}
      ListHeaderComponent={<CountHeader count={blockedUsers.length} />}
      ListEmptyComponent={<EmptyState />}
      renderItem={({ item }) => (
        <BlockedRow
          name={item.name}
          onUnblock={() => onUnblock(item.id)}
          style={[
            styles.compactRow,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        />
      )}
    />
  );
}

export default BlockedUsersCompact;
