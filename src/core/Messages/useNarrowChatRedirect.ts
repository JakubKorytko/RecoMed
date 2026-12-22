import { usePathname } from 'expo-router';
import { useEffect } from 'react';
import { useAppRouter } from '@navigation';

/** The narrow list has no chat pane, so a chat left open moves to its own screen. */
function useNarrowChatRedirect(chatId: string | null) {
  const router = useAppRouter();
  const orphanedChatId = usePathname() === '/messages' ? chatId : null;

  useEffect(() => {
    if (!orphanedChatId) return;
    router.replace(`/messages/${orphanedChatId}`);
  }, [orphanedChatId, router]);
}

export default useNarrowChatRedirect;
