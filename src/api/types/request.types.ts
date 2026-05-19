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

export type { LikesObject, ContentObject, StatusResponse, AddCommentResponse };
