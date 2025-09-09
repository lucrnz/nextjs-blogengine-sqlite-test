import { keyv } from './keyv';

export const CACHE_KEYS = {
  userByUrl: (url: string) => keyv.keyWithParams('user-by-url', { url }),
  postsByUserUrl: (url: string) => keyv.keyWithParams('posts-by-user-url', { url }),
  postBySlug: (slug: string, userUrl: string) =>
    keyv.keyWithParams('post-by-slug', { slug, userUrl }),
  postsByUserId: (userId: string) => keyv.keyWithParams('posts-by-userid', { userId }),
  allUsersUrl: `all-users-url`,
} as const;
