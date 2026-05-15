import { Ionicons } from '@expo/vector-icons';
import {
  useGlobalSearchParams,
  useLocalSearchParams,
  usePathname,
  useRouter,
} from 'expo-router';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import NewMessageModal from '#app/Community/NewMessageModal';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { APIStatus, callAPI, useAPI } from '@api';
import { mergeParams, MESSAGES_TAB_PARAM_KEYS } from '@src/utils/mergeParams';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import MessagesWide from '#app/Messages/Wide';
import MessagesCompact from '#app/Messages/Compact';
import styles from '#app/Messages/styles';
import type { LooseSearchParams } from '@src/utils/mergeParams';
import type { APITypes } from '@api';

function MessagesScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { isWide } = useResponsiveLayout();
  const globalSearchParams = useGlobalSearchParams();
  const searchParams = useLocalSearchParams<{
    chatId?: string | string[];
    compose?: string | string[];
    panel?: string | string[];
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
      router.replace({
        pathname: '/(tabs)/messages',
        params: mergeParams(
          { compose: undefined },
          { keys: MESSAGES_TAB_PARAM_KEYS },
          globalSearchParams as LooseSearchParams,
          searchParams as LooseSearchParams,
        ),
      });
    }
  };

  const openConversation = (conversationId: string) => {
    if (isWide) {
      router.replace({
        pathname: '/(tabs)/messages',
        params: mergeParams(
          { chatId: conversationId },
          { keys: MESSAGES_TAB_PARAM_KEYS },
          globalSearchParams as LooseSearchParams,
          searchParams as LooseSearchParams,
        ),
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
        <MessagesWide
          conversations={conversations}
          conversationsStatus={conversationsStatus}
          currentUser={currentUser}
          currentUserStatus={currentUserStatus}
          physicians={physicians}
          physiciansStatus={physiciansStatus}
          refreshing={refreshing}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedConversationId={selectedConversationId}
          showExtendedProfile={showExtendedProfile}
          onRefresh={onRefresh}
          openConversation={openConversation}
          handleNewConversation={handleNewConversation}
          onWideBack={() => {
            router.replace({
              pathname: '/(tabs)/messages',
              params: mergeParams(
                { chatId: undefined, compose: undefined },
                { keys: MESSAGES_TAB_PARAM_KEYS },
                globalSearchParams as LooseSearchParams,
                searchParams as LooseSearchParams,
              ),
            });
          }}
        />
      ) : (
        <MessagesCompact
          conversations={conversations}
          conversationsStatus={conversationsStatus}
          currentUser={currentUser}
          currentUserStatus={currentUserStatus}
          physicians={physicians}
          physiciansStatus={physiciansStatus}
          refreshing={refreshing}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedConversationId={selectedConversationId}
          showExtendedProfile={showExtendedProfile}
          onRefresh={onRefresh}
          openConversation={openConversation}
          handleNewConversation={handleNewConversation}
          onWideBack={() => {
            router.replace({
              pathname: '/(tabs)/messages',
              params: mergeParams(
                { chatId: undefined, compose: undefined },
                { keys: MESSAGES_TAB_PARAM_KEYS },
                globalSearchParams as LooseSearchParams,
                searchParams as LooseSearchParams,
              ),
            });
          }}
        />
      )}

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

export default MessagesScreen;
