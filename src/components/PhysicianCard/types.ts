import type { APITypes } from '@api';

type PhysicianCardVariant = 'default' | 'compact';

interface PhysicianCardProps {
  physician: APITypes.User.User;
  onPress: () => void;
  variant?: PhysicianCardVariant;
}

export type { PhysicianCardProps, PhysicianCardVariant };
