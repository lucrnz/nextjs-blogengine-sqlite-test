'use server';

import { prisma } from '../../../shared/lib/prisma';
import { requireAuth } from '../../../shared/lib/session';
import { redirect } from 'next/navigation';
import { revalidateTag } from 'next/cache';

export async function deletePost(formData: FormData) {
  const user = await requireAuth();
  const postId = formData.get('postId') as string;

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

  revalidateTag(`user-posts-${user.url}`);
  redirect('/dashboard');
}
