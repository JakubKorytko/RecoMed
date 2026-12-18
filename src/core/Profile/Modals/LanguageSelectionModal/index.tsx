import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import fonts from '@src/theme/fonts';
import values from '@src/values';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { Language } from '@src/content/types';
import type { LanguageSelectionModalProps } from './types';

function LanguageSelectionModal({
  visible,
  onClose,
  onSelect,
  selectedLanguage,
}: LanguageSelectionModalProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            styles.modalContent,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Text style={[styles.modalTitle, { color: colors.text.primary }]}>
            {content('profile.languageSelection.selectLanguage')}
          </Text>
          {Object.entries(values.languages).map(([lang, label]) => (
            <TouchableOpacity
              key={lang}
              style={[
                styles.languageOption,
                selectedLanguage === lang && {
                  backgroundColor: withAlpha(colors.primary[500], 'soft'),
                },
              ]}
              onPress={() => onSelect(lang as Language)}
            >
              <Text
                style={[
                  styles.languageText,
                  { color: colors.text.secondary },
                  selectedLanguage === lang && {
                    color: colors.primary[500],
                    fontFamily: fonts.semibold,
                  },
                ]}
              >
                {label}
              </Text>
              {selectedLanguage === lang && (
                <Ionicons
                  name="checkmark"
                  size={20}
                  color={colors.primary[500]}
                />
              )}
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[
              styles.modalCancel,
              { borderTopColor: colors.border.default },
            ]}
            onPress={onClose}
          >
            <Text
              style={[styles.modalCancelText, { color: colors.text.tertiary }]}
            >
              {content('common.cancel')}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

export default LanguageSelectionModal;
