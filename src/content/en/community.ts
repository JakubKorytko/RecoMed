const community = {
  title: 'Community',
  subtitle: 'Connect with colleagues',
  searchPlaceholder: 'Search discussions...',
  activePhysicians: 'Active Physicians',
  seeAll: 'See All',
  searchPhysicians: 'Physician database',
  newDiscussions: (count: number) =>
    count === 1 ? '1 new discussion' : `${count} new discussions`,
} as const;

export default community;
