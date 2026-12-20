import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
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
              <View
                key={item.id}
                style={[
                  styles.row,
                  index > 0 && { borderTopColor: colors.border.default },
                  index > 0 && styles.rowDivider,
                ]}
              >
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: colors.primary[600] },
                  ]}
                >
                  <Text style={styles.avatarText}>
                    {item.name.slice(0, 1).toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.name, { color: colors.text.primary }]}>
                  {item.name}
                </Text>
                <Interactive
                  onPress={() => onUnblock(item.id)}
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
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

export default BlockedUsersWide;
