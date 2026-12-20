const savedPosts = {
  title: 'Zapisane posty',
  save: 'Zapisz post',
  unsave: 'Usuń z zapisanych',
  emptyTitle: 'Nic jeszcze nie zapisano',
  emptyDescription:
    'Dotknij zakładki przy przypadku lub dyskusji, aby zachować go tutaj na później.',
  type: { case: 'Przypadek', discussion: 'Dyskusja' },
} as const;

export default savedPosts;
