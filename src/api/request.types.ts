import type { APITypes } from '@api';

type LikesObject = {
  likes: number;
  liked?: boolean;
};

type ContentObject = {
  content: string;
};

type StatusResponse = { status: string } | { detail: string };

type AddCommentResponse = {
  content: string;
};

type CheckInteractionsResponse = {
  hasInteractions: boolean;
  interactions: APITypes.Drugs.InteractionResult[];
};

type CheckInteractionsRequest = {
  drugIds: string[];
};

type SendMessageRequest = {
  content: string;
};

type StartConversationRequest = {
  userId: string;
};

export type {
  LikesObject,
  ContentObject,
  StatusResponse,
  AddCommentResponse,
  CheckInteractionsResponse,
  CheckInteractionsRequest,
  SendMessageRequest,
  StartConversationRequest,
};
