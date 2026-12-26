import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, APISessionCache } from '@api';
import type { APITypes } from '@api';

type StartConversation = (
  physician: APITypes.User.UserPhysicianListItem,
) => Promise<void>;

function useStartConversation(
  onStarted: (conversationId: string) => void,
): StartConversation {
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();

  return async (physician) => {
    const result = await callAPI('messages$startConversation', {
      body: { userId: physician.id.toString() },
    });
    if (result.status === APIStatus.success && result.value) {
      APISessionCache.invalidateConversations();
      onStarted(result.value.id.toString());
      return;
    }
    showModal({
      title: content('chat.actionFailedTitle'),
      message: content(
        result.status === APIStatus.failed
          ? 'chat.actionFailedMessage'
          : 'chat.serverUnreachable',
      ),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };
}

export default useStartConversation;
