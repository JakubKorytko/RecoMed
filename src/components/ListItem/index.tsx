import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ListItemProps } from './types';

const ListItem = ({
  title,
  subtitle,
  icon,
  iconColor,
  iconBackground,
  onPress,
  showChevron = true,
  rightElement,
  containerStyle,
  showBorder = true,
}: ListItemProps) => {
  const { colors } = useTheme();

  const content = (
    <>
      {icon && (
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor:
                iconBackground || withAlpha(colors.primary[500], 'medium'),
            },
          ]}
        >
          <Ionicons
            name={icon}
            size={20}
            color={iconColor || colors.primary[500]}
          />
        </View>
      )}
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: colors.text.tertiary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightElement}
      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.neutral[500]}
        />
      )}
    </>
  );

  const containerStyles = [
    styles.container,
    { borderBottomColor: showBorder ? colors.border.default : 'transparent' },
    containerStyle,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={containerStyles}
        onPress={onPress}
        activeOpacity={0.7}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={containerStyles}>{content}</View>;
};

export default ListItem;
