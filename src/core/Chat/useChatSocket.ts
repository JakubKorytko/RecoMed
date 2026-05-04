import { useEffect, useRef, useState } from 'react';
import { buildAuthenticatedWebSocketUrl } from '#app/WebSocket/auth';
import { SocketUtils } from '@api';
import type { Dispatch, SetStateAction } from 'react';
import type { APITypes } from '@api';

type UseChatSocketParams = {
  caseId?: string;
  setMessages: Dispatch<SetStateAction<APITypes.Messages.Message[]>>;
  enabled?: boolean;
};

type UseChatSocketResult = {
  isConnected: boolean;
};

const upsertMessages = (
  current: APITypes.Messages.Message[],
  incoming: APITypes.Messages.Message[],
) => {
  const byId = new Map<number, APITypes.Messages.Message>();

  for (const message of current) {
    byId.set(message.id, message);
  }

  for (const message of incoming) {
    const existing = byId.get(message.id);
    byId.set(message.id, {
      ...existing,
      ...message,
      isOwn: Boolean(existing?.isOwn || message.isOwn),
    });
  }

  return Array.from(byId.values()).sort(
    (left, right) =>
      new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

function useChatSocket({
  caseId,
  setMessages,
  enabled = true,
}: UseChatSocketParams): UseChatSocketResult {
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let isActive = true;
    const socketCaseId = caseId?.trim();

    if (!enabled || !socketCaseId) {
      setIsConnected(false);
      return undefined;
    }

    const connect = async () => {
      try {
        if (!isActive) {
          return;
        }

        const socketUrl = await buildAuthenticatedWebSocketUrl(
          `/ws/cases/${socketCaseId}/chat/`,
        );
        const socket = new WebSocket(socketUrl);
        socketRef.current = socket;

        socket.onopen = () => {
          if (!isActive) return;
          setIsConnected(true);
        };

        socket.onmessage = (event) => {
          if (!isActive) return;

          try {
            const payload = SocketUtils.parseEventData(event);

            switch (payload.type) {
              case 'connected':
                if (
                  Array.isArray(payload.recentMessages) &&
                  payload.recentMessages.length > 0
                ) {
                  setMessages((current) =>
                    upsertMessages(current, payload.recentMessages),
                  );
                }
                break;
              case 'message':
                if (payload.message) {
                  setMessages((current) =>
                    upsertMessages(current, [payload.message]),
                  );
                }
                break;
              case 'typing':
              case 'ack':
                break;
              default:
                console.log('Chat socket event', payload);
            }
          } catch (error) {
            console.error('Failed to parse chat websocket payload', error);
          }
        };

        socket.onerror = (error) => {
          if (!isActive) return;
          console.error('Chat websocket error', error);
        };

        socket.onclose = () => {
          if (!isActive) return;
          setIsConnected(false);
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
      setIsConnected(false);
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, [caseId, enabled, setMessages]);

  return { isConnected };
}

export default useChatSocket;
