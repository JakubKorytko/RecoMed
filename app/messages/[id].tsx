import { useLocalSearchParams } from 'expo-router';
import { useAppRouter } from '@navigation';
import ChatThread from '#app/Chat/ChatThread';
import useWideChatRedirect from '#app/Messages/useWideChatRedirect';
import type { URLParamsWithID } from '@src/types/misc';

function ChatScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  useWideChatRedirect(id);
  const handleBack = () => {
    const canGoBack = router.canGoBack();
    if (!canGoBack) {
      router.replace('/(tabs)/messages');
      return;
    }
    router.back();
  };

  return <ChatThread conversationId={id} onBack={handleBack} />;
}

export default ChatScreen;
