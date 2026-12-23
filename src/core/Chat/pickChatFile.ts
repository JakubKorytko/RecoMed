import * as DocumentPicker from 'expo-document-picker';
import { File as LocalFile } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import type { ChatFile } from '#app/Chat/types';

// Mirrors the server limit per message.
const MAX_FILES = 3;
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
];

type ChatFileSource = 'photos' | 'files';

const chatFileFromBrowserFile = (file: File): ChatFile => ({
  uri: URL.createObjectURL(file),
  name: file.name,
  mimeType: file.type,
  size: file.size,
  file,
});

/** Client-side pre-check; the server re-validates the file content. */
const validateChatFile = (file: ChatFile): 'type' | 'size' | null => {
  if (!ALLOWED_TYPES.includes(file.mimeType)) return 'type';
  if (file.size !== null && file.size > MAX_BYTES) return 'size';
  return null;
};

const pickOnWeb = () =>
  new Promise<ChatFile[]>((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = ALLOWED_TYPES.join(',');
    // Safari drops the change event when the input is not attached to the document.
    input.style.display = 'none';
    const finish = (files: FileList | null) => {
      input.remove();
      resolve(Array.from(files ?? []).map(chatFileFromBrowserFile));
    };
    input.onchange = () => finish(input.files);
    input.oncancel = () => finish(null);
    document.body.appendChild(input);
    input.click();
  });

// The document picker's Android cache copy is unreadable in Expo Go; this picker grants read access.
const pickDocumentOnAndroid = async (): Promise<ChatFile[]> => {
  const picked = await LocalFile.pickFileAsync({
    mimeTypes: ['application/pdf', 'image/*'],
    multipleFiles: true,
  });
  if (picked.canceled) return [];

  return picked.result.map(({ uri, name, type, size }) => ({
    uri,
    name,
    mimeType: type || 'application/pdf',
    size,
    file: null,
  }));
};

const pickDocumentOnDevice = async (): Promise<ChatFile[]> => {
  const result = await DocumentPicker.getDocumentAsync({
    type: ['application/pdf', 'image/*'],
    copyToCacheDirectory: true,
    multiple: true,
  });
  if (result.canceled) return [];

  return result.assets.map((asset) => ({
    uri: asset.uri,
    name: asset.name,
    mimeType: asset.mimeType ?? 'application/pdf',
    size: asset.size ?? null,
    file: null,
  }));
};

const pickPhotoOnDevice = async (): Promise<ChatFile[]> => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return [];

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.9,
    allowsMultipleSelection: true,
    selectionLimit: MAX_FILES,
    preferredAssetRepresentationMode:
      ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
  });
  if (result.canceled) return [];

  return result.assets.map((asset, index) => ({
    uri: asset.uri,
    name: (asset.fileName ?? `image-${Date.now()}-${index}.jpg`).replace(
      /\.heic$/i,
      '.jpg',
    ),
    mimeType: asset.mimeType ?? 'image/jpeg',
    size: asset.fileSize ?? null,
    file: null,
  }));
};

const pickChatFiles = (source: ChatFileSource = 'photos') => {
  if (Platform.OS === 'web') return pickOnWeb();
  if (source !== 'files') return pickPhotoOnDevice();
  return Platform.OS === 'android'
    ? pickDocumentOnAndroid()
    : pickDocumentOnDevice();
};

export { chatFileFromBrowserFile, MAX_FILES, pickChatFiles, validateChatFile };
export type { ChatFileSource };
