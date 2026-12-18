import type { LayoutChangeEvent } from 'react-native';

interface Tab {
  key: string;
  label: string;
  count?: number | string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (key: string) => void;
  listOnWide?: boolean;
}

type TabItemProps = {
  tab: Tab;
  isActive: boolean;
  onPress: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

type TabLayout = { x: number; y: number; width: number; height: number };

export type { Tab, TabBarProps, TabItemProps, TabLayout };
