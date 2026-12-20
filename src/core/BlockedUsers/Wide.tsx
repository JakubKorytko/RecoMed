import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import BlockedRow from './BlockedRow';
import CountHeader from './CountHeader';
import EmptyState from './EmptyState';
import styles from './styles';
import type { BlockedUsersViewProps } from './types';

function BlockedUsersWide({ blockedUsers, onUnblock }: BlockedUsersViewProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={styles.widePage}
      contentContainerStyle={styles.wideContent}
      scrollBarPadding={16}
      showsVerticalScrollIndicator
    >
      <View style={styles.wideColumn}>
        <CountHeader count={blockedUsers.length} />

        {blockedUsers.length === 0 ? (
          <EmptyState />
        ) : (
          <View
            style={[
              styles.list,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            {blockedUsers.map((item, index) => (
              <BlockedRow
                key={item.id}
                name={item.name}
                onUnblock={() => onUnblock(item.id)}
                style={
                  index > 0
                    ? [
                        styles.rowDivider,
                        { borderTopColor: colors.border.default },
                      ]
                    : undefined
                }
              />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

export default BlockedUsersWide;
