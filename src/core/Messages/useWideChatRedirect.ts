import { useEffect } from 'react';
import { useAppRouter } from '@navigation';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import getConversationRoute from './getConversationRoute';

/** Wide layouts show a chat beside the list, so the standalone screen moves there. */
function useWideChatRedirect(chatId: string) {
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();

  useEffect(() => {
    if (!isWide) return;
    router.replace(getConversationRoute(chatId, true));
  }, [chatId, isWide, router]);
}

export default useWideChatRedirect;
