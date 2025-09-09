import { CACHE_KEYS, keyv } from '@/features/cache';
import { prisma } from '@/features/db';
import { requireAuth } from '@/features/session';
import { BlogPost } from '@/shared/types';

export async function getUserPosts(userId: string): Promise<BlogPost[]> {
  const cacheEntry = keyv.entry<BlogPost[]>(CACHE_KEYS.postsByUserId(userId));

  if (await cacheEntry.exists()) {
    return (await cacheEntry.get()) as BlogPost[];
  }

  const posts = await prisma.blogPost.findMany({
    where: { authorId: userId },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
  });

  const result: BlogPost[] = posts.map((post) => ({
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

  await cacheEntry.set(result);
  return result;
}

export async function getCurrentUserPosts(): Promise<BlogPost[]> {
  const user = await requireAuth();
  return getUserPosts(user.id);
}
