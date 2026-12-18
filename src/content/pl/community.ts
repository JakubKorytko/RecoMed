const community = {
  title: 'Społeczność',
  subtitle: 'Połącz się ze współpracownikami',
  searchPlaceholder: 'Szukaj dyskusji...',
  activePhysicians: 'Aktywni lekarze',
  seeAll: 'Zobacz wszystkich',
  searchPhysicians: 'Baza lekarzy',
  newDiscussions: (count: number) => {
    if (count === 1) return '1 nowa dyskusja';
    const lastDigit = count % 10;
    const lastTwo = count % 100;
    const isFew =
      lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14);
    return `${count} ${isFew ? 'nowe dyskusje' : 'nowych dyskusji'}`;
  },
} as const;

export default community;
