import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@components/Header';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import OnlinePhysicians from '#app/Community/OnlinePhysicians';
import NewMessageModal from '#app/Community/NewMessageModal';
import ConversationsView from '#app/Community/ConversationsView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI, useAPI } from '@api';
import type { APITypes } from '@api';

function MessagesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    value: conversations,
    status: conversationsStatus,
    refresh: refetchConversations,
  } = useAPI('messages$getConversations');
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians');
  const { currentUser } = useDataBank();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);

  const handleNewMessage = () => {
    setNewMessageModalVisible(true);
  };

  const handleSelectPhysician = (physician: APITypes.User.User) => {
    router.push(`/chat/new-${physician.id}`);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchConversations();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const handleNewConversation = async (physician: APITypes.User.User) => {
    // In a real app, this would create or find existing conversation
    await callAPI('messages$startConversation', {
      body: {
        userId: physician.id.toString(),
      },
    });
    router.push(`/chat/new-${physician.id}`);
  };

  if (
    !currentUser ||
    conversationsStatus === APIStatus.loading ||
    physiciansStatus === APIStatus.loading ||
    !conversations ||
    !physicians
  ) {
    return (
      <LoadingSpinner
        fullScreen
        message={content('chat.messages.loadingMessages')}
      />
    );
  }

  const unreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('chat.messages.title')}
        subtitle={
          unreadCount > 0
            ? content('chat.messages.unreadCount', unreadCount)
            : content('chat.messages.allCaughtUp')
        }
        rightAction={{
          icon: 'create-outline',
          onPress: handleNewMessage,
        }}
      />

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
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={content('chat.messages.searchConversations')}
          />
        </View>

        {/* Online Physicians */}
        <OnlinePhysicians
          physicians={physicians}
          onPhysicianPress={(physician) => {
            void handleNewConversation(physician);
          }}
        />

        {/* Conversations */}
        <ConversationsView
          conversations={conversations}
          searchQuery={searchQuery}
          currentUser={currentUser}
        />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={handleNewMessage}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* New Message Modal */}
      <NewMessageModal
        visible={newMessageModalVisible}
        physicians={physicians}
        onClose={() => setNewMessageModalVisible(false)}
        onSelectPhysician={handleSelectPhysician}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default MessagesScreen;
