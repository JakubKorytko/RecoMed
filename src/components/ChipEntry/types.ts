type ChipEntryProps = {
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  onAdd: () => void;
  items: string[];
  onRemove: (item: string) => void;
  addDisabled?: boolean;
  maxLength?: number;
};

export type { ChipEntryProps };
