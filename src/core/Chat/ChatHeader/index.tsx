import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import {
  shouldShowChatExpandedActions,
  shouldShowOnlineIndicators,
} from '@src/utils/featureFlags';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useHeaderTopPadding } from '@src/utils/useComposerBottomPadding';
import styles from './styles';
import type { ChatHeaderProps } from './types';

function ChatHeader({
  otherUser,
  onBack,
  onCall,
  onReportProfile,
  onMoreOptions,
}: ChatHeaderProps) {
  const router = useAppRouter();
  const headerTopPadding = useHeaderTopPadding();
  const { colors } = useTheme();
  const { content } = useContent();
  const showExpandedChatActions = shouldShowChatExpandedActions();
  const showOnlineStatus = shouldShowOnlineIndicators();

  return (
    <View
      style={[
        styles.headerContainer,
        {
          paddingTop: headerTopPadding,
          backgroundColor: colors.background.secondary,
          borderBottomColor: colors.border.default,
        },
      ]}
    >
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.headerProfile}
        onPress={() => router.push(`/physicians/${otherUser.id}`)}
      >
        <Avatar
          name={otherUser.name}
          uri={otherUser.avatar}
          size="md"
          isOnline={otherUser.isOnline}
          showStatus
        />
        <View style={styles.headerInfo}>
          <Text style={[styles.headerName, { color: colors.text.primary }]}>
            {otherUser.name}
          </Text>
          {showOnlineStatus ? (
            <Text
              style={[
                styles.headerStatus,
                {
                  color: otherUser.isOnline
                    ? colors.success
                    : colors.text.secondary,
                },
              ]}
            >
              {otherUser.isOnline
                ? content('chat.online')
                : content('chat.offline')}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
      <View style={styles.headerActions}>
        {showExpandedChatActions ? (
          <TouchableOpacity style={styles.headerAction} onPress={onCall}>
            <Ionicons
              name="call-outline"
              size={22}
              color={colors.text.primary}
            />
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity style={styles.headerAction} onPress={onReportProfile}>
          <Ionicons name="flag-outline" size={22} color={colors.error} />
        </TouchableOpacity>
        {showExpandedChatActions ? (
          <TouchableOpacity style={styles.headerAction} onPress={onMoreOptions}>
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color={colors.text.primary}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

export default ChatHeader;
