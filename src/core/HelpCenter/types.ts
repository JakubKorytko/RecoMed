import type { Dispatch, SetStateAction } from 'react';
import type React from 'react';

type HelpCenterFAQ = {
  question: string;
  answer: string;
};

type HelpCenterViewProps = {
  search: { query: string; onChange: Dispatch<SetStateAction<string>> };
  faq: {
    items: HelpCenterFAQ[];
    openIndex: number | null;
    setOpenIndex: Dispatch<SetStateAction<number | null>>;
  };
  actions: {
    contactSupport: () => void;
    reportBug: () => void;
    featureRequest: () => void;
    communityGuidelines: () => void;
    callEmergency: () => void;
  };
  emergency: { title: string; message: string; callLabel: string };
};

type FAQSectionProps = {
  filteredFAQ: HelpCenterFAQ[];
  openFAQ: number | null;
  setOpenFAQ: React.Dispatch<React.SetStateAction<number | null>>;
  searchQuery: string;
};

export type { HelpCenterFAQ, HelpCenterViewProps, FAQSectionProps };
