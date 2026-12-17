import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { SectionTitleProps } from './types';

const SectionTitle = ({
  title,
  actionText,
  onAction,
  containerStyle,
}: SectionTitleProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.title, { color: colors.text.tertiary }]}>
        {title}
      </Text>
      {actionText && onAction && (
        <TouchableOpacity onPress={onAction}>
          <Text style={[styles.actionText, { color: colors.primary[500] }]}>
            {actionText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SectionTitle;
