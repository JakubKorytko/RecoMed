import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import Storage from '@src/Storage';
import values from '@src/values';
import { JSONParse } from '@src/utils/parsers';
import DjangoTransform from '@api/helpers/transformer';
import { routes, maxBytes } from './values';
import { FileTooLargeError, UnreadableImageError } from './errors';
import type {
  PickedImage,
  RouteReturnValue,
  UploadFieldValue,
  UploadPickedImageParams,
  ImageUploadType,
  UploadProgressHandler,
  XHRResponseError,
} from './types';

const toUploadUrl = (endpoint: string) => `${values.apiUrl}${endpoint}`;

const pickImageFromLibrary = async (): Promise<PickedImage | null> => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return null;
  }

  // The picker rejects a damaged file with an internal message.
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    // The server takes no HEIC: Android re-encodes below full quality, iOS by the mode below.
    quality: 0.9,
    preferredAssetRepresentationMode:
      ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
  }).catch(() => {
    throw new UnreadableImageError();
  });

  if (result.canceled || result.assets.length === 0) {
    return null;
  }

  const asset = result.assets[0];
  return {
    uri: asset.uri,
    name: (asset.fileName ?? `upload-${Date.now()}.jpg`).replace(
      /\.heic$/i,
      '.jpg',
    ),
    mimeType: asset.mimeType ?? 'image/jpeg',
    size: asset.fileSize ?? null,
    file: asset.file ?? null,
  };
};

const validateUploadSize = (type: ImageUploadType, size: number | null) => {
  if (size === null) return;
  if (size > maxBytes[type]) {
    throw new FileTooLargeError(maxBytes[type]);
  }
};

const uploadMultipart = async <T>(
  endpoint: string,
  formData: FormData,
  onProgress?: UploadProgressHandler,
): Promise<T> => {
  const token = await Storage.getItem(Storage.keys.authToken);

  return await new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', toUploadUrl(endpoint));
    xhr.withCredentials = true;
    xhr.setRequestHeader('Accept', 'application/json');
    if (token) {
      xhr.setRequestHeader('Authorization', `Token ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;
      onProgress?.(event.loaded / event.total);
    };

    xhr.onload = () => {
      const { responseText } = xhr;
      let parsed: Record<string, unknown> | undefined;

      try {
        parsed = JSONParse(responseText);
      } catch {
        parsed = { responseText };
      }

      if (xhr.status < 200 || xhr.status >= 300) {
        const { error, detail, file } = parsed as XHRResponseError;
        const message =
          error ??
          detail ??
          [file].flat()[0] ??
          `Upload failed with status ${xhr.status}`;
        reject(new Error(message));
        return;
      }

      resolve(DjangoTransform.from(parsed) as T);
      return;
    };

    xhr.onerror = () => {
      reject(new Error('Upload failed due to a network error.'));
    };
    // A large file on a slow link needs more time than an ordinary request.
    xhr.timeout = 180_000;
    xhr.ontimeout = xhr.onerror;

    xhr.send(formData);
  });
};

const buildImageFormData = async (
  asset: PickedImage,
  extraFields: Record<string, UploadFieldValue> = {},
) => {
  const formData = new FormData();

  if (Platform.OS === 'web') {
    const file = asset.file ?? (await (await fetch(asset.uri)).blob());
    formData.append('file', file, asset.name);
  } else {
    formData.append('file', {
      uri: asset.uri,
      name: asset.name,
      type: asset.mimeType,
    } as never);
  }

  for (const [key, value] of Object.entries(extraFields)) {
    if (value === undefined) continue;
    formData.append(key, String(value));
  }

  return formData;
};

const uploadImageToAPI = async <T extends ImageUploadType>(
  uploadType: T,
  data: UploadPickedImageParams<T>,
  onProgress?: UploadProgressHandler,
): Promise<RouteReturnValue[T]> => {
  const { asset, extraFields } = data;
  const formData = await buildImageFormData(asset, extraFields);

  const params = ('params' in data ? data.params : undefined) as never;
  const route = routes[uploadType](params);

  return await uploadMultipart<RouteReturnValue[T]>(
    route,
    formData,
    onProgress,
  );
};

const ImageUploader = {
  upload: uploadImageToAPI,
  pickImageFromLibrary,
  validateUploadSize,
  FileTooLargeError,
  UnreadableImageError,
};

export default ImageUploader;
export type * from './types';
