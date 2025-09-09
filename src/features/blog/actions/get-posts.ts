import { prisma } from '@/shared/lib/prisma';
import { requireAuth } from '@/shared/lib/session';
import { BlogPost } from '@/shared/types';
import { unstable_cache } from 'next/cache';

export const getUserPosts = unstable_cache(
  async (userId: string): Promise<BlogPost[]> => {
    const posts = await prisma.blogPost.findMany({
      where: { authorId: userId },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
    });

    return posts.map((post) => ({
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
  },
  ['user-posts'],
  { revalidate: 60 },
);

export async function getCurrentUserPosts(): Promise<BlogPost[]> {
  const user = await requireAuth();
  return getUserPosts(user.id);
}
