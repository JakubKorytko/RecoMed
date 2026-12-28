import React from 'react';
import { RefreshControl, View } from 'react-native';
import useEndReached from '@src/hooks/useEndReached';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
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
  physicians,
  user,
  search,
  refresh,
}: MessagesScreenData) {
  const endReached = useEndReached(conversations.onEndReached);
  const { colors } = useTheme();
  const { content } = useContent();
  const retry = () => {
    void refresh.onRefresh();
  };

  return (
    <ScrollView
      style={styles.scrollView}
      {...endReached}
      contentContainerStyle={styles.scrollContent}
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
      <View style={styles.searchContainer}>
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
            paddingHorizontal: 0,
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
            paddingHorizontal: Sizes.spacing.lg,
          }}
          placeholderCount={5}
        >
          {user.current ? (
            <ConversationsView
              conversations={conversations.items}
              searchQuery={search.query}
              onClearSearch={() => search.onChange('')}
              currentUser={user.current}
            />
          ) : null}
        </ApiStatusView>
      </ApiStatusGroup>
    </ScrollView>
  );
}

export default MessagesCompact;
