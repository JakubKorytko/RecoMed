import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React, { useLayoutEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import styles from '#app/Cases/CaseComments/styles';
import Sizes from '@src/theme/sizes';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
import type { CommentInputProps } from '#app/Cases/CaseComments/types';
import type { URLParamsWithID } from '@src/types/misc';

function CommentInput({
  replyingTo,
  clearReplyingTo,
  onCommentPosted,
}: CommentInputProps) {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();
  const insets = useSafeAreaInsets();
  const [newComment, setNewComment] = useState('');
  const [textInput, setTextInput] = useState<React.ComponentRef<
    typeof TextInput
  > | null>(null);

  useLayoutEffect(() => {
    if (!replyingTo) {
      return;
    }
    const frame = requestAnimationFrame(() => {
      textInput?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [replyingTo, textInput]);

  const handleComment = async () => {
    if (!newComment.trim()) return;

    const result = await callAPI('cases$addComment', {
      params: {
        caseId: id,
      },
      body: {
        content: newComment,
        parentCommentId: replyingTo ? Number(replyingTo.id) : undefined,
        replyToAuthorName: replyingTo?.name,
        replyToExcerpt: replyingTo?.content,
      },
    });

    if (result.status !== APIStatus.success || !result.value) {
      showModal({
        title: content('cases.commentFailedTitle'),
        message: content('cases.commentFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    const created = result.value;
    setNewComment('');
    clearReplyingTo();
    await onCommentPosted?.({ commentId: created.id });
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
          ref={setTextInput}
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
