import type { User } from '@src/types/user';

interface PhysicianCardProps {
  physician: User;
  onPress: () => void;
  variant?: 'default' | 'compact';
}

export type { PhysicianCardProps };
