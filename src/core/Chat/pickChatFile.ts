import * as DocumentPicker from 'expo-document-picker';
import { File as LocalFile } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import type { ChatFile } from '#app/Chat/types';

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
];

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
  new Promise<ChatFile | null>((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = ALLOWED_TYPES.join(',');
    // Safari drops the change event when the input is not attached to the document.
    input.style.display = 'none';
    const finish = (file: File | undefined) => {
      input.remove();
      resolve(file ? chatFileFromBrowserFile(file) : null);
    };
    input.onchange = () => finish(input.files?.[0]);
    input.oncancel = () => finish(undefined);
    document.body.appendChild(input);
    input.click();
  });

// The document picker's Android cache copy is unreadable in Expo Go; this picker grants read access.
const pickDocumentOnAndroid = async (): Promise<ChatFile | null> => {
  const picked = await LocalFile.pickFileAsync({
    mimeTypes: ['application/pdf', 'image/*'],
  });
  if (picked.canceled) return null;

  const { uri, name, type, size } = picked.result;
  return {
    uri,
    name,
    mimeType: type || 'application/pdf',
    size,
    file: null,
  };
};

const pickDocumentOnDevice = async (): Promise<ChatFile | null> => {
  const result = await DocumentPicker.getDocumentAsync({
    type: ['application/pdf', 'image/*'],
    copyToCacheDirectory: true,
  });
  if (result.canceled || result.assets.length === 0) return null;

  const asset = result.assets[0];
  return {
    uri: asset.uri,
    name: asset.name,
    mimeType: asset.mimeType ?? 'application/pdf',
    size: asset.size ?? null,
    file: null,
  };
};

const pickPhotoOnDevice = async (): Promise<ChatFile | null> => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return null;

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.9,
    preferredAssetRepresentationMode:
      ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
  });
  if (result.canceled || result.assets.length === 0) return null;

  const asset = result.assets[0];
  return {
    uri: asset.uri,
    name: (asset.fileName ?? `image-${Date.now()}.jpg`).replace(
      /\.heic$/i,
      '.jpg',
    ),
    mimeType: asset.mimeType ?? 'image/jpeg',
    size: asset.fileSize ?? null,
    file: null,
  };
};

type ChatFileSource = 'photos' | 'files';

const pickChatFile = (source: ChatFileSource = 'photos') => {
  if (Platform.OS === 'web') return pickOnWeb();
  if (source !== 'files') return pickPhotoOnDevice();
  return Platform.OS === 'android'
    ? pickDocumentOnAndroid()
    : pickDocumentOnDevice();
};

export { chatFileFromBrowserFile, pickChatFile, validateChatFile };
