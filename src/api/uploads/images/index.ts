import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import DjangoTransform from '@api/transformer';
import Storage from '@src/Storage';
import values from '@src/values';
import { routes, maxBytes } from './values';
import type {
  PickedImage,
  RouteReturnValue,
  UploadFieldValue,
  UploadPickedImageParams,
  ImageUploadType,
} from './types';

type UploadProgressHandler = (progress: number) => void;

const toUploadUrl = (endpoint: string) => `${values.apiUrl}${endpoint}`;

const pickImageFromLibrary = async (): Promise<PickedImage | null> => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
  });

  if (result.canceled || result.assets.length === 0) {
    return null;
  }

  const asset = result.assets[0];
  return {
    uri: asset.uri,
    name: asset.fileName ?? `upload-${Date.now()}.jpg`,
    mimeType: asset.mimeType ?? 'image/jpeg',
    size: asset.fileSize ?? null,
    file: asset.file ?? null,
  };
};

const validateUploadSize = (type: ImageUploadType, size: number | null) => {
  if (size === null) return;
  if (size > maxBytes[type]) {
    throw new Error(`File exceeds the limit of ${maxBytes[type]} bytes.`);
  }
};

type XHRResponseError = {
  error: string | undefined;
  detail: string | undefined;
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
        parsed = JSON.parse(responseText) as Record<string, unknown>;
      } catch {
        parsed = { responseText };
      }

      if (xhr.status < 200 || xhr.status >= 300) {
        const { error, detail } = parsed as XHRResponseError;
        const message =
          error ?? detail ?? `Upload failed with status ${xhr.status}`;
        reject(new Error(message));
        return;
      }

      if (typeof parsed === 'object' && parsed !== null) {
        resolve(DjangoTransform.from(parsed) as T);
        return;
      }

      resolve(parsed as T);
    };

    xhr.onerror = () => {
      reject(new Error('Upload failed due to a network error.'));
    };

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
};

export default ImageUploader;
