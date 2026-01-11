import type { APITypes } from '@api';

type ImageViewerModalProps = {
  visible: boolean;
  image: APITypes.Cases.CaseImage | null;
  onClose: () => void;
};

export type { ImageViewerModalProps };
