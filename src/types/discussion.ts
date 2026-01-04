import type { User } from "@src/types/user";

type DiscussionCategory =
  | "drug_interaction"
  | "diagnosis"
  | "treatment"
  | "side_effects"
  | "general";

interface Discussion {
  id: string;
  title: string;
  content: string;
  category: DiscussionCategory;
  author: User;
  participants: User[];
  replies: DiscussionReply[];
  tags: string[];
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
}

interface DiscussionReply {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  isEdited: boolean;
}

export type { DiscussionCategory, DiscussionReply, Discussion };
