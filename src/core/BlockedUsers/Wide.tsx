import React from 'react';
import { Text, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import BlockedRow from './BlockedRow';
import EmptyState from './EmptyState';
import styles from './styles';
import type { BlockedUsersViewProps } from './types';

function BlockedUsersWide({ blockedUsers, onUnblock }: BlockedUsersViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <ScrollView
      style={styles.widePage}
      contentContainerStyle={styles.wideContent}
      scrollBarPadding={16}
      showsVerticalScrollIndicator
    >
      <View style={styles.wideColumn}>
        <View style={styles.wideHeader}>
          <Text style={[styles.wideTitle, { color: colors.text.primary }]}>
            {content('profile.menuItems.blockedUsers')}
          </Text>
          <View
            style={[
              styles.countBadge,
              { backgroundColor: withAlpha(colors.primary[500], 'subtle') },
            ]}
          >
            <Text style={[styles.countText, { color: colors.primary[500] }]}>
              {blockedUsers.length}
            </Text>
          </View>
        </View>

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
