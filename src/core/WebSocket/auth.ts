import { APIStatus, callAPI, AuthSession } from '@api';
import values from '@src/values';

const toWebSocketBaseUrl = (apiUrl: string) =>
  apiUrl
    .replace(/\/api\/?$/, '')
    .replace(/^https:/, 'wss:')
    .replace(/^http:/, 'ws:');

const buildWebSocketBaseUrl = (path: string) =>
  `${toWebSocketBaseUrl(values.apiUrl)}${path}`;

const createWebSocketTicket = async () => {
  const token = await AuthSession.getAuthToken();
  if (!token) {
    throw new Error('Authentication token is missing');
  }

  const result = await callAPI('user$createWebSocketTicket', {
    params: undefined,
    body: undefined,
  });

  if (result.status !== APIStatus.success || !result.value?.ticket) {
    throw new Error('Could not create a websocket ticket');
  }

  return result.value.ticket;
};

const buildAuthenticatedWebSocketUrl = async (path: string) => {
  const ticket = await createWebSocketTicket();
  const baseUrl = buildWebSocketBaseUrl(path);
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}ticket=${encodeURIComponent(ticket)}`;
};

export {
  buildAuthenticatedWebSocketUrl,
  buildWebSocketBaseUrl,
  toWebSocketBaseUrl,
};
