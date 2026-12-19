import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import {
  shouldShowChatExpandedActions,
  shouldShowOnlineIndicators,
} from '@src/utils/featureFlags';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { capitalize } from '@src/utils/formatters';
import { useTheme } from '@src/context/ThemeContext';
import { useHeaderTopPadding } from '@src/utils/useComposerBottomPadding';
import META_SEPARATOR from '@src/constants/separators';
import styles from './styles';
import type { ChatHeaderProps } from './types';

function ChatHeader({
  otherUser,
  onBack,
  showBack = true,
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
  const { showModal } = useModal();
  const hover = { backgroundColor: colors.background.card };

  const openMenu = () => {
    showModal({
      title: content('cases.moreActions'),
      buttons: [
        { text: content('discussions.report'), onPress: onReportProfile },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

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
      {showBack ? (
        <Interactive
          hoverStyle={hover}
          style={styles.backButton}
          onPress={onBack}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
        </Interactive>
      ) : null}
      <Interactive
        hoverStyle={hover}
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
          <Text
            style={[styles.headerStatus, { color: colors.text.secondary }]}
            numberOfLines={1}
          >
            {capitalize(otherUser.specialization)}
            {META_SEPARATOR}
            {otherUser.hospital}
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
      </Interactive>
      <View style={styles.headerActions}>
        {showExpandedChatActions ? (
          <Interactive
            hoverStyle={hover}
            style={styles.headerAction}
            onPress={onCall}
          >
            <Ionicons
              name="call-outline"
              size={22}
              color={colors.text.primary}
            />
          </Interactive>
        ) : null}
        {showExpandedChatActions ? (
          <Interactive
            hoverStyle={hover}
            style={styles.headerAction}
            onPress={onReportProfile}
          >
            <Ionicons name="flag-outline" size={22} color={colors.error} />
          </Interactive>
        ) : (
          <Interactive
            hoverStyle={hover}
            style={styles.headerAction}
            onPress={openMenu}
          >
            <Ionicons
              name="ellipsis-horizontal"
              size={22}
              color={colors.text.secondary}
            />
          </Interactive>
        )}
        {showExpandedChatActions ? (
          <Interactive
            hoverStyle={hover}
            style={styles.headerAction}
            onPress={onMoreOptions}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color={colors.text.primary}
            />
          </Interactive>
        ) : null}
      </View>
    </View>
  );
}

export default ChatHeader;
