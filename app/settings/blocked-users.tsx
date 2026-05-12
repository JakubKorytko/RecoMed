import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@components/Header';
import Card from '@components/Card';
import { APIStatus, callAPI, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import styles from '#app/PhysicianProfile/PhysicianScreen/styles';

function BlockedUsersScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const {
    value: blockedUsers = [],
    status,
    refresh,
  } = useAPI('user$getBlockedUsers', {
    placeholder: [],
  });
  const handleUnblock = async (userId: number) => {
    const result = await callAPI('user$unblockUser', {
      params: { userId: String(userId) },
      body: undefined,
    });
    if (result.status === APIStatus.success) {
      await refresh();
    }
  };

  let wideContent: React.ReactNode = null;
  if (isWide && status === APIStatus.success) {
    wideContent = (
      <View style={wideStyles.widePage}>
        <View style={wideStyles.wideBody}>
          <View style={wideStyles.wideLayout}>
            <View style={wideStyles.wideSidebar}>
              <Card
                style={[
                  wideStyles.summaryCard,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <View style={wideStyles.summaryHeader}>
                  <Ionicons
                    name="lock-open-outline"
                    size={24}
                    color={colors.primary[500]}
                  />
                  <Text
                    style={[
                      wideStyles.summaryTitle,
                      { color: colors.text.primary },
                    ]}
                  >
                    {content('profile.menuItems.blockedUsers')}
                  </Text>
                </View>
                <Text
                  style={[
                    wideStyles.summaryText,
                    { color: colors.text.secondary },
                  ]}
                >
                  {content('profile.menuItems.blockedUsers')}
                </Text>
                <Text
                  style={[
                    wideStyles.summaryMetric,
                    { color: colors.text.tertiary },
                  ]}
                >
                  {blockedUsers.length}
                </Text>
              </Card>
            </View>

            <ScrollView
              style={wideStyles.wideMainScroll}
              contentContainerStyle={wideStyles.wideMainScrollContent}
              showsVerticalScrollIndicator={false}
            >
              <FlatList
                data={blockedUsers}
                keyExtractor={(item) => String(item.id)}
                scrollEnabled={false}
                contentContainerStyle={wideStyles.listContent}
                ListEmptyComponent={
                  <Text style={{ color: colors.text.secondary }}>
                    {content('profile.menuItems.blockedUsers')}
                  </Text>
                }
                renderItem={({ item }) => (
                  <View
                    style={[
                      wideStyles.blockedRow,
                      {
                        backgroundColor: colors.background.secondary,
                        borderColor: colors.border.default,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        wideStyles.blockedName,
                        { color: colors.text.primary },
                      ]}
                    >
                      {item.name}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        void handleUnblock(item.id);
                      }}
                      style={wideStyles.unblockButton}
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
            </ScrollView>
          </View>
        </View>
      </View>
    );
  }

  let compactContent: React.ReactNode = null;
  if (!isWide && status === APIStatus.success) {
    compactContent = (
      <FlatList
        data={blockedUsers}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={
          <Text style={{ color: colors.text.secondary }}>
            {content('profile.menuItems.blockedUsers')}
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderColor: colors.neutral[300],
              borderRadius: 12,
              padding: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: colors.text.primary, flex: 1 }}>
              {item.name}
            </Text>
            <TouchableOpacity
              onPress={() => {
                void handleUnblock(item.id);
              }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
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

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('profile.menuItems.blockedUsers')}
        showBack
        onBack={() => router.back()}
      />
      {wideContent}
      {compactContent}
    </View>
  );
}

const wideStyles = StyleSheet.create({
  widePage: {
    flex: 1,
  },
  wideBody: {
    flex: 1,
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
  },
  wideLayout: {
    flex: 1,
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    minHeight: 0,
    alignItems: 'stretch',
  },
  wideSidebar: {
    flexBasis: 320,
    flexGrow: 0,
    flexShrink: 0,
    alignSelf: 'flex-start',
  },
  summaryCard: {
    gap: Sizes.spacing.md,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  summaryText: {
    lineHeight: 20,
  },
  summaryMetric: {
    ...Typography.headline.md,
  },
  wideMainScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  listContent: {
    paddingBottom: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
    width: '100%',
  },
  blockedRow: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: Sizes.spacing.lg,
    width: '100%',
    maxWidth: 560,
  },
  blockedName: {
    flex: 1,
    minWidth: 0,
  },
  unblockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
});

export default BlockedUsersScreen;
