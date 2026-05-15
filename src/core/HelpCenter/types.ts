import type { Dispatch, SetStateAction } from 'react';
import type React from 'react';

type HelpCenterFAQ = {
  question: string;
  answer: string;
};

type HelpCenterViewProps = {
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  filteredFAQ: HelpCenterFAQ[];
  openFAQ: number | null;
  setOpenFAQ: Dispatch<SetStateAction<number | null>>;
  contactSupport: () => void;
  reportBug: () => void;
  featureRequest: () => void;
  communityGuidelines: () => void;
  emergencyTitle: string;
  emergencyMessage: string;
  emergencyCallLabel: string;
  callEmergency: () => void;
};

type FAQSectionProps = {
  filteredFAQ: HelpCenterFAQ[];
  openFAQ: number | null;
  setOpenFAQ: React.Dispatch<React.SetStateAction<number | null>>;
  searchQuery: string;
};

export type { HelpCenterFAQ, HelpCenterViewProps, FAQSectionProps };
