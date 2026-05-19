import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { BlockedUsersViewProps } from './types';

function BlockedUsersWide({ blockedUsers, onUnblock }: BlockedUsersViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.widePage}>
      <View style={styles.wideBody}>
        <View style={styles.wideLayout}>
          <View style={styles.wideSidebar}>
            <Card
              style={[
                styles.summaryCard,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <View style={styles.summaryHeader}>
                <Ionicons
                  name="lock-open-outline"
                  size={24}
                  color={colors.primary[500]}
                />
                <Text
                  style={[styles.summaryTitle, { color: colors.text.primary }]}
                >
                  {content('profile.menuItems.blockedUsers')}
                </Text>
              </View>
              <Text
                style={[styles.summaryText, { color: colors.text.secondary }]}
              >
                {content('profile.menuItems.blockedUsers')}
              </Text>
              <Text
                style={[styles.summaryMetric, { color: colors.text.tertiary }]}
              >
                {blockedUsers.length}
              </Text>
            </Card>
          </View>

          <ScrollView
            style={styles.wideMainScroll}
            contentContainerStyle={styles.wideMainScrollContent}
            scrollBarPadding={16}
            showsVerticalScrollIndicator={true}
          >
            {blockedUsers.length === 0 ? (
              <Text
                style={[styles.emptyText, { color: colors.text.secondary }]}
              >
                {content('profile.menuItems.blockedUsers')}
              </Text>
            ) : (
              <View style={styles.blockedGrid}>
                {blockedUsers.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.blockedCard,
                      {
                        backgroundColor: colors.background.secondary,
                        borderColor: colors.border.default,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.blockedName,
                        { color: colors.text.primary },
                      ]}
                    >
                      {item.name}
                    </Text>
                    <TouchableOpacity
                      onPress={() => onUnblock(item.id)}
                      style={styles.unblockButton}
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
                ))}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

export default BlockedUsersWide;
