import { useGlobalSearchParams, useLocalSearchParams } from 'expo-router';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { subscribeToConversationListChanges } from '#app/Chat/events';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { callAPI, useAPI, usePagedList, useRevalidateOnFocus } from '@api';
import { mergeParams, MESSAGES_TAB_PARAM_KEYS } from '@src/utils/mergeParams';
import useOnChange from '@src/hooks/useOnChange';
import applyConversationListPatch from './applyConversationListPatch';
import getHeaderSubtitle from './getHeaderSubtitle';
import useNarrowChatRedirect from './useNarrowChatRedirect';
import useStartConversation from './useStartConversation';
import type { LooseSearchParams } from '@src/utils/mergeParams';
import type {
  MessagesScreenData,
  MessagesScreenViewModel,
  ConversationListPatch,
} from './types';
import type { APITypes, KeepFetchedDataOption } from '@api';

/** The physician list can stay cached; message bodies must refetch after sends. */
const MESSAGES_TAB_KEEP_FETCHED_DATA: KeepFetchedDataOption = [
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
    items: conversations,
    status: conversationsStatus,
    loadMore: loadMoreConversations,
    refresh: refetchConversations,
    revalidate: revalidateConversations,
  } = usePagedList<APITypes.Messages.Conversation>(
    'messages$getConversationsPage',
    'all',
    (page) => callAPI('messages$getConversationsPage', { page }),
  );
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

  // eslint-disable-next-line no-restricted-syntax -- A new page must not cancel a pending socket refresh
  const revalidateRef = useRef(revalidateConversations);

  useLayoutEffect(() => {
    conversationsRef.current = conversations;
    revalidateRef.current = revalidateConversations;
  });

  useOnChange([conversations], () => setPatchedConversations(null), {
    skipMount: true,
  });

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
        { chatId: conversationId, compose: undefined },
        { keepFetchedData: MESSAGES_TAB_KEEP_FETCHED_DATA },
      );
      return;
    }
    router.push(`/messages/${conversationId}`);
  };

  const startConversationWithPhysician = useStartConversation(openConversation);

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

  // The search box filters loaded rows, so it pulls in the remaining pages.
  useEffect(() => {
    if (searchQuery) void loadMoreConversations();
  }, [searchQuery, conversations, loadMoreConversations]);

  useNarrowChatRedirect(isWide ? null : selectedConversationId);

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
        void revalidateRef.current();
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
  }, [currentUser?.id, selectedConversationId]);

  const layout: MessagesScreenData = {
    conversations: {
      items: displayConversations,
      status: conversationsStatus,
      selectedId: selectedConversationId,
      onOpen: openConversation,
      onEndReached: () => {
        void loadMoreConversations();
      },
    },
    physicians: {
      items: physicians,
      status: physiciansStatus,
      onStartConversation: startConversationWithPhysician,
    },
    user: {
      current: currentUser,
      status: currentUserStatus,
    },
    search: { query: searchQuery, onChange: setSearchQuery },
    refresh: { refreshing, onRefresh },
    onWideBack,
    onNewMessage: () => setNewMessageModalVisible(true),
  };

  return {
    isWide,
    headerTitle: content('chat.messages.title'),
    headerSubtitle: getHeaderSubtitle(
      conversationsStatus,
      displayConversations,
      content,
    ),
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
