import { ImageUploader } from '@api';
import { useContent } from '@src/context/ContentContext';

function useUploadErrorMessage() {
  const { content } = useContent();

  return (error: unknown) => {
    if (error instanceof ImageUploader.FileTooLargeError) {
      return content('common.fileTooLarge', error.megabytes);
    }
    if (error instanceof ImageUploader.UnreadableImageError) {
      return content('common.unreadableImage');
    }
    return error instanceof Error
      ? error.message
      : content('common.uploadFailedMessage');
  };
}

export default useUploadErrorMessage;
