import { Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import CharCount from '@components/CharCount';
import INPUT_LIMITS from '@src/constants/inputLimits';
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

  const handleAPI = (id: number, contentText: string) => {
    if (type === 'reply') {
      return callAPI('discussions$updateReply', {
        params: { discussionId: caseOrDiscussionId.toString() },
        body: { replyId: id, content: contentText },
      });
    }

    return callAPI('cases$updateComment', {
      params: { caseId: caseOrDiscussionId.toString() },
      body: { commentId: id, content: contentText },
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

  const handleCancel = () => {
    setReplyOrCommentId(null);
    setEditingContent('');
    setErrorMessage(null);
  };

  if (replyOrCommentId === null) {
    return null;
  }

  const canSave = editingContent.trim().length > 0;

  return (
    <View style={[styles.editView, { borderTopColor: colors.border.default }]}>
      <Text style={[styles.label, { color: colors.text.secondary }]}>
        {content('cases.editContent')}
      </Text>
      <TextInput
        style={[
          styles.inputField,
          {
            color: colors.text.primary,
            backgroundColor: colors.background.tertiary,
          },
        ]}
        multiline
        value={editingContent}
        maxLength={INPUT_LIMITS.comment}
        onChangeText={setEditingContent}
        placeholderTextColor={colors.text.tertiary}
      />
      <CharCount length={editingContent.length} max={INPUT_LIMITS.comment} />
      {errorMessage ? (
        <Text style={[styles.errorText, { color: colors.error }]}>
          {errorMessage}
        </Text>
      ) : null}
      <View style={styles.buttonRow}>
        <Button
          title={content('common.cancel')}
          variant="ghost"
          size="sm"
          onPress={handleCancel}
        />
        <Button
          title={content('common.save')}
          variant="primary"
          size="sm"
          onPress={() => {
            void handleSaveEdit();
          }}
          disabled={!canSave}
        />
      </View>
    </View>
  );
}

export default CommentOrReplyEditor;
