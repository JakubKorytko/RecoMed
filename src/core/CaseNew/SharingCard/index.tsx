import React from 'react';
import ComplianceSection from '#app/CaseNew/ComplianceSection';
import SectionCard from '#app/CaseNew/SectionCard';
import { useCaseNew } from '#app/CaseNew/Context';

function SharingCard() {
  const { labels } = useCaseNew();

  return (
    <SectionCard index={4} title={labels.complianceTitle}>
      <ComplianceSection />
    </SectionCard>
  );
}

export default SharingCard;
