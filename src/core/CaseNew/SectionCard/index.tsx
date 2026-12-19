import React from 'react';
import FormSectionCard from '@components/FormSectionCard';
import type { SectionCardProps } from './types';

function SectionCard(props: SectionCardProps) {
  return <FormSectionCard cascadeKey="case-new" {...props} />;
}

export default SectionCard;
