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

export type { Tab, TabBarProps };
