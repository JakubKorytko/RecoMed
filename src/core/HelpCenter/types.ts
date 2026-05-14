import type { Dispatch, SetStateAction } from 'react';
import type React from 'react';
import type { Router } from 'expo-router';

type HelpCenterFAQ = {
  question: string;
  answer: string;
};

type HelpCenterRouter = Pick<Router, 'push'>;

type HelpCenterViewProps = {
  router: HelpCenterRouter;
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

export type {
  HelpCenterFAQ,
  HelpCenterRouter,
  HelpCenterViewProps,
  FAQSectionProps,
};
