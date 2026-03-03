import type { CaseImageType } from './types';

interface CaseImage {
  id: number;
  url: string;
  type: CaseImageType;
  description: string;
  uploadedAt: string;
}

export default CaseImage;
