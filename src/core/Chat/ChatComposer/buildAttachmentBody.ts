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
    formData.append('files', {
      uri: attachment.uri,
      name: attachment.name,
      type: attachment.mimeType,
    } as never);
  }
  return formData;
};

export default buildAttachmentBody;
