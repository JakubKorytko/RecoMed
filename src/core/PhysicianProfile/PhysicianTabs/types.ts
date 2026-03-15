import type { PhysicianTab } from '#app/PhysicianProfile/types';

type PhysicianTabsProps = {
  activeTab: PhysicianTab;
  casesCount: number;
  discussionsCount: number;
  onChange: (tab: PhysicianTab) => void;
};

export type { PhysicianTabsProps };
