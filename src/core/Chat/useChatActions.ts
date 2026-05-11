import { useRouter } from 'expo-router';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI } from '@api';
import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type UseChatActionsParams = {
  otherUser: APITypes.User.User | null;
  conversationId?: string;
  setAttachment: Dispatch<
    SetStateAction<APITypes.Messages.MessageAttachment | null>
  >;
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  setConversation: Dispatch<
    SetStateAction<APITypes.Messages.Conversation | null>
  >;
};

function useChatActions({
  otherUser,
  conversationId,
  setAttachment,
  setMessages,
  setConversation,
}: UseChatActionsParams) {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const handleAttachment = () => {
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('chat.attachmentsNotAvailable'),
      icon: 'attach',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
    setAttachment(null);
  };

  const handleCall = () => {
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('chat.callsNotAvailable'),
      icon: 'call',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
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

  return { handleAttachment, handleCall, handleMoreOptions };
}

export default useChatActions;
