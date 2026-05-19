import type { RouteParams } from './types';

const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
const CASE_ATTACHMENT_MAX_BYTES = 20 * 1024 * 1024;

const routes = {
  avatar: () => '/uploads/avatar/',
  caseAttachments: ({ caseId }: RouteParams['caseAttachments']) =>
    `/uploads/cases/${caseId}/attachments/`,
} as const;

const maxBytes = {
  avatar: AVATAR_MAX_BYTES,
  caseAttachments: CASE_ATTACHMENT_MAX_BYTES,
} as const;

export { routes, maxBytes };
