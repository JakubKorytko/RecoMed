import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { ChatHeaderProps } from './types';

function ChatHeader({
  otherUser,
  topInset,
  onBack,
  onCall,
  onReportProfile,
  onMoreOptions,
}: ChatHeaderProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[
        styles.headerContainer,
        {
          paddingTop: topInset + Sizes.spacing.sm,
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
        onPress={() => router.push(`/physician/${otherUser.id}`)}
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
        </View>
      </TouchableOpacity>
      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.headerAction} onPress={onCall}>
          <Ionicons name="call-outline" size={22} color={colors.text.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction} onPress={onReportProfile}>
          <Ionicons name="flag-outline" size={22} color={colors.error} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction} onPress={onMoreOptions}>
          <Ionicons
            name="ellipsis-vertical"
            size={22}
            color={colors.text.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ChatHeader;
