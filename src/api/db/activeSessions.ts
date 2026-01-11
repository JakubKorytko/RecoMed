import type { APITypes } from '@api';

const activeSessions = [
  {
    device: 'iPhone 15 Pro',
    location: 'San Francisco, CA',
    time: new Date(),
    isCurrentSession: true,
  },
  {
    device: 'MacBook Pro',
    location: 'San Francisco, CA',
    time: new Date(Date.now() - 3600000),
  },
] as const satisfies APITypes.User.ActiveSession[];

export default activeSessions;
