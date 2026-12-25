import { useEffect, useRef } from 'react';
import { APIStatus, SocketUtils, AuthSession } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import { buildAuthenticatedWebSocketUrl } from '#app/WebSocket/auth';
import { emitConversationListChange } from '#app/Chat/events';
import { isChatOpen } from '#app/Chat/openChats';
import { emitNotificationChange } from './events';

// An open chat reads new messages at once, so do not update the badge for it.
function emitUnlessShown(type: string, relatedId: unknown) {
  const isMessage = type === 'newMessage';
  if (!isMessage || !isChatOpen(String(relatedId))) {
    emitNotificationChange({ source: 'socket' });
  }
  if (isMessage) {
    emitConversationListChange();
  }
}

function NotificationListener() {
  const { currentUser, currentUserStatus } = useDataBank();
  // eslint-disable-next-line no-restricted-syntax -- WebSocket connection must persist so cleanup can close it
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    let isActive = true;

    // The API refuses a socket ticket until the profile is complete.
    if (
      !currentUser?.isProfileComplete ||
      currentUserStatus !== APIStatus.success
    ) {
      socketRef.current?.close();
      socketRef.current = null;
      return undefined;
    }

    const connect = async () => {
      try {
        if (!isActive) {
          return;
        }

        const token = await AuthSession.getAuthToken();
        if (!token) {
          return;
        }

        const socketUrl =
          await buildAuthenticatedWebSocketUrl('/ws/notifications/');
        const socket = new WebSocket(socketUrl);
        socketRef.current = socket;

        socket.onmessage = (event) => {
          if (!isActive) return;

          try {
            const payload = SocketUtils.parseEventData(event);

            if (payload.type === 'notification') {
              console.log('New notification', payload.notification);
              const { type, relatedId } = payload.notification;
              emitUnlessShown(type, relatedId);
              return;
            }

            // Muted chats change the list without raising a notification.
            if (payload.type === 'conversation') {
              emitConversationListChange();
              return;
            }

            if (payload.type === 'connected') {
              emitNotificationChange({ source: 'socket' });
              return;
            }

            console.log('Notification socket event', payload);
          } catch (error) {
            console.error(
              'Failed to parse notification websocket payload',
              error,
            );
          }
        };

        socket.onerror = (error) => {
          if (!isActive) return;
          console.error('Notification websocket error', error);
        };

        socket.onclose = () => {
          if (!isActive) return;
        };
      } catch (error) {
        if (isActive) {
          // console.error would raise the red development overlay.
          console.log('Notification websocket failed to connect', error);
        }
      }
    };

    void connect();

    return () => {
      isActive = false;
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, [currentUser?.id, currentUser?.isProfileComplete, currentUserStatus]);

  return null;
}

export default NotificationListener;
