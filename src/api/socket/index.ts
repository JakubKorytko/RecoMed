import DjangoTransform from '@api/transformer';
import type { SocketPayload, SocketPayloadTransformed } from './types';

function parseEventData({ data }: MessageEvent): SocketPayloadTransformed {
  if (typeof data !== 'string') {
    return { type: 'malformed' };
  }

  try {
    const socketData = JSON.parse(data) as SocketPayload;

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
