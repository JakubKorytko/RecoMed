import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles, { getVariantStyle } from './styles';
import type { CardProps } from './types';

const Card: React.FC<CardProps> = ({
  children,
  onPress,
  style,
  variant = 'default',
}) => {
  const { colors } = useTheme();

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[
        styles.card,
        { backgroundColor: colors.background.card },
        getVariantStyle({ variant, colors }),
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {children}
    </Container>
  );
};

export default Card;
