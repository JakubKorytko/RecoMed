import { useLayoutEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import styles from '#app/Cases/CaseComments/styles';
import useComposerBottomPadding from '@src/utils/useComposerBottomPadding';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import {
  useOptionalMeasuredRepliesExpandRegistry,
  caseRepliesExpandKey,
} from '@src/context/MeasuredRepliesExpandRegistry';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import Avatar from '@components/Avatar';
import withAlpha from '@src/theme/withAlpha';
import type React from 'react';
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
  const expandRegistry = useOptionalMeasuredRepliesExpandRegistry();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const composerBottomPadding = useComposerBottomPadding();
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

    APISessionCache.invalidateCaseDetail(id);
    const created = result.value;
    const parentId =
      created.parent ?? (replyingTo ? Number(replyingTo.id) : null);
    if (parentId !== null) {
      expandRegistry?.set(caseRepliesExpandKey(id, parentId), true);
    }
    setNewComment('');
    clearReplyingTo();
    onCommentPosted?.({ commentId: created.id, comment: created });
  };

  return (
    <View
      style={[
        styles.commentInputContainer,
        {
          paddingBottom: composerBottomPadding,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      {replyingTo && (
        <View
          style={[
            styles.replyingToBar,
            { backgroundColor: withAlpha(colors.primary[500], 'soft') },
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
        {currentUser ? (
          <View style={styles.commentInputAvatar}>
            <Avatar
              name={currentUser.name}
              uri={currentUser.avatar}
              size="sm"
            />
          </View>
        ) : null}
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
