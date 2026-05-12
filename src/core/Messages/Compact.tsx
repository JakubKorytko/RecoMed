import React from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import ConversationsView from '#app/Community/ConversationsView';
import OnlinePhysicians from '#app/Community/OnlinePhysicians';
import SearchBar from '@components/SearchBar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { MessagesScreenData } from './types';

function MessagesCompact({
  conversations,
  conversationsStatus,
  currentUser,
  currentUserStatus,
  physicians,
  physiciansStatus,
  refreshing,
  searchQuery,
  setSearchQuery,
  showExtendedProfile,
  onRefresh,
  handleNewConversation,
}: MessagesScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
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
      <View style={styles.searchContainer}>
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
      ) : null}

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
  );
}

export default MessagesCompact;
