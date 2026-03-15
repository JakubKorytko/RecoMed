import type { APITypes } from '@api';

type PhysicianCardProps = {
  physician: APITypes.User.User;
  onPress: () => void;
};

export type { PhysicianCardProps };
