import type { User } from '@src/types/user';

type NewMessageModalProps = {
  visible: boolean;
  physicians: User[];
  onClose: () => void;
  onSelectPhysician: (physician: User) => void;
};

export type { NewMessageModalProps };
