import { CACHE_KEYS, keyv } from '@/features/cache';
import { prisma } from '@/features/db';
import { BlogPost, User, UserWithPosts } from '@/shared/types';
import { notFound } from 'next/navigation';

export async function getUserByUrl(url: string): Promise<User | null> {
  const cacheEntry = keyv.entry<User | null>(CACHE_KEYS.userByUrl(url));

  if (await cacheEntry.exists()) {
    return (await cacheEntry.get()) as User | null;
  }

  const user = await prisma.user.findUnique({
    where: { url },
  });

  await cacheEntry.set(user);

  return user;
}

export async function getUserPostsByUrl(url: string): Promise<UserWithPosts> {
  const cacheEntry = keyv.entry<UserWithPosts | null>(CACHE_KEYS.postsByUserUrl(url));

  if (await cacheEntry.exists()) {
    // Get the value
    const cacheValue = await cacheEntry.get();

    if (!cacheValue) {
      return notFound();
    }

    return cacheValue;
  }

  const user = await getUserByUrl(url);

  if (!user) {
    // Write this cache entry has no user
    await cacheEntry.set(null);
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

  const result: UserWithPosts = {
    user,
    posts: formattedPosts,
  };

  // Store in cache
  await cacheEntry.set(result);

  return result;
}

export async function getPostBySlug(userUrl: string, slug: string): Promise<UserWithPosts | null> {
  const cacheEntry = keyv.entry<UserWithPosts | null>(CACHE_KEYS.postBySlug(slug, userUrl));

  if (await cacheEntry.exists()) {
    return (await cacheEntry.get()) as UserWithPosts | null;
  }

  const user = await getUserByUrl(userUrl);

  if (!user) {
    await cacheEntry.set(null);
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
    await cacheEntry.set(null);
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

  await cacheEntry.set(result);
  return result;
}
