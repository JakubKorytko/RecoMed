import React from 'react';
import TagsSection from '#app/CaseNew/TagsSection';
import SectionCard from '#app/CaseNew/SectionCard';
import { useCaseNew } from '#app/CaseNew/Context';

function TagsCard() {
  const { labels } = useCaseNew();

  return (
    <SectionCard index={5} title={labels.tagsTitle} optional>
      <TagsSection />
    </SectionCard>
  );
}

export default TagsCard;
