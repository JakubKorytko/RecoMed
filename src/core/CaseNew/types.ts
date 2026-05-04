import type { Ionicons } from '@expo/vector-icons';
import type { APITypes } from '@api';

type UploadedImage = {
  id: string;
  name: string;
  type: APITypes.Cases.CaseImageType;
  status: 'existing' | 'pending' | 'uploading' | 'uploaded' | 'failed';
  caseImageId?: number;
  remoteUrl?: string;
  localUri?: string;
  fileSize?: number;
  mimeType?: string;
  progress?: number;
  markedForRemoval?: boolean;
};

type ImageTypeIconMap = Record<
  APITypes.Cases.CaseImageType,
  keyof typeof Ionicons.glyphMap
>;

type UseCaseHeaderActions = {
  id: string;
  caseData: APITypes.Cases.MedicalCase | null;
  setReportTarget: (
    report: {
      targetType: APITypes.Reports.ReportTargetType;
      targetId: number;
      targetAuthorId?: number;
    } | null,
  ) => void;
};

export type { UploadedImage, ImageTypeIconMap, UseCaseHeaderActions };
