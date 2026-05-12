import type { Ionicon } from '@src/types/misc';

type NavItem = {
  key: string;
  label: string;
  icon: Ionicon;
  activeIcon: Ionicon;
  target: string;
};

type FooterAction = {
  icon: Ionicon;
  target: string;
  accessibilityLabel: string;
};

type PersistentNavBarProps = {
  items: NavItem[];
  activeKey: string | undefined;
  footerAction: FooterAction | null;
  onItemPress: (target: string) => void;
  onFooterActionPress: (target: string) => void;
};

export type { NavItem, FooterAction, PersistentNavBarProps };
