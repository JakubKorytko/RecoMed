import type { Refs } from '@src/refs';

type UserRole = Refs['user']['role'];

type Specialization = Refs['user']['specialization'];

type UserCredential = Refs['userCredential'];
type UserBanAction = 'banned' | 'unbanned';

export type { UserRole, Specialization, UserCredential, UserBanAction };
