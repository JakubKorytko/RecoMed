import values from '@src/values';

const home = {
  title: values.appName,
  subtitle: 'Clinician Collaboration',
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
  getStarted: 'Get started',
  getStartedSubtitle: 'Short video tutorials',
  noActivityFound: 'No Activity Found',
  noActivityDescription:
    'There are no recent cases or discussions in your feed.',
  startActivity: 'Share New Case',
} as const;

export default home;
