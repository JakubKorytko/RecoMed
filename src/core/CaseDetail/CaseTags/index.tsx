import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import openTagSearch from '@src/utils/openTagSearch';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { CaseTagsProps } from './types';

function CaseTags({ tags, kind = 'cases' }: CaseTagsProps) {
  const { colors } = useTheme();
  const router = useAppRouter();

  return (
    <View style={styles.container}>
      {tags.map((tag, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => openTagSearch(router, kind, tag)}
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
