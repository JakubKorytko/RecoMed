import users from '@api/db/users';
import type { APITypes } from '@api';

const caseContributors: Record<string, APITypes.User.User[]> = {
  'case-1': [users[1], users[4]],
  'case-2': [users[0], users[4]],
  'case-3': [users[2]],
};

export default caseContributors;
