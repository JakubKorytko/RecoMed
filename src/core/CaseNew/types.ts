import type { ReportTarget } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';

type UploadedImageStatus =
  | 'existing'
  | 'pending'
  | 'uploading'
  | 'uploaded'
  | 'failed';

type UploadedImage = {
  id: string;
  name: string;
  type: APITypes.Cases.CaseImageType;
  status: UploadedImageStatus;
  caseImageId?: number;
  remoteUrl?: string;
  localUri?: string;
  fileSize?: number;
  mimeType?: string;
  progress?: number;
  markedForRemoval?: boolean;
};

type UseCaseHeaderActions = {
  id: string;
  caseData: APITypes.Cases.MedicalCaseDetail | null;
  setReportTarget: (report: ReportTarget) => void;
};

export type { UploadedImage, UploadedImageStatus, UseCaseHeaderActions };
