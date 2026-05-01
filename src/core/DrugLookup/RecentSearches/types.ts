type RecentSearchesProps = {
  onSearch: (query: string) => void;
  onDeleteSearch: (query: string) => void;
  refreshTrigger?: number;
};

export type { RecentSearchesProps };
