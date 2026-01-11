import type { APITypes } from '@api';

interface PhysicianCardProps {
  physician: APITypes.User.User;
  onPress: () => void;
  variant?: 'default' | 'compact';
}

export type { PhysicianCardProps };
