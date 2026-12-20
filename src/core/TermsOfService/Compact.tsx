import React from 'react';
import LegalCompact from '@components/LegalDocument/Compact';
import { Agreement, Contact, Intro, LastUpdated, Notice } from './Blocks';
import useTermsSections from './useTermsSections';

function TermsOfServiceCompact() {
  const sections = useTermsSections();

  return (
    <LegalCompact
      sections={sections}
      top={
        <>
          <LastUpdated />
          <Intro />
          <Notice />
        </>
      }
      footer={
        <>
          <Agreement />
          <Contact />
        </>
      }
    />
  );
}

export default TermsOfServiceCompact;
