import type { User } from "@src/types/user";

type MessageStatus = "sent" | "delivered" | "read";

interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  updatedAt: string;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  status: MessageStatus;
  createdAt: string;
  attachments?: MessageAttachment[];
}

interface MessageAttachment {
  id: string;
  type: "image" | "document" | "case_reference";
  url: string;
  name: string;
}

export type { Conversation, Message, MessageAttachment, MessageStatus };
