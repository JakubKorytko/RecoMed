import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { CaseTagsProps } from './types';

function CaseTags({ tags }: CaseTagsProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {tags.map((tag, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.tag, { backgroundColor: colors.background.secondary }]}
        >
          <Text style={[styles.text, { color: colors.primary[500] }]}>
            #{tag}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default CaseTags;
