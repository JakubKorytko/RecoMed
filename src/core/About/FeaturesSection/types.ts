import type { Ionicons } from '@expo/vector-icons';

type FeatureItem = {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  title: string;
  description: string;
};

export type { FeatureItem };
