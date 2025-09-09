'use server';

import { CACHE_KEYS, keyv } from '@/features/cache';
import { prisma } from '@/features/db';
import { requireAuth } from '@/features/session';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function deletePost(formData: FormData) {
  const user = await requireAuth();
  const postId = formData.get('postId') as string | null;

  if (!postId) {
    throw new Error('Post ID is required');
  }

  // Verify the post belongs to the current user
  const post = await prisma.blogPost.findUnique({
    where: { id: postId },
  });

  if (!post || post.authorId !== user.id) {
    throw new Error('Post not found or access denied');
  }

  await prisma.blogPost.delete({
    where: { id: postId },
  });

  // Invalidate related cache entries
  await keyv.delete([
    CACHE_KEYS.postsByUserUrl(user.url),
    CACHE_KEYS.postBySlug(post.slug, user.url),
    CACHE_KEYS.postsByUserId(user.id),
  ]);

  // ISR revalidation
  revalidatePath(`/${user.url}`);
  revalidatePath(`/${user.url}/${post.slug}`);

  redirect('/dashboard');
}
