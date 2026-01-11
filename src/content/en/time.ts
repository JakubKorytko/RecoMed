const time = {
  justNow: 'Just now',
  today: 'Today',
  yesterday: 'Yesterday',
  minsAgo: (mins: number) => `${mins}m ago`,
  hoursAgo: (hours: number) => `${hours}h ago`,
  daysAgo: (days: number) => `${days}d ago`,
} as const;

export default time;
