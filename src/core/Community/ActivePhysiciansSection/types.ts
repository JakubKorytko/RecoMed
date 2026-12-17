import type { APIStatusValue, APITypes } from '@api';

type ActivePhysiciansSectionProps = {
  physicians: APITypes.User.UserPhysicianListItem[];
  physiciansStatus: APIStatusValue;
  isWide: boolean;
  onPhysicianPress: (physician: APITypes.User.UserPhysicianListItem) => void;
  openAllPhysicians: () => void;
  onRetry?: () => void;
};

export type { ActivePhysiciansSectionProps };
