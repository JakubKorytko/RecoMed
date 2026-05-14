import React, { createContext, useContext, useState } from 'react';
import CustomModal from '@components/CustomModal';
import type {
  ModalConfig,
  ModalContextType,
  ModalProviderProps,
} from './types';

const ModalContext = createContext<ModalContextType | undefined>(undefined);

const ModalProvider = ({ children }: ModalProviderProps) => {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<ModalConfig>({
    title: '',
    message: '',
    buttons: [],
  });

  const showModal = (newConfig: ModalConfig) => {
    setConfig(newConfig);
    setVisible(true);
  };

  const hideModal = () => {
    setVisible(false);
  };

  return (
    <ModalContext.Provider value={{ showModal, hideModal }}>
      {children}
      <CustomModal
        visible={visible}
        title={config.title}
        message={config.message}
        buttons={config.buttons}
        onClose={hideModal}
        icon={config.icon}
        iconColor={config.iconColor}
        switches={config.switches}
        showVerticalScroll={config.showVerticalScroll}
        scrollViewStyles={config.scrollViewStyles}
      />
    </ModalContext.Provider>
  );
};

const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export default ModalProvider;

export { useModal };
