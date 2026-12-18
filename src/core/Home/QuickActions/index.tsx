import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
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
            icon: 'add' as const,
            label: content('home.newCase'),
            onPress: onNewCase,
          },
        ]
      : []),
    {
      icon: 'create-outline' as const,
      label: content('home.startDiscussion'),
      onPress: onNewDiscussion,
    },
    {
      icon: 'medkit-outline' as const,
      label: content('home.drugLookup'),
      onPress: onDrugLookup,
    },
  ];

  return (
    <View style={styles.container}>
      {actions.map((action, index) => (
        <Interactive
          key={index}
          style={[styles.button, { borderColor: colors.border.default }]}
          hoverStyle={{
            borderColor: withAlpha(colors.primary[500], 'intense'),
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          }}
          onPress={action.onPress}
        >
          <Ionicons name={action.icon} size={18} color={colors.primary[400]} />
          <Text style={[styles.text, { color: colors.text.primary }]}>
            {action.label}
          </Text>
        </Interactive>
      ))}
    </View>
  );
}

export default QuickActions;
