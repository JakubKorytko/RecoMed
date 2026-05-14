// eslint-disable-next-line no-restricted-imports -- FlatList needs an imperative ref to scroll to the latest message.
import React, { useRef } from 'react';
import { FlatList } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import ChatEmptyState from '#app/Chat/ChatEmptyState';
import ChatMessageItem from '#app/Chat/ChatMessageItem';
import styles from './styles';
import type { ChatMessagesProps } from './types';
import type { APITypes } from '@api';

function ChatMessages({
  status,
  messages,
  otherUser,
  onReportMessage,
}: ChatMessagesProps) {
  const listRef = useRef<FlatList<APITypes.Messages.Message>>(null);

  const shouldShowDate = (
    currentMsg: APITypes.Messages.Message,
    prevMsg?: APITypes.Messages.Message,
  ) => {
    if (!prevMsg) return true;
    const currentDate = new Date(currentMsg.createdAt).toDateString();
    const prevDate = new Date(prevMsg.createdAt).toDateString();
    return currentDate !== prevDate;
  };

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
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <ChatMessageItem
            item={item}
            isOwn={Boolean(item.isOwn)}
            showDate={shouldShowDate(item, messages[index - 1])}
            otherUser={otherUser}
            onReport={onReportMessage}
          />
        )}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => listRef.current?.scrollToEnd()}
        ListEmptyComponent={<ChatEmptyState otherUser={otherUser} />}
      />
    </ApiStatusView>
  );
}

export default ChatMessages;
