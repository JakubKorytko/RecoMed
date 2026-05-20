# Uploads (Client)

**Backend:** Refer to **RecoMedAPI** docs (uploads domain and file-upload behavior).

API layer: `src/api/endpoints/uploads/`
- `uploads$getPresign` - `POST /uploads/presign/` (defined, not used by current UI flows)
- `uploads$uploadAvatar` - `POST /uploads/avatar/`
- `uploads$uploadCaseAttachment` - `POST /uploads/cases/:caseId/attachments/`

Client helper: `ImageUploader` (`src/api/endpoints/uploads/images/index.ts`)

## ImageUploader

Methods:
- `pickImageFromLibrary` - `expo-image-picker`, requests media permission
- `validateUploadSize(type, size)` - `maxBytes` per upload type
- `upload(type, { asset, params?, extraFields? }, onProgress?)`

Implementation:
- `buildImageFormData` - web uses `Blob`; native uses `{ uri, name, type }`
- `uploadMultipart` via `XMLHttpRequest` with `Authorization` `Token` header
- Progress callback on `xhr.upload.onprogress`
- Response parsed through `DjangoTransform`

Upload types:
- `avatar` -> `/uploads/avatar/`
- `caseAttachments` -> `/uploads/cases/:caseId/attachments/` (`extraFields`: `type`, `description`)

## Presign flow

The API exposes `uploads$getPresign` for direct-to-storage uploads.
Current app uses multipart POST to Django endpoints instead.
No client code calls `getPresign` today; documented for future/large files.

## Avatar in profile edit

`useProfileEditActions.handleChangePhoto`:
1. `pickImageFromLibrary`
2. `validateUploadSize('avatar')`
3. `ImageUploader.upload('avatar', { asset }, progress -> UI bar)`
4. On success `refreshCurrentUser` (avatar URL from profile)
5. Modals for success/failure

Profile tab `onEditAvatar` opens modal that delegates to same flow.

## Case attachment UX

`CaseNew` `ImageUploadSection`:
- `handleUploadImage` modal -> pick image
- `createPendingImageDraft` in form state (`localUri`, pending status)
- Thumbnails with upload progress on submit
- `uploadPendingImages` after case created/updated:
  - Sequential upload per pending image
  - status transitions: `pending` -> `uploading` -> `uploaded` | `failed`
  - `dispatch` `updateImage` for progress

Case detail:
- Displays remote `CaseImage` from API (`url`, `type`, `description`)
- `ImageViewerModal` fullscreen view
- No re-upload on detail; edit case reopens `/case/new?id=`

## Size limits

`maxBytes` in `uploads/images/values.ts` per type (`avatar` vs `caseAttachments`).
Violations throw before upload starts.

## Error handling

- `common.uploadFailedTitle` / `uploadFailedMessage` modals
- Failed attachments stay in failed state on case form; user can remove and retry submit

## Auth

All upload XHR requests attach `Token` from `Storage.keys.authToken`.
`withCredentials` true for cookie-compatible backends.
