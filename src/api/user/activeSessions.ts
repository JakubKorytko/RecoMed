import type { ActiveSession } from '@src/types/user';

const mockedActiveSessions = [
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
] as const satisfies ActiveSession[];

export default mockedActiveSessions;
