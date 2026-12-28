import values from '@src/values';
import { merge, squash } from '@src/content/helpers';
import { plural } from '@src/content/pl/helpers';

const { _ } = squash;

const physician = {
  title: 'Profil lekarza',
  notFound: {
    title: 'Lekarz nie znaleziony',
    message: 'Nie znaleziono lekarza',
  },
  yearsOfExperience: (years: number) => {
    const word = plural(years, { one: 'rok', few: 'lata', many: 'lat' });
    return `${years} ${word} doświadczenia`;
  },
  banReasonFromProfile: 'Ban nadany z profilu użytkownika',
  message: 'Wiadomość',
  report: 'Zgłoś',
  follow: 'Obserwuj',
  following: 'Obserwujesz',
  cases: 'Przypadki',
  casesInvolved: 'Udział w przypadkach',
  discussions: 'Dyskusje',
  reputation: 'Reputacja',
  about: 'O lekarzu',
  memberSince: 'Członek od',
  noCases: 'Brak udostępnionych przypadków',
  noDiscussions: 'Brak rozpoczętych dyskusji',
  options: {
    title: 'Opcje',
    message: 'Co chcesz zrobić?',
    shareProfile: 'Udostępnij profil',
    reportUser: 'Zgłoś użytkownika',
    blockUser: 'Zablokuj użytkownika',
  },
  shareProfile: {
    title: 'Link do profilu skopiowany',
    message: 'Link do profilu został skopiowany do schowka.',
    shareMessage: (name: string, specialization: string, hospital: string) =>
      squash(
        `Sprawdź profil ${name} na ${values.appName}!`,
        _,
        specialization ? `${specialization} w ${hospital}` : hospital,
        _,
        `Otwórz w aplikacji ${values.appName}, aby się połączyć.`,
      ),
  },
  reportUser: {
    title: 'Zgłoś użytkownika',
    message: 'Wybierz powód zgłoszenia tego użytkownika.',
    reasons: {
      inappropriateContent: 'Nieodpowiednia treść',
      spam: 'Spam',
      fakeProfile: 'Fałszywy profil',
      other: 'Inne',
    },
    submitted: {
      title: 'Zgłoszenie przesłane',
      message:
        'Dziękujemy za zgłoszenie. Nasz zespół przeanalizuje je wkrótce.',
    },
  },
  banDuration: {
    title: 'Wybierz czas trwania bana',
    message: (name: string) => `Wybierz czas trwania bana dla ${name}.`,
    options: {
      oneWeek: '1 tydzień',
      twoWeeks: '2 tygodnie',
      oneMonth: '1 miesiąc',
      threeMonths: '3 miesiące',
      permanent: 'Na stałe',
    },
  },
  messagesOff: {
    title: 'Wiadomości są wyłączone',
    message: 'Ten lekarz nie przyjmuje nowych wiadomości.',
  },
  blockUser: {
    title: 'Zablokować użytkownika?',
    message: (name: string) =>
      merge(
        `Czy na pewno chcesz zablokować ${name}?`,
        'Nie będzie mógł wysyłać Ci wiadomości ani widzieć Twojej aktywności.',
      ),
    blocked: {
      title: 'Użytkownik zablokowany',
      message: (name: string) => `${name} został zablokowany.`,
    },
    unblock: 'Odblokuj',
    unblockTitle: 'Odblokować użytkownika?',
    unblockMessage: (name: string) =>
      `Czy chcesz odblokować użytkownika ${name}?`,
    cannotMessage:
      'Wiadomości są niedostępne, ponieważ jeden z użytkowników zablokował drugiego.',
    block: 'Zablokuj',
    confirmBlock: 'Potwierdź blokadę',
  },
  all: {
    title: 'Wszyscy lekarze',
    registered: (count: number) => {
      const word = plural(count, {
        one: 'zarejestrowany',
        few: 'zarejestrowani',
        many: 'zarejestrowanych',
      });
      return `${count} ${word}`;
    },
    searchPlaceholder: 'Szukaj lekarzy...',
    physiciansOnline: (count: number) => {
      const word = plural(count, {
        one: 'lekarz',
        few: 'lekarze',
        many: 'lekarzy',
      });
      return `${count} ${word} online`;
    },
    sortBy: 'Sortuj według:',
    reputation: 'Reputacja',
    name: 'Imię i nazwisko',
    online: 'Online',
    noPhysiciansFound: 'Nie znaleziono lekarzy',
    filters: {
      all: 'Wszyscy',
      cardiology: 'Kardiologia',
      neurology: 'Neurologia',
      oncology: 'Onkologia',
      pediatrics: 'Pediatria',
      surgery: 'Chirurgia',
      radiology: 'Radiologia',
    },
  },
} as const;

export default physician;
