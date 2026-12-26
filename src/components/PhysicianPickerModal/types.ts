type PhysicianPickerProps = {
  title: string;
  multiple?: boolean;
  selectedIds: number[];
  excludedIds: number[];
  onConfirm: (ids: number[]) => void;
  onClose: () => void;
};

type PhysicianPickerModalProps = PhysicianPickerProps & { visible: boolean };

export type { PhysicianPickerModalProps, PhysicianPickerProps };
