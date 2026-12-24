import { ImageUploader } from '@api';
import { useContent } from '@src/context/ContentContext';
import useUploadErrorMessage from '@src/hooks/useUploadErrorMessage';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { createPendingImageDraft } from './helpers';
import type { APITypes } from '@api';
import type { UseNewCaseFormActionsArgs } from './types';

function useImageActions(dispatch: UseNewCaseFormActionsArgs['dispatch']) {
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();
  const uploadErrorMessage = useUploadErrorMessage();

  const showFailure = (error: unknown) => {
    showModal({
      title: content('common.uploadFailedTitle'),
      message: uploadErrorMessage(error),
      icon: 'alert-circle',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const queue = (
    asset: APITypes.Images.PickedImage | null,
    replaceImageId?: string,
  ) => {
    try {
      const draft = createPendingImageDraft(asset);
      if (!draft) return;
      if (replaceImageId) {
        dispatch({ type: 'removeImage', id: replaceImageId });
      }
      dispatch({ type: 'addImage', value: draft });
    } catch (error) {
      showFailure(error);
    }
  };

  const pick = async (replaceImageId?: string) => {
    try {
      queue(await ImageUploader.pickImageFromLibrary(), replaceImageId);
    } catch (error) {
      showFailure(error);
    }
  };

  const dropImages = (assets: APITypes.Images.PickedImage[]) => {
    for (const asset of assets) {
      if (asset.mimeType.startsWith('image/')) queue(asset);
      else showFailure(new Error(content('common.imagesOnly')));
    }
  };

  return {
    pickImage: () => void pick(),
    replaceImage: (id: string) => void pick(id),
    dropImages,
  };
}

export default useImageActions;
