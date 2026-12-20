import React from 'react';
import LegalCompact from '@components/LegalDocument/Compact';
import { ContactCard, Intro, LastUpdated } from './Blocks';
import usePolicySections from './usePolicySections';

function PrivacyPolicyCompact() {
  const sections = usePolicySections();

  return (
    <LegalCompact
      sections={sections}
      top={
        <>
          <LastUpdated />
          <Intro />
        </>
      }
      footer={<ContactCard />}
    />
  );
}

export default PrivacyPolicyCompact;
