import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

type TagChipsProps = { tags: string[]; onPress: (tag: string) => void };

function TagChips({ tags, onPress }: TagChipsProps) {
  const { colors } = useTheme();
  if (tags.length === 0) return null;

  return (
    <View style={styles.container}>
      {tags.map((tag) => (
        <Interactive
          key={tag}
          style={[styles.chip, { borderColor: colors.border.default }]}
          onPress={() => onPress(tag)}
        >
          <Text style={[styles.text, { color: colors.primary[500] }]}>
            #{tag}
          </Text>
        </Interactive>
      ))}
    </View>
  );
}

export default TagChips;
