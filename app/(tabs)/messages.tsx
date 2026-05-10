import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import SearchBar from '@components/SearchBar';
import OnlinePhysicians from '#app/Community/OnlinePhysicians';
import NewMessageModal from '#app/Community/NewMessageModal';
import ConversationsView from '#app/Community/ConversationsView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI, useAPI } from '@api';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { APITypes } from '@api';

function MessagesScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    value: conversations,
    status: conversationsStatus,
    refresh: refetchConversations,
  } = useAPI('messages$getConversations', {
    placeholder: [],
  });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians', {
    placeholder: [],
  });
  const { currentUser, currentUserStatus } = useDataBank();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);

  const handleNewMessage = () => {
    setNewMessageModalVisible(true);
  };

  const handleSelectPhysician = (physician: APITypes.User.User) => {
    void (async () => {
      setNewMessageModalVisible(false);
      const startResult = await callAPI('messages$startConversation', {
        body: {
          userId: physician.id.toString(),
        },
      });
      if (startResult.status === APIStatus.success && startResult.value) {
        router.push(`/chat/${startResult.value.id}`);
      }
    })();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchConversations();
    await refetchPhysicians();
    setRefreshing(false);
  };

  useEffect(() => {
    const onMessagesRoute =
      pathname === '/messages' || pathname === '/(tabs)/messages';
    if (!onMessagesRoute) {
      return;
    }
    void refetchConversations();
    void refetchPhysicians();
  }, [pathname, refetchConversations, refetchPhysicians]);

  const handleNewConversation = async (physician: APITypes.User.User) => {
    const startResult = await callAPI('messages$startConversation', {
      body: {
        userId: physician.id.toString(),
      },
    });
    if (startResult.status === APIStatus.success && startResult.value) {
      router.push(`/chat/${startResult.value.id}`);
    }
  };

  const unreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const showExtendedProfile = shouldShowOnlineIndicators();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('chat.messages.title')}
        subtitle={
          unreadCount > 0
            ? content('chat.messages.unreadCount', unreadCount)
            : content('chat.messages.allCaughtUp')
        }
        rightAction={{
          icon: 'create-outline',
          onPress: handleNewMessage,
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              void onRefresh();
            }}
            tintColor={colors.primary[500]}
          />
        }
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={content('chat.messages.searchConversations')}
          />
        </View>

        {/* Online Physicians */}
        {showExtendedProfile && (
          <ApiStatusView
            status={physiciansStatus}
            placeholderItemStyle={{
              width: 136,
              minHeight: 72,
              borderRadius: 14,
            }}
            placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
            placeholderListStyle={{ flexDirection: 'row' }}
            placeholderGap={Sizes.spacing.sm}
            placeholderCount={4}
          >
            <OnlinePhysicians
              physicians={physicians}
              onPhysicianPress={(physician) => {
                void handleNewConversation(physician);
              }}
            />
          </ApiStatusView>
        )}

        {/* Conversations */}
        <ApiStatusView
          status={currentUser ? conversationsStatus : currentUserStatus}
          placeholderItemStyle={{ minHeight: 72, borderRadius: 14 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
          placeholderCount={5}
        >
          {currentUser ? (
            <ConversationsView
              conversations={conversations}
              searchQuery={searchQuery}
              currentUser={currentUser}
            />
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={handleNewMessage}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* New Message Modal */}
      <NewMessageModal
        visible={newMessageModalVisible}
        physicians={physicians}
        onClose={() => setNewMessageModalVisible(false)}
        onSelectPhysician={handleSelectPhysician}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default MessagesScreen;
