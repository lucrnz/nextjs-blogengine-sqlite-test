import { CACHE_KEYS, fnCache } from '@/features/cache';
import { prisma } from '@/features/db';
import { BlogPost, User, UserWithPosts } from '@/shared/types';

export const getUserByUrl = fnCache(
  async (url: string): Promise<User | null> => {
    const user = await prisma.user.findUnique({
      where: { url },
    });

    return user;
  },
  (url: string) => CACHE_KEYS.userByUrl(url),
);

export const getUserPostsByUrl = fnCache(
  async (url: string): Promise<UserWithPosts | null> => {
    const user = await getUserByUrl(url);

    if (!user) {
      return null;
    }

    const posts = await prisma.blogPost.findMany({
      where: { authorId: user.id },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
    });

    const formattedPosts: BlogPost[] = posts.map((post) => ({
      id: post.id,
      title: post.title,
      slug: post.slug,
      content: post.content,
      authorId: post.authorId,
      createdAt: post.createdAt,
      modifiedAt: post.modifiedAt,
      author: {
        id: post.author.id,
        email: post.author.email,
        url: post.author.url,
        createdAt: post.author.createdAt,
        modifiedAt: post.author.modifiedAt,
      },
    }));

    const result: UserWithPosts = {
      user,
      posts: formattedPosts,
    };

    return result;
  },
  (url: string) => CACHE_KEYS.postsByUserUrl(url),
);

export const getPostBySlug = fnCache(
  async (userUrl: string, slug: string): Promise<UserWithPosts | null> => {
    const user = await getUserByUrl(userUrl);

    if (!user) {
      return null;
    }

    const post = await prisma.blogPost.findUnique({
      where: {
        authorId_slug: {
          authorId: user.id,
          slug,
        },
      },
      include: { author: true },
    });

    if (!post) {
      return null;
    }

    const formattedPost: BlogPost = {
      id: post.id,
      title: post.title,
      slug: post.slug,
      content: post.content,
      authorId: post.authorId,
      createdAt: post.createdAt,
      modifiedAt: post.modifiedAt,
      author: {
        id: post.author.id,
        email: post.author.email,
        url: post.author.url,
        createdAt: post.author.createdAt,
        modifiedAt: post.author.modifiedAt,
      },
    };

    const result: UserWithPosts = { user, posts: [formattedPost] };

    return result;
  },
  (userUrl: string, slug: string) => CACHE_KEYS.postBySlug(slug, userUrl),
);

export const getAllUsersUrl = fnCache(async (): Promise<string[]> => {
  const users = await prisma.user.findMany({
    select: {
      url: true,
    },
  });

  const result = users.flatMap(({ url }) => [url]);

  return result;
}, CACHE_KEYS.allUsersUrl);
