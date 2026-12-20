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
};
