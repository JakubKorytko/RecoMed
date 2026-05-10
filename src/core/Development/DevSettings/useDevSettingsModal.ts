import { useModal } from '@src/context/ModalContext';
import { useDevSettings } from '@src/context/DevSettings';
import { useContent } from '@src/context/ContentContext';

function useDevSettingsModal() {
  const { content } = useContent();
  const { showModal } = useModal();
  const {
    forcedOffline,
    toggleForcedOffline,
    toggleForcedLoadingState,
    forcedLoadingState,
  } = useDevSettings();

  return () => {
    showModal({
      title: content('development.devSettings'),
      icon: 'bug',
      switches: [
        {
          label: content('development.enforceOffline'),
          initialValue: forcedOffline,
          onSwitch: toggleForcedOffline,
        },
        {
          label: content('development.enforceLoadingState'),
          initialValue: forcedLoadingState,
          onSwitch: toggleForcedLoadingState,
        },
      ],
    });
  };
}

export default useDevSettingsModal;
