type OptionModalProps<T extends string> = {
  visible: boolean;
  title: string;
  options: [T, string][];
  selected: T;
  onClose: () => void;
  onSelect: (option: T) => void;
};

export type { OptionModalProps };
