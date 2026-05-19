import React from 'react';
import { RefreshControl, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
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
  conversationsStatus,
  currentUser,
  currentUserStatus,
  physicians,
  physiciansStatus,
  refreshing,
  searchQuery,
  setSearchQuery,
  selectedConversationId,
  showExtendedProfile,
  onRefresh,
  openConversation,
  handleNewConversation,
  onWideBack,
}: MessagesScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.wideShell}>
      <View style={styles.wideSidebar}>
        <ScrollView
          style={styles.wideSidebarScroll}
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.wideSidebarScrollContent}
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

          {showExtendedProfile ? (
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
          ) : null}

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
            { backgroundColor: colors.background.primary },
          ]}
        >
          {selectedConversationId ? (
            <ChatThread
              conversationId={selectedConversationId}
              embedded
              onBack={onWideBack}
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
  );
}

export default MessagesWide;
