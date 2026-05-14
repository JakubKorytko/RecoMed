interface Tab {
  key: string;
  label: string;
  count?: number;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (key: string) => void;
  wrapOnWide?: boolean;
  centerOnWide?: boolean;
}

type TabItemProps = {
  tab: Tab;
  isActive: boolean;
  onPress: () => void;
};

export type { Tab, TabBarProps, TabItemProps };
