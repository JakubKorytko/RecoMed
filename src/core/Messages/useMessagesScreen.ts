import {
  useGlobalSearchParams,
  useLocalSearchParams,
  usePathname,
} from 'expo-router';
import { useEffect, useState } from 'react';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { APIStatus, callAPI, DataPreserve, useAPI } from '@api';
import { mergeParams, MESSAGES_TAB_PARAM_KEYS } from '@src/utils/mergeParams';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { LooseSearchParams } from '@src/utils/mergeParams';
import type { MessagesScreenData, MessagesScreenViewModel } from './types';
import type { APITypes } from '@api';

function useMessagesScreen(): MessagesScreenViewModel {
  const pathname = usePathname();
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();
  const globalSearchParams = useGlobalSearchParams();
  const searchParams = useLocalSearchParams<{
    chatId?: string | string[];
    compose?: string | string[];
    panel?: string | string[];
  }>();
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
  } = useAPI('messages$getConversations', { placeholder: [] });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians', { placeholder: [] });
  const { currentUser, currentUserStatus } = useDataBank();

  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);

  const replaceMessagesParams = (
    patch: LooseSearchParams,
    options?: { keepFetchedData?: true },
  ) => {
    router.replace(
      {
        pathname: '/(tabs)/messages',
        params: mergeParams(
          patch,
          { keys: MESSAGES_TAB_PARAM_KEYS },
          globalSearchParams as LooseSearchParams,
          searchParams as LooseSearchParams,
        ),
      },
      options?.keepFetchedData ? { keepFetchedData: true } : undefined,
    );
  };

  const openConversation = (conversationId: string) => {
    if (isWide) {
      replaceMessagesParams(
        { chatId: conversationId },
        { keepFetchedData: true },
      );
      return;
    }
    router.push(`/messages/${conversationId}`);
  };

  const startConversationWithPhysician = async (
    physician: APITypes.User.User,
  ) => {
    const startResult = await callAPI('messages$startConversation', {
      body: {
        userId: physician.id.toString(),
      },
    });
    if (startResult.status === APIStatus.success && startResult.value) {
      openConversation(startResult.value.id.toString());
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchConversations();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const onWideBack = () => {
    replaceMessagesParams(
      { chatId: undefined, compose: undefined },
      isWide ? undefined : { keepFetchedData: true },
    );
  };

  useEffect(() => {
    const onMessagesRoute =
      pathname === '/messages' || pathname === '/(tabs)/messages';
    if (!onMessagesRoute) {
      return;
    }
    if (DataPreserve.shouldSuppressMountRefetch()) {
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

  const unreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const layout: MessagesScreenData = {
    conversations,
    conversationsStatus,
    currentUser,
    currentUserStatus,
    physicians,
    physiciansStatus,
    refreshing,
    searchQuery,
    setSearchQuery,
    selectedConversationId,
    showExtendedProfile: shouldShowOnlineIndicators(),
    onRefresh,
    openConversation,
    handleNewConversation: startConversationWithPhysician,
    onWideBack,
  };

  return {
    isWide,
    headerTitle: content('chat.messages.title'),
    headerSubtitle:
      unreadCount > 0
        ? content('chat.messages.unreadCount', unreadCount)
        : content('chat.messages.allCaughtUp'),
    layout,
    fabVisible: !isWide,
    onFabPress: () => {
      setNewMessageModalVisible(true);
    },
    newMessageModalVisible,
    modalPhysicians: physicians,
    onCloseNewMessageModal: () => {
      setNewMessageModalVisible(false);
      if (shouldOpenComposer) {
        replaceMessagesParams(
          { compose: undefined },
          { keepFetchedData: true },
        );
      }
    },
    onSelectPhysicianFromModal: (physician) => {
      void (async () => {
        setNewMessageModalVisible(false);
        await startConversationWithPhysician(physician);
      })();
    },
  };
}

export default useMessagesScreen;
export type { MessagesScreenViewModel };
