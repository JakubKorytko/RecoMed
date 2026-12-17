import type { Href } from 'expo-router';
import type { Ionicon } from '@src/types/misc';

type RoutePath = Extract<Href, string>;

type NavItem = {
  key: string;
  label: string;
  icon: Ionicon;
  activeIcon: Ionicon;
  target: RoutePath;
};

type FooterAction = {
  icon: Ionicon;
  target: RoutePath;
  accessibilityLabel: string;
};

type PersistentNavBarProps = {
  items: NavItem[];
  activeKey: string | undefined;
  footerAction: FooterAction | null;
  onItemPress: (target: RoutePath) => void;
  onFooterActionPress: (target: RoutePath) => void;
};

type NavTabPillAxis = 'horizontal' | 'vertical';

type HorizontalSlot = { x: number; width: number; height: number };

type VerticalSlot = { y: number; height: number };

type NavTabPillSlot = HorizontalSlot | VerticalSlot;

type LastAppliedHorizontal = {
  index: number;
  x: number;
  width: number;
  height: number;
};

type LastAppliedVertical = { index: number; y: number; height: number };

type LastApplied = LastAppliedHorizontal | LastAppliedVertical;

export type {
  RoutePath,
  NavItem,
  FooterAction,
  PersistentNavBarProps,
  NavTabPillAxis,
  NavTabPillSlot,
  VerticalSlot,
  LastAppliedVertical,
  HorizontalSlot,
  LastAppliedHorizontal,
  LastApplied,
};
