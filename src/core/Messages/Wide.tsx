import React from 'react';
import { RefreshControl, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import useEndReached from '@src/hooks/useEndReached';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import EmptyState from '@components/EmptyState';
import SearchBar from '@components/SearchBar';
import ChatThread from '#app/Chat/ChatThread';
import ConversationsView from '#app/Community/ConversationsView';
import OnlinePhysicians from '#app/Community/OnlinePhysicians';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { MessagesScreenData } from './types';

function MessagesWide({
  conversations,
  physicians,
  user,
  search,
  refresh,
  onWideBack,
  onNewMessage,
}: MessagesScreenData) {
  const endReached = useEndReached(conversations.onEndReached);
  const { colors } = useTheme();
  const { content } = useContent();
  const retry = () => {
    void refresh.onRefresh();
  };

  return (
    <View style={styles.wideShell}>
      <View
        style={[
          styles.wideSidebar,
          {
            backgroundColor: colors.background.secondary,
            borderRightColor: colors.border.default,
          },
        ]}
      >
        <ScrollView
          style={styles.wideSidebarScroll}
          {...endReached}
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.wideSidebarScrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refresh.refreshing}
              onRefresh={() => {
                void refresh.onRefresh();
              }}
              tintColor={colors.primary[500]}
            />
          }
        >
          <View style={styles.searchContainerWide}>
            <SearchBar
              value={search.query}
              onChangeText={search.onChange}
              placeholder={content('chat.messages.searchConversations')}
            />
          </View>

          <ApiStatusGroup onRetry={retry}>
            <ApiStatusView
              status={physicians.status}
              onRetry={retry}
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
                physicians={physicians.items}
                onPhysicianPress={(physician) => {
                  void physicians.onStartConversation(physician);
                }}
              />
            </ApiStatusView>

            <ApiStatusView
              status={user.current ? conversations.status : user.status}
              onRetry={retry}
              placeholderItemStyle={{ minHeight: 72, borderRadius: 14 }}
              placeholderContainerStyle={{
                paddingHorizontal: 0,
              }}
              placeholderCount={5}
            >
              {user.current ? (
                <ConversationsView
                  conversations={conversations.items}
                  searchQuery={search.query}
                  onClearSearch={() => search.onChange('')}
                  currentUser={user.current}
                  activeConversationId={conversations.selectedId ?? undefined}
                  onConversationPress={(conversation) => {
                    conversations.onOpen(conversation.id.toString());
                  }}
                />
              ) : null}
            </ApiStatusView>
          </ApiStatusGroup>
        </ScrollView>
      </View>

      <View style={styles.wideChatPane}>
        <View
          style={[
            styles.wideChatCard,
            { backgroundColor: colors.background.primary },
          ]}
        >
          {conversations.selectedId ? (
            <Animated.View
              key={conversations.selectedId}
              entering={FadeIn.duration(220)}
              style={styles.threadFill}
            >
              <ChatThread
                conversationId={conversations.selectedId}
                embedded
                onBack={onWideBack}
              />
            </Animated.View>
          ) : (
            <EmptyState
              icon="chatbubbles-outline"
              title={content('chat.messages.selectConversation')}
              description={content(
                'chat.messages.selectConversationDescription',
              )}
              actionLabel={content('chat.messages.newMessage')}
              onAction={onNewMessage}
            />
          )}
        </View>
      </View>
    </View>
  );
}

export default MessagesWide;
