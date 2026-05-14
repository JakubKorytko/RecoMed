import type { APIStatusValue, APITypes } from '@api';

type ActivePhysiciansSectionProps = {
  physicians: APITypes.User.User[];
  physiciansStatus: APIStatusValue;
  isWide: boolean;
  onPhysicianPress: (physician: APITypes.User.User) => void;
  openAllPhysicians: () => void;
};

export type { ActivePhysiciansSectionProps };
