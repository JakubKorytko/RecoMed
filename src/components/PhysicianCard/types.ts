import type { APITypes } from '@api';

type PhysicianCardVariant = 'default' | 'compact';

type PhysicianCardProps =
  | {
      variant: 'compact';
      physician: APITypes.User.UserListItem;
      onPress: () => void;
    }
  | {
      variant?: 'default';
      physician: APITypes.User.UserProfile;
      /** From GET /stats/user/:id/ - not embedded in profile payload. */
      stats?: APITypes.User.UserStats;
      onPress: () => void;
    };

export type { PhysicianCardProps, PhysicianCardVariant };
