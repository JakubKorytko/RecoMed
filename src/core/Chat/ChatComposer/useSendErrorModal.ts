import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus } from '@api';
import type { APIStatusValue } from '@api';

function useSendErrorModal(): (status: APIStatusValue) => void {
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();

  return (status) => {
    // Only a refusal has reasons worth listing; otherwise the server was not reached or broke.
    const isRefused = status === APIStatus.failed;
    showModal({
      title: content('chat.actionFailedTitle'),
      message: content(isRefused ? 'chat.sendRefused' : 'chat.sendUnreachable'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };
}

export default useSendErrorModal;
