import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Typography from '@src/theme/typography';

// Stays out of the way until the limit is close.
const SHOW_FROM = 0.9;

function CharCount({ length, max }: { length: number; max: number }) {
  const { colors } = useTheme();
  if (length < max * SHOW_FROM) return null;

  return (
    <Text
      style={[
        styles.count,
        { color: length >= max ? colors.error : colors.warning },
      ]}
    >
      {length}/{max}
    </Text>
  );
}

const styles = StyleSheet.create({
  count: { ...Typography.body.sm, alignSelf: 'flex-end', marginTop: 4 },
});

export default CharCount;
