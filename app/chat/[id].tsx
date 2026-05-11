import { useLocalSearchParams, useRouter } from 'expo-router';
import ChatThread from '#app/Chat/ChatThread';

type URLParams = {
  id: string;
};

function ChatScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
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
