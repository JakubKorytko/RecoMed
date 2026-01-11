import type { CaseImageType } from './types';

interface CaseImage {
  id: string;
  url: string;
  type: CaseImageType;
  description: string;
  uploadedAt: string;
}

export default CaseImage;
