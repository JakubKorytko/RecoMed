import { plural } from '@src/content/pl/helpers';
import values from '@src/values';

const home = {
  title: values.appName,
  subtitle: 'Platforma współpracy klinicznej',
  welcomeBack: 'Witaj ponownie,',
  physiciansActiveToday: (count: number) =>
    `${count} ${plural(count, {
      one: 'lekarz aktywny',
      few: 'lekarze aktywni',
      many: 'lekarzy aktywnych',
    })} dzisiaj`,
  cases: 'Przypadki',
  discussions: 'Dyskusje',
  physicians: 'Lekarze',
  newCase: 'Nowy przypadek',
  startDiscussion: 'Rozpocznij dyskusję',
  drugLookup: 'Wyszukiwarka leków',
  activityFeed: 'Kanał aktywności',
  getStarted: 'Zacznij tutaj',
  getStartedSubtitle: 'Krótkie tutoriale wideo',
  seeAll: 'Zobacz wszystkie',
  noActivityFound: 'Brak aktywności',
  noActivityDescription:
    'W Twoim kanale aktywności nie ma ostatnich przypadków ani dyskusji.',
  startActivity: 'Udostępnij nowy przypadek',
} as const;

export default home;
