import type { APITypes } from '@api';

type CategoriesGridProps = {
  onCategorySelect: (category: APITypes.Drugs.DrugCategory) => void;
};

export type { CategoriesGridProps };
