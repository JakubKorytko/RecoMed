import getHistoryEntries from './getHistoryEntries';

it('lists only the fields that changed', () => {
  const entries = getHistoryEntries(
    [
      {
        createdAt: '2026-01-01T00:00:00Z',
        editor: { name: 'Ann' },
        previousSnapshot: { title: 'Old', tags: ['a'], isUrgent: false },
        newSnapshot: { title: 'New', tags: ['a'], isUrgent: false },
      },
    ],
    (field, side) => `${field} ${side}`,
    ['Yes', 'No'],
  );

  expect(entries).toEqual([
    {
      id: 0,
      createdAt: '2026-01-01T00:00:00Z',
      editor: { name: 'Ann' },
      beforeLabel: 'title before',
      afterLabel: 'title after',
      beforeValue: 'Old',
      afterValue: 'New',
    },
  ]);
});
