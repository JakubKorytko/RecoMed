import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import fonts from '@src/theme/fonts';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { OptionModalProps } from './types';

function OptionModal<T extends string>({
  visible,
  title,
  options,
  selected,
  onClose,
  onSelect,
}: OptionModalProps<T>) {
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
            {title}
          </Text>
          {options.map(([option, label]) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.option,
                selected === option && {
                  backgroundColor: withAlpha(colors.primary[500], 'soft'),
                },
              ]}
              onPress={() => onSelect(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: colors.text.secondary },
                  selected === option && {
                    color: colors.primary[500],
                    fontFamily: fonts.semibold,
                  },
                ]}
              >
                {label}
              </Text>
              {selected === option && (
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

export default OptionModal;
