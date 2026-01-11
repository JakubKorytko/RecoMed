import users from '@api/db/users';
import type { APITypes } from '@api';

const discussionParticipants: Record<string, APITypes.User.User[]> = {
  'disc-1': [users[1], users[2], users[3]],
  'disc-2': [users[0], users[5]],
  'disc-3': [users[0], users[1], users[2], users[5]],
};

export default discussionParticipants;
