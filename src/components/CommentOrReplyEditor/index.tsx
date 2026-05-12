import { Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import styles from './styles';
import type { CommentOrReplyEditorProps } from '@components/CommentOrReplyEditor/types';

function CommentOrReplyEditor({
  caseOrDiscussionId,
  replyOrCommentId,
  editingContent,
  setEditingContent,
  setReplyOrCommentId,
  type,
  onChanged,
}: CommentOrReplyEditorProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAPI = (id: number, content: string) => {
    if (type === 'reply') {
      return callAPI('discussions$updateReply', {
        params: { discussionId: caseOrDiscussionId.toString() },
        body: { replyId: id, content },
      });
    }

    return callAPI('cases$updateComment', {
      params: { caseId: caseOrDiscussionId.toString() },
      body: { commentId: id, content },
    });
  };

  const handleSaveEdit = async () => {
    if (!replyOrCommentId || !editingContent.trim()) {
      return;
    }

    const result = await handleAPI(replyOrCommentId, editingContent);

    if (result.status === APIStatus.success) {
      setReplyOrCommentId(null);
      setEditingContent('');
      setErrorMessage(null);
      await onChanged?.();
      return;
    }

    setErrorMessage(content('cases.errorUpdating'));
  };

  if (replyOrCommentId === null) {
    return null;
  }

  return (
    <View
      style={[
        styles.editView,
        {
          backgroundColor: colors.background.tertiary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <Text
        style={[
          styles.contentText,
          {
            color: colors.text.primary,
          },
        ]}
      >
        {content('cases.editContent')}
      </Text>
      <TextInput
        style={[
          styles.inputField,
          {
            borderColor: colors.border.default,
            color: colors.text.primary,
            backgroundColor: colors.background.secondary,
          },
        ]}
        multiline
        value={editingContent}
        onChangeText={setEditingContent}
        placeholderTextColor={colors.text.tertiary}
      />
      {errorMessage ? (
        <Text style={[styles.errorText, { color: colors.error }]}>
          {errorMessage}
        </Text>
      ) : null}
      <View style={styles.buttonRow}>
        <Button
          title={content('common.cancel')}
          variant="secondary"
          onPress={() => {
            setReplyOrCommentId(null);
            setEditingContent('');
            setErrorMessage(null);
          }}
          style={{ flex: 1 }}
        />
        <Button
          title={content('common.save')}
          onPress={() => void handleSaveEdit()}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}

export default CommentOrReplyEditor;
