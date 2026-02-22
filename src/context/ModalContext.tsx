import React, { createContext, useContext, useState } from 'react';
import CustomModal from '@components/CustomModal';
import type { ReactNode } from 'react';
import type { Ionicons } from '@expo/vector-icons';
import type { ModalButton } from '@components/CustomModal/types';

interface ModalConfig {
  title: string;
  message?: string;
  buttons?: ModalButton[];
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
}

interface ModalContextType {
  showModal: (config: ModalConfig) => void;
  hideModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

interface ModalProviderProps {
  children: ReactNode;
}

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

// Convenience hooks for common modal patterns
const useAlert = () => {
  const { showModal } = useModal();

  return ({
    title,
    message,
    onOk,
    icon,
    iconColor,
  }: {
    title: string;
    message?: string;
    onOk?: () => void;
    icon?: keyof typeof Ionicons.glyphMap;
    iconColor?: string;
  }) => {
    showModal({
      title,
      message,
      icon,
      iconColor,
      buttons: [{ text: 'OK', onPress: onOk, primary: true }],
    });
  };
};

const useConfirm = () => {
  const { showModal } = useModal();

  return ({
    title,
    message,
    confirmText,
    onConfirm,
    icon,
    iconColor,
    isDestructive,
  }: {
    title: string;
    message: string;
    confirmText?: string;
    onConfirm: () => void;
    isDestructive?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
    iconColor?: string;
  }) => {
    showModal({
      title,
      message,
      icon,
      iconColor,
      buttons: [
        { text: 'Cancel', style: 'cancel' },
        {
          text: confirmText ?? 'Confirm',
          onPress: onConfirm,
          style: isDestructive ? 'destructive' : 'default',
          primary: !isDestructive,
        },
      ],
    });
  };
};

export default ModalProvider;

export { useModal, useAlert, useConfirm };
export type { ModalConfig };
