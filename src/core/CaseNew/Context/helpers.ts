import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

const IMAGE_TYPE_ICONS: Record<
  APITypes.Cases.CaseImageType,
  keyof typeof Ionicons.glyphMap
> = {
  xray: 'scan-outline',
  mri: 'fitness-outline',
  ct: 'fitness-outline',
  ultrasound: 'pulse-outline',
  ecg: 'pulse-outline',
  photo: 'image-outline',
  pathology: 'flask-outline',
};

export default IMAGE_TYPE_ICONS;
