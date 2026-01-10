import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { FAQItemProps } from './types';

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.item, { borderBottomColor: colors.border.default }]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={[styles.question, { color: colors.text.primary }]}>
          {question}
        </Text>
        <Ionicons
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.neutral[400]}
        />
      </View>
      {isOpen && (
        <Text style={[styles.answer, { color: colors.text.secondary }]}>
          {answer}
        </Text>
      )}
    </TouchableOpacity>
  );
}

export default FAQItem;
