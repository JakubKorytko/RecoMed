import type { Ionicons } from '@expo/vector-icons';
import type React from 'react';

type LinkCardProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  subtitle: string;
  onPress: () => void;
};

export type { LinkCardProps };
