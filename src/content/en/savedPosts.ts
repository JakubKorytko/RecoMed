const savedPosts = {
  title: 'Saved posts',
  save: 'Save post',
  unsave: 'Remove from saved',
  emptyTitle: 'Nothing saved yet',
  emptyDescription:
    'Tap the bookmark on a case or discussion to keep it here for later.',
  type: { case: 'Case', discussion: 'Discussion' },
} as const;

export default savedPosts;
