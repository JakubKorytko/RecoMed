import type { CaseImageStatus, CaseImageType } from './types';

interface CaseImage {
  id: number;
  url: string;
  imageUrl?: string | null;
  type: CaseImageType;
  description: string;
  provenance?: Record<string, unknown>;
  status?: CaseImageStatus;
  uploadedAt: string;
}

export default CaseImage;
