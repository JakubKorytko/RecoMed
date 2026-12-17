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
};

export type { Tab, TabBarProps, TabItemProps };
