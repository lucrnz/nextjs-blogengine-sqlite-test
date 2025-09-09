'use server';

import { CACHE_KEYS, keyv } from '@/features/cache';
import { prisma } from '@/features/db';
import { requireAuth } from '@/features/session';
import { createPostSchema, generateSlug } from '@/shared/lib/validations';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const user = await requireAuth();

  // Validate input using Zod schema
  const validation = createPostSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
  });
  if (!validation.success) {
    const errorMessage = validation.error.issues.map((issue) => issue.message).join(', ');
    throw new Error(errorMessage);
  }

  const { title, content } = validation.data;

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

  await keyv.delete([CACHE_KEYS.postsByUserId(user.id), CACHE_KEYS.postsByUserUrl(user.url)]);

  // ISR revalidations
  revalidatePath(`/${user.url}`);
  revalidatePath(`/${user.url}/${slug}`);

  redirect('/dashboard');
}
