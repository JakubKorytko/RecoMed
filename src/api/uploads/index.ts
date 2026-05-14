// ============ Uploads API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { API } from '@api/internal.types';
import type { PresignUploadRequest } from './models/request.types';
import type {
  AvatarUploadResponse,
  CaseAttachmentUploadResponse,
  PresignUploadResponse,
} from './models';

const routes = bindRoutes({
  avatar: '/uploads/avatar/',
  caseAttachments: '/uploads/cases/:caseId/attachments/',
  presign: '/uploads/presign/',
});

const uploadsApi = Auth({
  $getPresign: routes.presign.post<
    PresignUploadRequest,
    PresignUploadResponse
  >(),

  $uploadAvatar: routes.avatar.post<FormData, AvatarUploadResponse>(),

  $uploadCaseAttachment: routes.caseAttachments.post<
    FormData,
    CaseAttachmentUploadResponse
  >(),
}) satisfies API;

export default uploadsApi;
export type * as UploadsTypes from './models';
export type * as ImageTypes from './images';
