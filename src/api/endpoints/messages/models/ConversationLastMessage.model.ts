/** Preview payload on GET /messages/ conversation list. */
interface ConversationLastMessage {
  id: number;
  senderId: number;
  content: string;
  createdAt: string;
  isOwn?: boolean;
}

export default ConversationLastMessage;
