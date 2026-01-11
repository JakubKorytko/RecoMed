import type { APITypes } from '@api';

type NewMessageModalProps = {
  visible: boolean;
  physicians: APITypes.User.User[];
  onClose: () => void;
  onSelectPhysician: (physician: APITypes.User.User) => void;
};

export type { NewMessageModalProps };
