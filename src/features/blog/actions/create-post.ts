'use server';

import { prisma } from '@/shared/lib/prisma';
import { requireAuth } from '@/shared/lib/session';
import { createPostSchema, generateSlug } from '@/shared/lib/validations';
import { redirect } from 'next/navigation';
import { revalidateTag } from 'next/cache';

export async function createPost(formData: FormData) {
  const user = await requireAuth();

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  // Validate input using Zod schema
  const validationResult = createPostSchema.safeParse({ title, content });
  if (!validationResult.success) {
    const errorMessage = validationResult.error.issues.map((issue) => issue.message).join(', ');
    throw new Error(errorMessage);
  }

  // Generate slug from title
  const slug = generateSlug(title);

  // Check if slug already exists for this user
  const existingPost = await prisma.blogPost.findUnique({
    where: {
      authorId_slug: {
        authorId: user.id,
        slug,
      },
    },
  });

  if (existingPost) {
    throw new Error('A post with this title already exists');
  }

  await prisma.blogPost.create({
    data: {
      title,
      slug,
      content,
      authorId: user.id,
    },
  });

  revalidateTag(`user-posts-${user.url}`);
  redirect('/dashboard');
}
