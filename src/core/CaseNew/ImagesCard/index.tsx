import React from 'react';
import ImageUploadSection from '#app/CaseNew/ImageUploadSection';
import SectionCard from '#app/CaseNew/SectionCard';
import { useCaseNew } from '#app/CaseNew/Context';

function ImagesCard() {
  const { labels } = useCaseNew();

  return (
    <SectionCard index={3} title={labels.imagesTitle} optional>
      <ImageUploadSection />
    </SectionCard>
  );
}

export default ImagesCard;
