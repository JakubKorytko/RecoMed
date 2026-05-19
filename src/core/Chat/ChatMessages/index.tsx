import React, { useCallback, useLayoutEffect, useState } from 'react';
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
import styles from './styles';
import type { ListRenderItemInfo } from 'react-native';
import type { ChatListModel, ChatMessagesProps } from './types';
import type { APITypes } from '@api';

function ChatMessages({
  status,
  messages,
  otherUser,
  onReportMessage,
}: ChatMessagesProps) {
  const [listModel, setListModel] = useState<ChatListModel>(() =>
    buildListModel(messages),
  );
  const { isWide } = useResponsiveLayout();

  useLayoutEffect(() => {
    const nextFp = messagesListFingerprint(messages);
    setListModel((prev) => {
      if (prev.fingerprint === nextFp) {
        return prev;
      }
      return buildListModel(messages);
    });
  }, [messages]);

  // eslint-disable-next-line no-restricted-syntax -- Stable FlatList renderItem avoids row recycle blinks when layout shifts without message data changes
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<APITypes.Messages.Message>) => (
      <ChatMessageItem
        invertCellVerticalOrder
        item={item}
        isOwn={Boolean(item.isOwn)}
        showDate={messageNeedsDateHeader(
          item,
          listModel.olderNeighbor.get(item.id),
        )}
        otherUser={otherUser}
        onReport={onReportMessage}
      />
    ),
    [listModel, otherUser, onReportMessage],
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
          contentContainerStyle={styles.messagesList}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </ApiStatusView>
  );
}

export default ChatMessages;
