const time = {
  justNow: 'Właśnie teraz',
  today: 'Dziś',
  yesterday: 'Wczoraj',
  minsAgo: (mins: number) => `${mins} min. temu`,
  hoursAgo: (hours: number) => `${hours} godz. temu`,
  daysAgo: (days: number) => `${days} dni temu`,
} as const;

export default time;
