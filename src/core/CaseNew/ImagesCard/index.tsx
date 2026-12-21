import React from 'react';
import ImageUploadSection from '#app/CaseNew/ImageUploadSection';
import SectionCard from '#app/CaseNew/SectionCard';
import { useContent } from '@src/context/ContentContext';
import { useCaseNew } from '#app/CaseNew/Context';

function ImagesCard() {
  const { state } = useCaseNew();
  const { content } = useContent();
  const count = state.uploadedImages.filter(
    (image) => !image.markedForRemoval,
  ).length;

  return (
    <SectionCard
      index={3}
      title={content('cases.medicalImages', count)}
      optional
    >
      <ImageUploadSection />
    </SectionCard>
  );
}

export default ImagesCard;
