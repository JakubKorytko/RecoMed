import { dedupeCallAPI, forgetDedupedReads } from './dedupe';

jest.mock('@src/utils/deployment', () => () => true);

describe('forgetDedupedReads', () => {
  it('sends a read again after a write, and leaves the write deduped', async () => {
    const send = jest.fn(() => Promise.resolve('response'));

    await dedupeCallAPI('read', send, true);
    await dedupeCallAPI('write', send);
    forgetDedupedReads();
    await dedupeCallAPI('read', send, true);
    await dedupeCallAPI('write', send);

    expect(send).toHaveBeenCalledTimes(3);
  });
});
