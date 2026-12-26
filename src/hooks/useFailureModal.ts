import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';

/** Returns a notifier for an action the server refused. */
function useFailureModal() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();

  return (title: string, message: string) => {
    showModal({
      title,
      message,
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };
}

export default useFailureModal;
