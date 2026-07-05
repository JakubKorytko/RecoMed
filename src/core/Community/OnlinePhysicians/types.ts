import type { APITypes } from '@api';

type OnlinePhysiciansProps = {
  physicians: APITypes.User.UserPhysicianListItem[];
  onPhysicianPress: (physician: APITypes.User.UserPhysicianListItem) => void;
};

export type { OnlinePhysiciansProps };
