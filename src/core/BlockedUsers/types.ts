import type { StyleProp, ViewStyle } from 'react-native';
import type { APITypes, APIStatusValue } from '@api';

type BlockedUsersViewProps = {
  blockedUsers: APITypes.User.UserCard[];
  status: APIStatusValue;
  onUnblock: (userId: number) => void;
};

interface BlockedRowProps {
  name: string;
  onUnblock: () => void;
  style?: StyleProp<ViewStyle>;
}

export type { BlockedRowProps, BlockedUsersViewProps };
