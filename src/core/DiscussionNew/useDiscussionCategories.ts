import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import type { DiscussionCategoryItem } from '#app/DiscussionNew/types';

function useDiscussionCategories(): DiscussionCategoryItem[] {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const categoryLabels = contentGroup('discussions.categories');

  return [
    {
      key: 'drugInteraction',
      label: categoryLabels.drugInteraction,
      icon: 'flask-outline',
      color: colors.specializations.cardiology,
    },
    {
      key: 'diagnosis',
      label: categoryLabels.diagnosis,
      icon: 'search-outline',
      color: colors.specializations.neurology,
    },
    {
      key: 'treatment',
      label: categoryLabels.treatment,
      icon: 'medkit-outline',
      color: colors.specializations.oncology,
    },
    {
      key: 'sideEffects',
      label: categoryLabels.sideEffects,
      icon: 'warning-outline',
      color: colors.specializations.emergency,
    },
    {
      key: 'general',
      label: categoryLabels.general,
      icon: 'chatbubbles-outline',
      color: colors.primary[500],
    },
  ];
}

export default useDiscussionCategories;
