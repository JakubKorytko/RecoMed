import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { APIStatus, callAPI, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import BlockedUsersWide from '#app/BlockedUsers/Wide';
import BlockedUsersCompact from '#app/BlockedUsers/Compact';
import type React from 'react';

function BlockedUsersScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const {
    value: blockedUsers = [],
    status,
    refresh,
  } = useAPI('user$getBlockedUsers', { placeholder: [] });

  const handleUnblock = async (userId: number) => {
    const result = await callAPI('user$unblockUser', {
      params: { userId: String(userId) },
      body: undefined,
    });
    if (result.status === APIStatus.success) {
      await refresh();
    }
  };

  const viewProps = {
    blockedUsers,
    status,
    onUnblock: handleUnblock,
  } as const;

  let blockedUsersContent: React.ReactNode = null;
  if (status === APIStatus.success) {
    blockedUsersContent = isWide ? (
      <BlockedUsersWide {...viewProps} />
    ) : (
      <BlockedUsersCompact {...viewProps} />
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
      {blockedUsersContent}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
});

export default BlockedUsersScreen;
