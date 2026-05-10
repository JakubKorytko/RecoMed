import { Modal, Text, TextInput, View } from 'react-native';
import React from 'react';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI } from '@api';
import { useModal } from '@src/context/ModalContext';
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
  const { showModal } = useModal();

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
      await onChanged?.();
    } else {
      showModal({
        title: content('common.error'),
        message: content('cases.errorUpdating'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
  };

  return (
    <>
      {/* Edit modal */}
      <Modal
        visible={replyOrCommentId !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setReplyOrCommentId(null)}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.editView,
              {
                backgroundColor: colors.background.secondary,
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
                },
              ]}
              multiline
              value={editingContent}
              onChangeText={setEditingContent}
              placeholderTextColor={colors.text.tertiary}
            />
            <View style={styles.buttonRow}>
              <Button
                title={content('common.cancel')}
                variant="secondary"
                onPress={() => {
                  setReplyOrCommentId(null);
                  setEditingContent('');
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
        </View>
      </Modal>
    </>
  );
}

export default CommentOrReplyEditor;
