import type { ReactNode } from 'react';
import type { Ionicon } from '@src/types/misc';

interface LegalSectionData {
  id: string;
  title: string;
  content: string;
  icon?: Ionicon;
  color?: string;
}

interface CollapsibleSectionProps {
  section: LegalSectionData;
  index: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

interface TableOfContentsProps {
  sections: LegalSectionData[];
  activeId: string;
  allOpen: boolean;
  onSelect: (id: string) => void;
  onToggleAll: () => void;
  heading: string;
  expandLabel: string;
  collapseLabel: string;
}

interface LegalWideProps {
  sections: LegalSectionData[];
  aside: ReactNode;
  top: ReactNode;
  footer: ReactNode;
}

interface LegalCompactProps {
  sections: LegalSectionData[];
  top: ReactNode;
  footer: ReactNode;
}

export type {
  CollapsibleSectionProps,
  LegalCompactProps,
  LegalSectionData,
  LegalWideProps,
  TableOfContentsProps,
};
