import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';
import type { ChatMessageItemProps, MessageStatusIconName } from './types';

function ChatMessageItem({
  item,
  isOwn,
  showDate,
  otherUser,
  onReport,
}: ChatMessageItemProps) {
  const { colors } = useTheme();
  const { locale } = useContent();

  return (
    <>
      {showDate && (
        <View style={styles.dateContainer}>
          <Text
            style={[
              styles.dateText,
              {
                color: colors.text.tertiary,
                backgroundColor: colors.background.secondary,
              },
            ]}
          >
            {formatDateAndTime(item.createdAt, 'createdAtDate', locale)}
          </Text>
        </View>
      )}
      <View
        style={[
          styles.messageContainer,
          isOwn ? styles.ownMessageContainer : styles.otherMessageContainer,
        ]}
      >
        {!isOwn && (
          <Avatar name={otherUser.name} uri={otherUser.avatar} size="sm" />
        )}
        <View
          style={[
            styles.messageBubble,
            isOwn
              ? [
                  styles.ownMessageBubble,
                  { backgroundColor: colors.primary[600] },
                ]
              : [
                  styles.otherMessageBubble,
                  { backgroundColor: colors.background.secondary },
                ],
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isOwn ? { color: '#FFFFFF' } : { color: colors.text.primary },
            ]}
          >
            {item.content}
          </Text>
          <View style={styles.messageFooter}>
            <Text
              style={[
                styles.messageTime,
                isOwn
                  ? { color: 'rgba(255,255,255,0.7)' }
                  : { color: colors.text.tertiary },
              ]}
            >
              {formatDateAndTime(item.createdAt, 'time', locale)}
            </Text>
            {!isOwn && onReport ? (
              <TouchableOpacity
                style={styles.reportButton}
                onPress={() => onReport(item.id, item.senderId)}
              >
                <Ionicons
                  name="flag-outline"
                  size={12}
                  color={colors.text.tertiary}
                />
              </TouchableOpacity>
            ) : null}
            {isOwn &&
              (() => {
                let iconName: MessageStatusIconName;
                if (item.status === 'read' || item.status === 'delivered') {
                  iconName = 'checkmark-done';
                } else {
                  iconName = 'checkmark';
                }
                const iconColor =
                  item.status === 'read'
                    ? 'rgba(255,255,255,0.9)'
                    : 'rgba(255,255,255,0.6)';
                return (
                  <Ionicons
                    name={iconName}
                    size={14}
                    color={iconColor}
                    style={styles.statusIcon}
                  />
                );
              })()}
          </View>
        </View>
      </View>
    </>
  );
}

export default ChatMessageItem;
