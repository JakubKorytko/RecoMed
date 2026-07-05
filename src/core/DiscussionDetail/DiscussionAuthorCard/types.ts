import type { APITypes } from '@api';

type DiscussionAuthorCardProps = {
  author: APITypes.User.UserCard;
  createdAt: string;
};

export type { DiscussionAuthorCardProps };
