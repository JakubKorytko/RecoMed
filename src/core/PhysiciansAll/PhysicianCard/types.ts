import type { APITypes } from '@api';
import type { StyleProp, ViewStyle } from 'react-native';

type PhysicianCardProps = {
  physician: APITypes.User.UserPhysicianListItem;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export type { PhysicianCardProps };
