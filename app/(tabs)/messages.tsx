import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, usePathname, useRouter } from 'expo-router';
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
import ChatThread from '#app/Chat/ChatThread';
import EmptyState from '@components/EmptyState';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { APIStatus, callAPI, useAPI } from '@api';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { APITypes } from '@api';

function MessagesScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { isWide } = useResponsiveLayout();
  const searchParams = useLocalSearchParams<{
    chatId?: string | string[];
    compose?: string | string[];
  }>();
  const { colors } = useTheme();
  const { content } = useContent();
  const selectedConversationId =
    typeof searchParams.chatId === 'string'
      ? searchParams.chatId
      : (searchParams.chatId?.[0] ?? null);
  const composeParam =
    typeof searchParams.compose === 'string'
      ? searchParams.compose
      : (searchParams.compose?.[0] ?? null);
  const shouldOpenComposer = composeParam === '1' || composeParam === 'true';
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

  const handleCloseNewMessage = () => {
    setNewMessageModalVisible(false);
    if (shouldOpenComposer) {
      router.replace('/(tabs)/messages');
    }
  };

  const openConversation = (conversationId: string) => {
    if (isWide) {
      router.replace({
        pathname: '/(tabs)/messages',
        params: {
          chatId: conversationId,
        },
      });
      return;
    }

    router.push(`/messages/${conversationId}`);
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
        openConversation(startResult.value.id.toString());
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

  useEffect(() => {
    if (shouldOpenComposer) {
      setNewMessageModalVisible(true);
    }
  }, [shouldOpenComposer]);

  const handleNewConversation = async (physician: APITypes.User.User) => {
    const startResult = await callAPI('messages$startConversation', {
      body: {
        userId: physician.id.toString(),
      },
    });
    if (startResult.status === APIStatus.success && startResult.value) {
      openConversation(startResult.value.id.toString());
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
      />

      {isWide ? (
        <View style={styles.wideShell}>
          <View style={styles.wideSidebar}>
            <ScrollView
              style={styles.wideSidebarScroll}
              contentContainerStyle={styles.wideSidebarScrollContent}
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
              <View style={styles.searchContainerWide}>
                <SearchBar
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder={content('chat.messages.searchConversations')}
                />
              </View>

              {showExtendedProfile && (
                <ApiStatusView
                  status={physiciansStatus}
                  placeholderItemStyle={{
                    width: 136,
                    minHeight: 72,
                    borderRadius: 14,
                  }}
                  placeholderContainerStyle={{
                    paddingHorizontal: Sizes.spacing.lg,
                  }}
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

              <ApiStatusView
                status={currentUser ? conversationsStatus : currentUserStatus}
                placeholderItemStyle={{ minHeight: 72, borderRadius: 14 }}
                placeholderContainerStyle={{
                  paddingHorizontal: 0,
                }}
                placeholderCount={5}
              >
                {currentUser ? (
                  <ConversationsView
                    conversations={conversations}
                    searchQuery={searchQuery}
                    currentUser={currentUser}
                    activeConversationId={selectedConversationId ?? undefined}
                    onConversationPress={(conversation) => {
                      openConversation(conversation.id.toString());
                    }}
                  />
                ) : null}
              </ApiStatusView>
            </ScrollView>
          </View>

          <View style={styles.wideChatPane}>
            <View
              style={[
                styles.wideChatCard,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              {selectedConversationId ? (
                <ChatThread
                  conversationId={selectedConversationId}
                  embedded
                  onBack={() => {
                    router.replace('/(tabs)/messages');
                  }}
                />
              ) : (
                <EmptyState
                  icon="chatbubbles-outline"
                  title={content('chat.messages.conversations')}
                  description={content('chat.startConversation')}
                />
              )}
            </View>
          </View>
        </View>
      ) : (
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
              placeholderContainerStyle={{
                paddingHorizontal: 0,
              }}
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
            placeholderContainerStyle={{
              paddingHorizontal: Sizes.spacing.lg,
            }}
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
      )}

      {/* Floating Action Button */}
      {!isWide ? (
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
      ) : null}

      {/* New Message Modal */}
      <NewMessageModal
        visible={newMessageModalVisible}
        physicians={physicians}
        onClose={handleCloseNewMessage}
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
  wideShell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
    gap: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  wideSidebar: {
    width: 420,
    flexShrink: 0,
    minHeight: 0,
  },
  wideSidebarScroll: {
    flex: 1,
    minHeight: 0,
  },
  wideSidebarScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainerWide: {
    paddingBottom: Sizes.spacing.sm,
  },
  wideChatPane: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    paddingBottom: Sizes.spacing.lg,
  },
  wideChatCard: {
    flex: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    minHeight: 0,
  },
  fabWide: {
    left: Sizes.spacing.xxxl,
    right: 'auto',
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
