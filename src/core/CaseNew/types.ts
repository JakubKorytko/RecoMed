import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

type UploadedImage = {
  id: string;
  name: string;
  type: APITypes.Cases.CaseImageType;
};

type ImageTypeIconMap = Record<
  APITypes.Cases.CaseImageType,
  keyof typeof Ionicons.glyphMap
>;

export type { UploadedImage, ImageTypeIconMap };
