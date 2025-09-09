import { prisma } from '../../../shared/lib/prisma';
import { BlogPost, User } from '../../../shared/types';
import { unstable_cache } from 'next/cache';
import { notFound } from 'next/navigation';

export const getUserByUrl = unstable_cache(
  async (url: string): Promise<User | null> => {
    const user = await prisma.user.findUnique({
      where: { url },
    });

    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      url: user.url,
      createdAt: user.createdAt,
      modifiedAt: user.modifiedAt,
    };
  },
  ['user-by-url'],
  { revalidate: 300 }, // 5 minutes
);

export const getUserPostsByUrl = async (
  url: string,
): Promise<{ user: User; posts: BlogPost[] }> => {
  return unstable_cache(
    async () => {
      const user = await getUserByUrl(url);

      if (!user) {
        notFound();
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

      return { user, posts: formattedPosts };
    },
    [`user-posts-${url}`],
    { revalidate: 60, tags: [`user-posts-${url}`] },
  )();
};

export const getPostBySlug = unstable_cache(
  async (userUrl: string, slug: string): Promise<{ user: User; post: BlogPost } | null> => {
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

    return { user, post: formattedPost };
  },
  ['post-by-slug'],
  { revalidate: 60 },
);
