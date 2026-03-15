import { useRouter } from 'expo-router';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type UseChatActionsParams = {
  otherUser: APITypes.User.User | null;
  setAttachment: Dispatch<
    SetStateAction<APITypes.Messages.MessageAttachment | null>
  >;
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
};

function useChatActions({
  otherUser,
  setAttachment,
  setMessages,
}: UseChatActionsParams) {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const handleAttachment = () => {
    const sendAttachment = contentGroup('chat.sendAttachment');
    showModal({
      title: sendAttachment.title,
      message: sendAttachment.message,
      icon: 'attach',
      buttons: [
        {
          text: sendAttachment.photo,
          onPress: () => {
            setAttachment({
              type: 'image',
              id: 1,
              url: 'https://example.com/image.jpg',
              name: 'medical_image.jpg',
            });
          },
        },
        {
          text: sendAttachment.document,
          onPress: () => {
            setAttachment({
              type: 'document',
              id: 2,
              url: 'https://example.com/document.pdf',
              name: 'patient_report.pdf',
            });
          },
        },
        {
          text: sendAttachment.caseReference,
          onPress: () => {
            setAttachment({
              type: 'caseReference',
              id: 3,
              url: 'https://example.com/case.pdf',
              name: 'Case: Complex Cardiac Arrhythmia',
            });
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleCall = () => {
    const call = contentGroup('chat.call');
    showModal({
      title: call.title,
      message: call.message(otherUser?.name || 'this physician'),
      icon: 'call',
      iconColor: colors.success,
      buttons: [
        { text: content('common.cancel'), style: 'cancel' },
        {
          text: call.voiceCall,
          onPress: () =>
            showModal({
              title: call.calling,
              message: call.connecting(otherUser?.name || ''),
              icon: 'call',
              iconColor: colors.success,
              buttons: [{ text: call.endCall, style: 'destructive' }],
            }),
        },
        {
          text: call.videoCall,
          primary: true,
          onPress: () =>
            showModal({
              title: call.videoCall,
              message: call.startingVideoCall(otherUser?.name || ''),
              icon: 'videocam',
              iconColor: colors.success,
              buttons: [{ text: call.endCall, style: 'destructive' }],
            }),
        },
      ],
    });
  };

  const handleMoreOptions = () => {
    const options = contentGroup('chat.options');
    const notificationsMuted = contentGroup('chat.notificationsMuted');
    const clearChat = contentGroup('chat.clearChat');
    showModal({
      title: options.title,
      message: options.message,
      icon: 'ellipsis-horizontal',
      buttons: [
        {
          text: options.viewProfile,
          onPress: () => router.push(`/physician/${otherUser?.id}`),
        },
        {
          text: options.muteNotifications,
          onPress: () =>
            showModal({
              title: notificationsMuted.title,
              message: notificationsMuted.message,
              icon: 'notifications-off',
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        {
          text: options.clearChat,
          style: 'destructive',
          onPress: () =>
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
                  onPress: () => setMessages([]),
                },
              ],
            }),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  return { handleAttachment, handleCall, handleMoreOptions };
}

export default useChatActions;
