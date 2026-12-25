import type { routes } from './values';

type RouteParams = {
  avatar: void;
  caseAttachments: { caseId: string };
};

type RouteReturnValue = {
  avatar: {
    status: string;
    avatar: string | null;
  };
  caseAttachments: never;
};

type PickedImage = {
  uri: string;
  name: string;
  mimeType: string;
  size: number | null;
  file?: File | null;
};

type UploadFieldValue = string | number | boolean | undefined;

type ImageUploadType = keyof typeof routes;

type UploadPickedImageParams<T extends ImageUploadType> =
  RouteParams[T] extends void
    ? {
        asset: PickedImage;
        extraFields?: Record<string, UploadFieldValue>;
      }
    : {
        params: RouteParams[T];
        asset: PickedImage;
        extraFields?: Record<string, UploadFieldValue>;
      };

type UploadProgressHandler = (progress: number) => void;

type XHRResponseError = {
  error: string | undefined;
  detail: string | undefined;
  // Django REST lists a form field's errors under the field's own name.
  file?: string | string[];
};

export type {
  RouteParams,
  RouteReturnValue,
  PickedImage,
  UploadFieldValue,
  UploadPickedImageParams,
  ImageUploadType,
  UploadProgressHandler,
  XHRResponseError,
};
