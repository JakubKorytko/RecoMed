import type { User } from '@src/types/user';

type OnlinePhysiciansProps = {
  physicians: User[];
  onPhysicianPress: (physician: User) => void;
};

export type { OnlinePhysiciansProps };
