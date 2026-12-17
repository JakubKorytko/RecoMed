import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { subscribeToConversationListChanges } from '#app/Chat/events';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import {
  APIStatus,
  callAPI,
  APISessionCache,
  useAPI,
  useRevalidateOnFocus,
} from '@api';
import { mergeParams, MESSAGES_TAB_PARAM_KEYS } from '@src/utils/mergeParams';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import useOnChange from '@src/hooks/useOnChange';
import applyConversationListPatch from './applyConversationListPatch';
import type { LooseSearchParams } from '@src/utils/mergeParams';
import type {
  MessagesScreenData,
  MessagesScreenViewModel,
  ConversationListPatch,
} from './types';
import type { APITypes, KeepFetchedDataOption } from '@api';

/** Conversation list can stay cached; message bodies must refetch after sends. */
const MESSAGES_TAB_KEEP_FETCHED_DATA: KeepFetchedDataOption = [
  'messages$getConversations',
  'user$getAllPhysicians',
];

const MESSAGES_TAB_ROUTES = ['/messages', '/(tabs)/messages'] as const;

function useMessagesScreen(): MessagesScreenViewModel {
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
    revalidate: revalidateConversations,
  } = useAPI('messages$getConversations', { placeholder: [] });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
    revalidate: revalidatePhysicians,
  } = useAPI('user$getAllPhysicians', { placeholder: [] });
  const { currentUser, currentUserStatus } = useDataBank();

  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);
  const [patchedConversations, setPatchedConversations] = useState<
    APITypes.Messages.Conversation[] | null
  >(null);

  const displayConversations = patchedConversations ?? conversations;
  // eslint-disable-next-line no-restricted-syntax -- Latest list for optimistic patches inside debounced socket handlers
  const conversationsRef = useRef(conversations);

  useLayoutEffect(() => {
    conversationsRef.current = conversations;
  });

  const clearPatches = () => setPatchedConversations(null);
  useOnChange([conversations], clearPatches, { skipMount: true });

  const replaceMessagesParams = (
    patch: LooseSearchParams,
    options?: { keepFetchedData?: KeepFetchedDataOption },
  ) => {
    router.replace(
      {
        pathname: '/(tabs)/messages',
        params: mergeParams(
          patch,
          { keys: MESSAGES_TAB_PARAM_KEYS },
          globalSearchParams,
          searchParams,
        ),
      },
      options?.keepFetchedData
        ? { keepFetchedData: options.keepFetchedData }
        : undefined,
    );
  };

  const openConversation = (conversationId: string) => {
    if (isWide) {
      replaceMessagesParams(
        { chatId: conversationId },
        { keepFetchedData: MESSAGES_TAB_KEEP_FETCHED_DATA },
      );
      return;
    }
    router.push(`/messages/${conversationId}`);
  };

  const startConversationWithPhysician = async (
    physician: APITypes.User.UserPhysicianListItem,
  ) => {
    const startResult = await callAPI('messages$startConversation', {
      body: {
        userId: physician.id.toString(),
      },
    });
    if (startResult.status === APIStatus.success && startResult.value) {
      APISessionCache.invalidateConversations();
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
      isWide ? undefined : { keepFetchedData: MESSAGES_TAB_KEEP_FETCHED_DATA },
    );
  };

  useRevalidateOnFocus(
    MESSAGES_TAB_ROUTES,
    revalidateConversations,
    revalidatePhysicians,
  );

  useOnChange([shouldOpenComposer], () => {
    if (shouldOpenComposer) {
      setNewMessageModalVisible(true);
    }
  });

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;

    const onConversationListChange = (patch?: ConversationListPatch) => {
      if (patch?.conversationId) {
        setPatchedConversations((prev) =>
          applyConversationListPatch(prev ?? conversationsRef.current, patch, {
            activeConversationId: selectedConversationId,
            currentUserId: currentUser?.id,
          }),
        );
      }

      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        void revalidateConversations();
      }, 200);
    };

    const unsubscribe = subscribeToConversationListChanges(
      onConversationListChange,
    );

    return () => {
      unsubscribe();
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };
  }, [currentUser?.id, revalidateConversations, selectedConversationId]);

  const unreadCount = displayConversations.reduce(
    (sum, conversation) => sum + conversation.unreadCount,
    0,
  );

  const layout: MessagesScreenData = {
    conversations: {
      items: displayConversations,
      status: conversationsStatus,
      selectedId: selectedConversationId,
      onOpen: openConversation,
    },
    physicians: {
      items: physicians,
      status: physiciansStatus,
      onStartConversation: startConversationWithPhysician,
    },
    user: {
      current: currentUser,
      status: currentUserStatus,
      showExtendedProfile: shouldShowOnlineIndicators(),
    },
    search: { query: searchQuery, onChange: setSearchQuery },
    refresh: { refreshing, onRefresh },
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
    onFabPress: () => setNewMessageModalVisible(true),
    newMessageModalVisible,
    modalPhysicians: physicians,
    onCloseNewMessageModal: () => {
      setNewMessageModalVisible(false);
      if (shouldOpenComposer) {
        replaceMessagesParams(
          { compose: undefined },
          { keepFetchedData: MESSAGES_TAB_KEEP_FETCHED_DATA },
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
