import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useAppRouter } from '@navigation';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import useSpecialty from '@src/utils/useSpecialty';
import { useTheme } from '@src/context/ThemeContext';
import { useHeaderTopPadding } from '@src/utils/useComposerBottomPadding';
import META_SEPARATOR from '@src/constants/separators';
import styles from './styles';
import type { ChatHeaderProps } from './types';

function ChatHeader({
  otherUser,
  onBack,
  showBack = true,
  onReportProfile,
  onMoreOptions,
}: ChatHeaderProps) {
  const { specialtyLine } = useSpecialty();
  const router = useAppRouter();
  const headerTopPadding = useHeaderTopPadding();
  const { colors } = useTheme();
  const { content } = useContent();
  const hover = { backgroundColor: colors.background.card };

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
          accessibilityRole="button"
          hoverStyle={hover}
          style={styles.backButton}
          onPress={onBack}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
        </Interactive>
      ) : null}
      <Interactive
        accessibilityRole="button"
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
            {specialtyLine(
              otherUser.specialization,
              otherUser.hospital,
              META_SEPARATOR,
            )}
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
      </Interactive>
      <View style={styles.headerActions}>
        <Interactive
          accessibilityRole="button"
          hoverStyle={hover}
          style={styles.headerAction}
          onPress={onReportProfile}
          accessibilityLabel={content('chat.a11y.report')}
        >
          <Ionicons name="flag-outline" size={22} color={colors.error} />
        </Interactive>
        <Interactive
          accessibilityRole="button"
          hoverStyle={hover}
          style={styles.headerAction}
          onPress={onMoreOptions}
          accessibilityLabel={content('chat.a11y.moreOptions')}
        >
          <Ionicons
            name="ellipsis-vertical"
            size={22}
            color={colors.text.primary}
          />
        </Interactive>
      </View>
    </View>
  );
}

export default ChatHeader;
