import values from '@src/values';

const home = {
  title: values.appName,
  subtitle: 'Clinician Collaboration',
  loadingFeed: 'Loading your feed...',
  welcomeBack: 'Welcome back,',
  physiciansActiveToday: (count: number) => `${count} physicians active today`,
  cases: 'Cases',
  discussions: 'Discussions',
  physicians: 'Physicians',
  newCase: 'New Case',
  startDiscussion: 'Start Discussion',
  drugLookup: 'Drug Lookup',
  activityFeed: 'Activity Feed',
  seeAll: 'See All',
  noActivityFound: 'No Activity Found',
  noActivityDescription:
    'There are no recent cases or discussions in your feed.',
  startActivity: 'Start Activity',
} as const;

export default home;
