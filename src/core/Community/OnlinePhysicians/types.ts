import type { APITypes } from '@api';

type OnlinePhysiciansProps = {
  physicians: APITypes.User.User[];
  onPhysicianPress: (physician: APITypes.User.User) => void;
};

export type { OnlinePhysiciansProps };
