import { Platform } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useAppRouter } from '@navigation';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI } from '@api';
import { pickChatFile, validateChatFile } from './pickChatFile';
import type { ChatFile, UseChatActionsParams } from './types';

function useChatActions({
  otherUser,
  conversationId,
  setAttachment,
  setMessages,
  setConversation,
}: UseChatActionsParams) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const attachFile = (file: ChatFile) => {
    const problem = validateChatFile(file);
    if (problem) {
      showModal({
        title: content('chat.attachmentRejectedTitle'),
        message: content(
          problem === 'size'
            ? 'chat.attachmentTooLarge'
            : 'chat.attachmentWrongType',
        ),
        icon: 'attach',
        iconColor: colors.warning,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    setAttachment(file);
  };

  const pickAndAttach = (source: 'photos' | 'files') => {
    void pickChatFile(source).then((file) => {
      if (file) attachFile(file);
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
          text: options.muteNotifications,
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

              const muted = contentGroup('chat.notificationsMuted');
              setConversation((prev) =>
                prev ? { ...prev, isMuted: mutePayload.isMuted } : prev,
              );
              showModal({
                title: muted.title,
                message: muted.message,
                icon: 'notifications-off',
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

  return { attachFile, handleAttachment, handleMoreOptions };
}

export default useChatActions;
