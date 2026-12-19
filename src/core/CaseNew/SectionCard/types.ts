import type React from 'react';

type SectionCardProps = {
  // Position in the entrance cascade.
  index: number;
  title?: string;
  optional?: boolean;
  accentColor?: string;
  children: React.ReactNode;
};

export type { SectionCardProps };
