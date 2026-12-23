import type { APITypes } from '@api';
import type { ViewedImage } from '@components/ImageViewerModal/types';

function toViewedImage(
  image: APITypes.Cases.CaseImage | null,
  typeLabels: Record<APITypes.Cases.CaseImageType, string>,
): ViewedImage | null {
  if (!image) return null;
  const extension = image.url.split('.').pop() ?? 'jpg';
  return {
    url: image.url,
    name: `${image.type}-${image.id}.${extension}`,
    title: typeLabels[image.type],
    description: image.description,
  };
}

export default toViewedImage;
