import { File } from 'expo-file-system';
import { Platform } from 'react-native';
import type { ChatFile } from '#app/Chat/types';

const buildAttachmentBody = async (content: string, attachment: ChatFile) => {
  const formData = new FormData();
  formData.append('content', content);
  if (Platform.OS === 'web') {
    const file =
      attachment.file ?? (await (await fetch(attachment.uri)).blob());
    formData.append('files', file, attachment.name);
  } else {
    // Expo fetch cannot send RN {uri} parts; it reads bytes() from blob-like objects.
    const local = new File(attachment.uri);
    formData.append('files', {
      name: attachment.name,
      type: attachment.mimeType,
      bytes: () => local.bytes(),
    } as never);
  }
  return formData;
};

export default buildAttachmentBody;
