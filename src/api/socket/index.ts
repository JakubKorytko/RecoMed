import { JSONParse } from '@src/utils/parsers';
import DjangoTransform from '@api/helpers/transformer';
import type { SocketPayload, SocketPayloadTransformed } from './types';

function parseEventData({ data }: MessageEvent): SocketPayloadTransformed {
  if (typeof data !== 'string') {
    return { type: 'malformed' };
  }

  try {
    const socketData = JSONParse<SocketPayload>(data);
    return DjangoTransform.from(socketData);
  } catch (error) {
    console.error('Failed to parse socket event data', error);
    return { type: 'malformed' };
  }
}

const SocketUtils = {
  parseEventData,
};

export default SocketUtils;
