import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppRouter } from '@navigation';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import EmptyState from '@components/EmptyState';
import ConversationItem from '@components/ConversationItem';
import styles from './styles';
import { getFilteredConversations } from './helpers';
import type { EmptyStateProps } from '@components/EmptyState/types';
import type { APITypes } from '@api';
import type { ConversationFilter } from '@src/types/filters';
import type { ConversationsViewProps } from './types';

const ConversationsView = ({
  conversations,
  searchQuery,
  currentUser,
  activeConversationId,
  onConversationPress,
  onClearSearch,
}: ConversationsViewProps) => {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const [activeFilter, setActiveFilter] = useState<ConversationFilter>('all');

  const filteredConversations = getFilteredConversations({
    currentUser,
    conversations,
    searchQuery,
    activeFilter,
  });

  const handleConversationPress = (
    conversation: APITypes.Messages.Conversation,
  ) => {
    if (onConversationPress) {
      onConversationPress(conversation);
      return;
    }
    router.push(`/messages/${conversation.id}`);
  };

  let emptyState: EmptyStateProps = {
    icon: 'chatbubbles-outline',
    title: content('chat.messages.noConversationsYet'),
    description: content('chat.messages.noConversationsDescription'),
    actionLabel: content('chat.messages.findColleagues'),
    onAction: () => router.push('/(tabs)/community'),
  };
  if (searchQuery) {
    emptyState = {
      icon: 'search-outline',
      title: content('chat.messages.noMatchesFor', searchQuery),
      description: content('chat.messages.tryAdjustingSearch'),
      actionLabel: onClearSearch
        ? content('chat.messages.clearSearch')
        : undefined,
      onAction: onClearSearch,
    };
  } else if (activeFilter !== 'all') {
    emptyState = {
      icon: 'chatbubbles-outline',
      title: content(
        activeFilter === 'unread'
          ? 'chat.messages.noUnread'
          : 'chat.messages.noArchived',
      ),
      description: content(
        activeFilter === 'unread'
          ? 'chat.messages.noUnreadDescription'
          : 'chat.messages.noArchivedDescription',
      ),
      actionLabel: content('chat.messages.showAll'),
      onAction: () => setActiveFilter('all'),
    };
  }

  return (
    <View style={styles.section}>
      <View style={[styles.header, isWide ? styles.headerWide : null]}>
        <Text
          style={[
            styles.sectionTitle,
            isWide ? styles.sectionTitleWide : null,
            { color: colors.text.tertiary },
          ]}
        >
          {content('chat.messages.conversations')}
        </Text>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() =>
            showModal({
              title: content('chat.messages.filterConversations'),
              message: content('chat.messages.showWhichConversations'),
              icon: 'filter',
              buttons: [
                {
                  text: content('chat.messages.all'),
                  primary: activeFilter === 'all',
                  onPress: () => setActiveFilter('all'),
                },
                {
                  text: content('chat.messages.unread'),
                  primary: activeFilter === 'unread',
                  onPress: () => setActiveFilter('unread'),
                },
                {
                  text: content('chat.messages.archived'),
                  primary: activeFilter === 'archived',
                  onPress: () => setActiveFilter('archived'),
                },
                { text: content('common.cancel'), style: 'cancel' },
              ],
            })
          }
        >
          <Text
            style={[styles.filterButtonText, { color: colors.primary[500] }]}
          >
            {(() => {
              if (activeFilter === 'all') return content('chat.messages.all');
              if (activeFilter === 'unread')
                return content('chat.messages.unread');
              return content('chat.messages.archived');
            })()}
          </Text>
          <Ionicons name="chevron-down" size={14} color={colors.primary[500]} />
        </TouchableOpacity>
      </View>

      {filteredConversations.length === 0 ? (
        <EmptyState {...emptyState} />
      ) : (
        <View
          style={[
            styles.list,
            isWide ? styles.listWide : null,
            isWide
              ? null
              : {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
          ]}
        >
          {filteredConversations.map(
            (conversation: APITypes.Messages.Conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                onPress={() => handleConversationPress(conversation)}
                isActive={activeConversationId === conversation.id.toString()}
              />
            ),
          )}
        </View>
      )}
    </View>
  );
};

export default ConversationsView;
