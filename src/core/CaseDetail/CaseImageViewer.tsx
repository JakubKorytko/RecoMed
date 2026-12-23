import React from 'react';
import ImageViewerModal from '@components/ImageViewerModal';
import { useContent } from '@src/context/ContentContext';
import toViewedImage from './toViewedImage';
import type { APITypes } from '@api';

function CaseImageViewer({
  image,
  onClose,
}: {
  image: APITypes.Cases.CaseImage | null;
  onClose: () => void;
}) {
  const { contentGroup } = useContent();

  return (
    <ImageViewerModal
      image={toViewedImage(image, contentGroup('cases.imageTypeLabels'))}
      onClose={onClose}
    />
  );
}

export default CaseImageViewer;
