const home = {
  title: 'Strona główna',
  subtitle: 'Platforma współpracy lekarzy',
  loadingFeed: 'Ładowanie Twojego feedu...',
  welcomeBack: 'Witaj ponownie,',
  physiciansActiveToday: (count: number) => `${count} lekarzy aktywnych dziś`,
  cases: 'Przypadki',
  discussions: 'Dyskusje',
  physicians: 'Lekarze',
  newCase: 'Nowy przypadek',
  startDiscussion: 'Rozpocznij dyskusję',
  drugLookup: 'Wyszukaj lek',
  activityFeed: 'Aktywność',
  seeAll: 'Zobacz wszystkie',
} as const;

export default home;
