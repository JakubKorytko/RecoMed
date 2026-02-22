import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import styles from '#app/Cases/CaseComments/styles';
import Sizes from '@src/theme/sizes';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

function CommentInput({
  replyingTo,
  clearReplyingTo,
}: {
  replyingTo: ReplyingTo | null;
  clearReplyingTo: () => void;
}) {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();
  const insets = useSafeAreaInsets();
  const [newComment, setNewComment] = useState('');

  const handleComment = async () => {
    if (!newComment.trim()) return;

    await callAPI('cases$addComment', {
      params: {
        caseId: id,
      },
      body: {
        content: newComment,
      },
    });

    // Mock adding comment
    showModal({
      title: content('cases.commentPosted'),
      message: replyingTo
        ? content('cases.replyPosted', replyingTo.name)
        : content('cases.commentPostedMessage'),
      icon: 'checkmark-circle',
      iconColor: colors.success,
      buttons: [{ text: content('common.ok'), primary: true }],
    });

    setNewComment('');
    clearReplyingTo();
  };

  return (
    <View
      style={[
        styles.commentInputContainer,
        {
          paddingBottom: insets.bottom + Sizes.spacing.sm,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      {replyingTo && (
        <View
          style={[
            styles.replyingToBar,
            { backgroundColor: colors.primary[500] + '15' },
          ]}
        >
          <Text style={[styles.replyingToText, { color: colors.primary[500] }]}>
            {content('cases.replyingTo', replyingTo.name)}
          </Text>
          <TouchableOpacity onPress={() => clearReplyingTo()}>
            <Ionicons name="close" size={18} color={colors.text.tertiary} />
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.commentInputRow}>
        <TextInput
          style={[
            styles.commentInput,
            {
              color: colors.text.primary,
              backgroundColor: colors.background.tertiary,
            },
          ]}
          placeholder={
            replyingTo
              ? content('cases.replyTo', replyingTo.name)
              : content('cases.addComment')
          }
          placeholderTextColor={colors.text.tertiary}
          value={newComment}
          onChangeText={setNewComment}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary[500] },
            !newComment.trim() && {
              backgroundColor: colors.background.tertiary,
            },
          ]}
          onPress={() => {
            void handleComment();
          }}
          disabled={!newComment.trim()}
        >
          <Ionicons
            name="send"
            size={20}
            color={newComment.trim() ? '#FFFFFF' : colors.neutral[500]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default CommentInput;
