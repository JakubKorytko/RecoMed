import { router } from 'expo-router';
import type { Href } from 'expo-router';

function openSavedDetail(href: Href, isEditMode: boolean) {
  // Leaving the edit form first keeps a single copy of the detail in the history.
  if (isEditMode && router.canGoBack()) router.back();
  router.replace(href);
}

export default openSavedDetail;
