import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { QuickActionsProps } from './types';

function QuickActions({
  onNewCase,
  onNewDiscussion,
  onDrugLookup,
  showNewCase = true,
}: QuickActionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  const actions = [
    ...(showNewCase
      ? [
          {
            icon: 'add' as keyof typeof Ionicons.glyphMap,
            label: content('home.newCase'),
            onPress: onNewCase,
            backgroundColor: colors.primary[500] + '20',
            iconColor: colors.primary[500],
          },
        ]
      : []),
    {
      icon: 'create-outline' as keyof typeof Ionicons.glyphMap,
      label: content('home.startDiscussion'),
      onPress: onNewDiscussion,
      backgroundColor: colors.secondary[500] + '20',
      iconColor: colors.secondary[500],
    },
    {
      icon: 'medkit-outline' as keyof typeof Ionicons.glyphMap,
      label: content('home.drugLookup'),
      onPress: onDrugLookup,
      backgroundColor: colors.info + '20',
      iconColor: colors.info,
    },
  ];

  return (
    <View style={styles.container}>
      {actions.map((action, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={action.onPress}
        >
          <View
            style={[styles.icon, { backgroundColor: action.backgroundColor }]}
          >
            <Ionicons name={action.icon} size={24} color={action.iconColor} />
          </View>
          <Text style={[styles.text, { color: colors.text.secondary }]}>
            {action.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default QuickActions;
