import React from 'react';
import OptionModal from '#app/Profile/Modals/OptionModal';
import values from '@src/values';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import type { ThemeSelectionModalProps } from './types';

function ThemeSelectionModal({ visible, onClose }: ThemeSelectionModalProps) {
  const { themeMode, setThemeMode } = useTheme();
  const { content } = useContent();

  return (
    <OptionModal
      visible={visible}
      title={content('profile.themeSelection.selectTheme')}
      options={values.themes.map((mode) => [
        mode,
        content(`profile.themeSelection.${mode}`),
      ])}
      selected={themeMode}
      onClose={onClose}
      onSelect={(mode) => {
        setThemeMode(mode);
        onClose();
      }}
    />
  );
}

export default ThemeSelectionModal;
