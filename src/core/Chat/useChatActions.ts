import { Platform } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useAppRouter } from '@navigation';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI } from '@api';
import { MAX_FILES, pickChatFiles, validateChatFile } from './pickChatFile';
import type { ChatFile, UseChatActionsParams } from './types';
import type { ChatFileSource } from './pickChatFile';

function useChatActions({
  otherUser,
  conversationId,
  isMuted,
  attachedCount,
  setAttachments,
  setMessages,
  setConversation,
}: UseChatActionsParams) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const rejectFile = (message: string) => {
    showModal({
      title: content('chat.attachmentRejectedTitle'),
      message,
      icon: 'attach',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const attachFiles = (files: ChatFile[]) => {
    const problems = files.map(validateChatFile);
    const accepted = files.filter((_, index) => !problems[index]);
    const problem = problems.find(Boolean);
    if (problem) {
      rejectFile(
        content(
          problem === 'size'
            ? 'chat.attachmentTooLarge'
            : 'chat.attachmentWrongType',
        ),
      );
    } else if (attachedCount + accepted.length > MAX_FILES) {
      rejectFile(content('chat.tooManyAttachments'));
    }
    setAttachments((prev) => [...prev, ...accepted].slice(0, MAX_FILES));
  };

  const pickAndAttach = (source: ChatFileSource) => {
    void pickChatFiles(source).then((files) => {
      if (files.length > 0) attachFiles(files);
    });
  };

  const handleAttachment = () => {
    if (Platform.OS === 'web') {
      pickAndAttach('photos');
      return;
    }
    const choice = contentGroup('chat.attachChoice');
    showModal({
      title: choice.title,
      message: choice.message,
      icon: 'attach',
      buttons: [
        {
          text: choice.photos,
          primary: true,
          onPress: () => pickAndAttach('photos'),
        },
        { text: choice.files, onPress: () => pickAndAttach('files') },
        { text: content('common.cancel') },
      ],
    });
  };

  const handleMoreOptions = () => {
    const options = contentGroup('chat.options');
    showModal({
      title: options.title,
      message: options.message,
      icon: 'ellipsis-horizontal',
      buttons: [
        {
          text: options.viewProfile,
          onPress: () => router.push(`/physicians/${otherUser?.id}`),
        },
        {
          text: isMuted
            ? options.unmuteNotifications
            : options.muteNotifications,
          onPress: () => {
            void (async () => {
              if (!conversationId) return;
              const result = await callAPI('messages$muteNotifications', {
                params: { conversationId },
                body: undefined,
              });
              if (result.status !== APIStatus.success || !result.value) {
                showModal({
                  title: content('chat.actionFailedTitle'),
                  message: content('chat.actionFailedMessage'),
                  icon: 'alert-circle-outline',
                  iconColor: colors.error,
                  buttons: [{ text: content('common.ok'), primary: true }],
                });
                return;
              }
              const mutePayload = result.value;

              const notice = contentGroup(
                mutePayload.isMuted
                  ? 'chat.notificationsMuted'
                  : 'chat.notificationsUnmuted',
              );
              setConversation((prev) =>
                prev ? { ...prev, isMuted: mutePayload.isMuted } : prev,
              );
              showModal({
                title: notice.title,
                message: notice.message,
                icon: mutePayload.isMuted
                  ? 'notifications-off'
                  : 'notifications',
                iconColor: colors.success,
                buttons: [{ text: content('common.ok'), primary: true }],
              });
            })();
          },
        },
        {
          text: options.clearChat,
          style: 'destructive',
          onPress: () => {
            const clearChat = contentGroup('chat.clearChat');
            showModal({
              title: clearChat.title,
              message: clearChat.message,
              icon: 'trash',
              iconColor: colors.error,
              buttons: [
                { text: content('common.cancel'), style: 'cancel' },
                {
                  text: clearChat.clear,
                  style: 'destructive',
                  onPress: () => {
                    void (async () => {
                      if (!conversationId) return;
                      const result = await callAPI('messages$clearMessages', {
                        params: { conversationId },
                        body: undefined,
                      });
                      if (
                        result.status !== APIStatus.success ||
                        !result.value
                      ) {
                        showModal({
                          title: content('chat.actionFailedTitle'),
                          message: content('chat.actionFailedMessage'),
                          icon: 'alert-circle-outline',
                          iconColor: colors.error,
                          buttons: [
                            { text: content('common.ok'), primary: true },
                          ],
                        });
                        return;
                      }
                      setMessages([]);
                    })();
                  },
                },
              ],
            });
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  return { attachFiles, handleAttachment, handleMoreOptions };
}

export default useChatActions;
