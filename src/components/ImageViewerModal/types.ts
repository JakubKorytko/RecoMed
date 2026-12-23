type ViewedImage = {
  url: string;
  /** File name offered on download. */
  name: string;
  title?: string;
  description?: string;
};

type ImageViewerModalProps = {
  image: ViewedImage | null;
  onClose: () => void;
};

export type { ImageViewerModalProps, ViewedImage };
