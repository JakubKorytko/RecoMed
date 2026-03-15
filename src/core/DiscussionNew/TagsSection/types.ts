type TagsSectionProps = {
  tags: string[];
  suggestions: string[];
  customTag: string;
  maxTags: number;
  onToggleTag: (tag: string) => void;
  onCustomTagChange: (value: string) => void;
  onAddCustomTag: () => void;
};

export type { TagsSectionProps };
