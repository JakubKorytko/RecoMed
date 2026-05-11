import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import { APIStatus, callAPI, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from '#app/PhysicianProfile/PhysicianScreen/styles';

function BlockedUsersScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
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

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('profile.menuItems.blockedUsers')}
        showBack
        onBack={() => router.back()}
      />
      {status !== APIStatus.success ? null : (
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
      )}
    </View>
  );
}

export default BlockedUsersScreen;
