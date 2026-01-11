import type { APITypes } from '@api';

type CaseImagesProps = {
  images: APITypes.Cases.CaseImage[];
  onImagePress: (image: APITypes.Cases.CaseImage) => void;
};

export type { CaseImagesProps };
