import type { AppRouter } from '@navigation';

const openTagSearch = (
  router: AppRouter,
  tab: 'cases' | 'community',
  tag: string,
) => {
  router.push({
    pathname: `/(tabs)/${tab}`,
    params: { search: `#${tag}` },
  });
};

export default openTagSearch;
