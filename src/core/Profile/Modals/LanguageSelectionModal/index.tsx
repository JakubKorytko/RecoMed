import React from 'react';
import OptionModal from '#app/Profile/Modals/OptionModal';
import values from '@src/values';
import { useContent } from '@src/context/ContentContext';
import type { Language } from '@src/content/types';
import type { LanguageSelectionModalProps } from './types';

function LanguageSelectionModal({
  visible,
  onClose,
  onSelect,
  selectedLanguage,
}: LanguageSelectionModalProps) {
  const { content } = useContent();

  return (
    <OptionModal
      visible={visible}
      title={content('profile.languageSelection.selectLanguage')}
      options={Object.entries(values.languages) as [Language, string][]}
      selected={selectedLanguage}
      onClose={onClose}
      onSelect={onSelect}
    />
  );
}

export default LanguageSelectionModal;
