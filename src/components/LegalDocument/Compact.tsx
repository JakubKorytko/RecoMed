import React, { useState } from 'react';
import ScrollView from '@components/ScrollView';
import CollapsibleSection from './CollapsibleSection';
import styles from './styles';
import type { LegalCompactProps } from './types';

function LegalCompact({ sections, top, footer }: LegalCompactProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ScrollView contentContainerStyle={styles.compactContent}>
      {top}
      {sections.map((section, index) => (
        <CollapsibleSection
          key={section.id}
          section={section}
          index={index}
          isOpen={openId === section.id}
          onToggle={(id) => setOpenId((cur) => (cur === id ? null : id))}
        />
      ))}
      {footer}
    </ScrollView>
  );
}

export default LegalCompact;
