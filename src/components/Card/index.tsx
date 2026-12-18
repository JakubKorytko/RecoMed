import React from 'react';
import { View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles, { getVariantStyle } from './styles';
import type { CardProps } from './types';

const Card = ({ children, onPress, style, variant = 'default' }: CardProps) => {
  const { colors } = useTheme();

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.background.card },
    getVariantStyle({ variant, colors }),
    style,
  ];

  if (!onPress) return <View style={cardStyle}>{children}</View>;

  const hoverStyle =
    variant === 'flat' || variant === 'elevated'
      ? { backgroundColor: withAlpha(colors.primary[500], 'subtle') }
      : { borderColor: withAlpha(colors.primary[500], 'intense') };

  return (
    <Interactive
      onPress={onPress}
      style={cardStyle}
      hoverStyle={hoverStyle}
      pressedScale={0.985}
    >
      {children}
    </Interactive>
  );
};

export default Card;
