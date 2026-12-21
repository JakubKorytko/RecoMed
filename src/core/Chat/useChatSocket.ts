import { useEffect, useRef, useState } from 'react';
import { buildAuthenticatedWebSocketUrl } from '#app/WebSocket/auth';
import { emitConversationListChange } from '#app/Chat/events';
import { normalizeMessage } from '#app/Chat/helpers';
import { SocketUtils } from '@api';
import type { UseChatSocketParams, UseChatSocketResult } from './types';
import type { APITypes } from '@api';

const upsertMessages = (
  current: APITypes.Messages.Message[],
  incoming: APITypes.Messages.Message[],
  currentUserId?: number | null,
) => {
  const byId = new Map<number, APITypes.Messages.Message>();

  for (const message of current) {
    byId.set(message.id, normalizeMessage(message, currentUserId));
  }

  for (const message of incoming) {
    const existing = byId.get(message.id);
    byId.set(
      message.id,
      normalizeMessage({ ...existing, ...message }, currentUserId),
    );
  }

  return Array.from(byId.values()).sort(
    (left, right) =>
      new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

const parseChatEvent = (event: MessageEvent) => {
  try {
    return SocketUtils.parseEventData(event);
  } catch (error) {
    console.error('Failed to parse chat websocket payload', error);
    return null;
  }
};

type ChatSocketPayload =
  | {
      type: 'connected';
      recentMessages: APITypes.Messages.Message[];
    }
  | {
      type: 'message';
      message: APITypes.Messages.Message;
    }
  | {
      type: 'typing' | 'ack';
    };

function isChatSocketPayload(payload: unknown): payload is ChatSocketPayload {
  return typeof payload === 'object' && payload !== null && 'type' in payload;
}

function normalizeChatSocketPayload(
  payload: unknown,
): ChatSocketPayload | null {
  if (!isChatSocketPayload(payload)) {
    return null;
  }

  const event = payload as Record<string, unknown>;
  if (event.type === 'connected') {
    let recentMessages: APITypes.Messages.Message[] = [];
    if (Array.isArray(event.recentMessages)) {
      recentMessages = event.recentMessages as APITypes.Messages.Message[];
    } else if (Array.isArray(event.recent_messages)) {
      recentMessages = event.recent_messages as APITypes.Messages.Message[];
    }
    return {
      type: 'connected',
      recentMessages,
    };
  }

  if (event.type === 'message' && event.message) {
    return {
      type: 'message',
      message: event.message as APITypes.Messages.Message,
    };
  }

  if (event.type === 'typing' || event.type === 'ack') {
    return {
      type: event.type,
    };
  }

  return null;
}

function useChatSocket({
  conversationId,
  currentUserId,
  setMessages,
  enabled = true,
}: UseChatSocketParams): UseChatSocketResult {
  // eslint-disable-next-line no-restricted-syntax -- Socket instance must survive rerenders for cleanup
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let isActive = true;
    let attempt = 0;
    // eslint-disable-next-line no-restricted-syntax -- timer handle type differs between RN and node typings
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    const socketConversationId = conversationId?.trim();

    if (!enabled || !socketConversationId) {
      return undefined;
    }

    const connect = async (): Promise<void> => {
      try {
        if (!isActive) {
          return;
        }

        const socketUrl = await buildAuthenticatedWebSocketUrl(
          `/ws/${socketConversationId}/messages/`,
        );
        const socket = new WebSocket(socketUrl);
        socketRef.current = socket;

        socket.onopen = () => {
          if (!isActive) return;
          attempt = 0;
          setIsConnected(true);
        };

        socket.onmessage = (event) => {
          if (!isActive) return;

          const payload = normalizeChatSocketPayload(parseChatEvent(event));
          if (!payload) {
            return;
          }

          switch (payload.type) {
            case 'connected':
              if (
                Array.isArray(payload.recentMessages) &&
                payload.recentMessages.length > 0
              ) {
                setMessages((current) =>
                  upsertMessages(
                    current,
                    payload.recentMessages,
                    currentUserId,
                  ),
                );
              }
              break;
            case 'message':
              setMessages((current) =>
                upsertMessages(current, [payload.message], currentUserId),
              );
              emitConversationListChange({
                conversationId: socketConversationId,
                lastMessage: normalizeMessage(payload.message, currentUserId),
              });
              break;
            case 'typing':
            case 'ack':
              break;
            default:
              console.log('Chat socket event', payload);
          }
        };

        socket.onerror = (error) => {
          if (!isActive) return;
          console.error('Chat websocket error', error);
        };

        socket.onclose = () => {
          if (!isActive) return;
          setIsConnected(false);
          // Reopening replays recent messages, so nothing sent while offline is lost.
          const delay = Math.min(1000 * 2 ** attempt, 15000);
          attempt += 1;
          retryTimer = setTimeout(() => {
            void connect();
          }, delay);
        };
      } catch (error) {
        if (isActive) {
          console.error('Chat websocket failed to connect', error);
        }
      }
    };

    void connect();

    return () => {
      isActive = false;
      clearTimeout(retryTimer);
      setIsConnected(false);
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, [conversationId, currentUserId, enabled, setMessages]);

  return { isConnected };
}

export default useChatSocket;
