import type { APITypes } from '@api';

type NewMessageModalProps = {
  visible: boolean;
  physicians: APITypes.User.UserPhysicianListItem[];
  onClose: () => void;
  onSelectPhysician: (physician: APITypes.User.UserPhysicianListItem) => void;
};

export type { NewMessageModalProps };
