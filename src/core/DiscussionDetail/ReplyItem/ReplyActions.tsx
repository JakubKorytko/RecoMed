import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Interactive from '@components/Interactive';
import LikeButton from '@components/LikeButton';
import withAlpha from '@src/theme/withAlpha';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import styles from './styles';
import type { ModalButton } from '@components/CustomModal/types';
import type { ReplyActionsProps } from '#app/DiscussionDetail/ReplyItem/types';

function ReplyActions({
  onLike,
  isLiked,
  likesCount,
  reply,
  onReport,
  onReply,
  handleViewHistory,
  handleEditReply,
  handleDeleteReply,
}: ReplyActionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const hover = { backgroundColor: withAlpha(colors.primary[500], 'subtle') };

  const openMenu = () => {
    const buttons: ModalButton[] = [];
    if (currentUser?.id === reply.author.id) {
      buttons.push({
        text: content('cases.edit'),
        onPress: () => handleEditReply(reply.id, reply.content),
      });
      buttons.push({
        text: content('discussions.delete'),
        style: 'destructive',
        onPress: handleDeleteReply,
      });
    }
    buttons.push({ text: content('discussions.report'), onPress: onReport });
    buttons.push({ text: content('common.cancel'), style: 'cancel' });
    showModal({ title: content('cases.moreActions'), buttons });
  };

  return (
    <View style={styles.actions}>
      <LikeButton
        liked={isLiked}
        count={likesCount}
        onPress={onLike}
        iconSize={16}
        idleIconColor={colors.neutral[400]}
        idleTextColor={colors.text.tertiary}
        style={styles.action}
        textStyle={styles.actionText}
      />
      <Interactive style={styles.action} hoverStyle={hover} onPress={onReply}>
        <Ionicons
          name="chatbubble-outline"
          size={16}
          color={colors.neutral[400]}
        />
        <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
          {content('discussions.reply')}
        </Text>
      </Interactive>
      {reply.isEdited && (
        <Interactive
          style={styles.action}
          hoverStyle={hover}
          onPress={() => {
            void handleViewHistory();
          }}
        >
          <Ionicons name="time-outline" size={16} color={colors.neutral[400]} />
          <Text style={[styles.actionText, { color: colors.text.tertiary }]}>
            {content('discussions.edited')}
          </Text>
        </Interactive>
      )}
      <Interactive
        style={styles.action}
        hoverStyle={hover}
        accessibilityLabel={content('cases.moreActions')}
        onPress={openMenu}
      >
        <Ionicons
          name="ellipsis-horizontal"
          size={16}
          color={colors.neutral[400]}
        />
      </Interactive>
    </View>
  );
}

export default ReplyActions;
