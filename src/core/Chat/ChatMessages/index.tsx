import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import FlatList from '@components/FlatList';
import ChatEmptyState from '#app/Chat/ChatEmptyState';
import ChatMessageItem from '#app/Chat/ChatMessageItem';
import {
  buildListModel,
  CHAT_INITIAL_RENDER_CAP,
  CHAT_LIST_WINDOW_SIZE,
  CHAT_MAX_RENDER_BATCH,
  messageNeedsDateHeader,
  messagesListFingerprint,
} from '#app/Chat/ChatMessages/helpers';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useOnChange from '@src/hooks/useOnChange';
import { APIStatus } from '@api';
import Sizes from '@src/theme/sizes';
import useKeyboardListInset from './useKeyboardListInset';
import styles from './styles';
import type { ListRenderItemInfo } from 'react-native';
import type { ChatListModel, ChatMessagesProps } from './types';
import type { APITypes } from '@api';

function shouldAnimateIn({
  item,
  initialIds,
}: {
  item: APITypes.Messages.Message;
  initialIds: Set<number> | null;
}) {
  if (initialIds === null || initialIds.has(item.id)) return false;
  // Own messages animate only while optimistic; the confirmed copy swaps in quietly.
  return item.isOwn ? item.id < 0 : true;
}

function ChatMessages({
  status,
  messages,
  otherUser,
  onReportMessage,
  aboveTabBar,
}: ChatMessagesProps) {
  const keyboardInset = useKeyboardListInset(aboveTabBar);
  const [listModel, setListModel] = useState<ChatListModel>(() =>
    buildListModel(messages),
  );
  const { isWide } = useResponsiveLayout();
  const [initialIds, setInitialIds] = useState<Set<number> | null>(null);

  useOnChange([status], () => {
    if (initialIds === null && status === APIStatus.success) {
      setInitialIds(new Set(messages.map((message) => message.id)));
    }
  });

  useOnChange(
    [messages],
    () => {
      if (listModel.fingerprint !== messagesListFingerprint(messages)) {
        setListModel(buildListModel(messages));
      }
    },
    { skipMount: true },
  );

  // eslint-disable-next-line no-restricted-syntax -- Stable FlatList renderItem avoids row recycle blinks when layout shifts without message data changes
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<APITypes.Messages.Message>) => {
      const older = listModel.olderNeighbor.get(item.id);
      const showDate = messageNeedsDateHeader(item, older);
      return (
        <ChatMessageItem
          invertCellVerticalOrder
          animateIn={shouldAnimateIn({ item, initialIds })}
          item={item}
          isOwn={Boolean(item.isOwn)}
          showDate={showDate}
          showAvatar={showDate || !older || Boolean(older.isOwn)}
          otherUser={otherUser}
          onReport={onReportMessage}
        />
      );
    },
    [listModel, otherUser, onReportMessage, initialIds],
  );

  return (
    <ApiStatusView
      status={status}
      placeholderItemStyle={{ minHeight: 54, borderRadius: 14, width: 110 }}
      placeholderCount={4}
      viewStyle={{ flex: 1 }}
      placeholderContainerStyle={{ flex: 1, padding: 10 }}
      placeholderSpecificStyles={{
        1: {
          width: 160,
        },
        2: {
          width: 130,
          alignSelf: 'flex-end',
        },
      }}
    >
      {messages.length === 0 ? (
        <View style={styles.emptyListFill}>
          <ChatEmptyState otherUser={otherUser} />
        </View>
      ) : (
        <FlatList
          scrollBarPadding={16}
          showsVerticalScrollIndicator={isWide}
          inverted
          data={listModel.inverted}
          initialNumToRender={Math.min(
            listModel.inverted.length,
            CHAT_INITIAL_RENDER_CAP,
          )}
          maxToRenderPerBatch={Math.min(
            listModel.inverted.length,
            CHAT_MAX_RENDER_BATCH,
          )}
          windowSize={CHAT_LIST_WINDOW_SIZE}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          removeClippedSubviews={false}
          contentContainerStyle={[
            styles.messagesList,
            { paddingTop: Sizes.spacing.md + keyboardInset },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
        />
      )}
    </ApiStatusView>
  );
}

export default ChatMessages;
