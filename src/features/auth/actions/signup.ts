'use server';

import { hash } from '@node-rs/argon2';
import { prisma } from '@/features/db';
import { createSession } from '@/features/session/session';
import { signupSchema } from '@/shared/lib/validations';
import { redirect } from 'next/navigation';
import { CACHE_KEYS, keyv } from '@/features/cache';
import { revalidatePath } from 'next/cache';

export async function signup(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const url = formData.get('url') as string;

  // Validate input using Zod schema
  const validationResult = signupSchema.safeParse({ email, password, url });
  if (!validationResult.success) {
    const errorMessage = validationResult.error.issues.map((issue) => issue.message).join(', ');
    throw new Error(errorMessage);
  }

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  // Check if URL already exists
  const existingUrl = await prisma.user.findUnique({
    where: { url },
  });

  if (existingUrl) {
    throw new Error('URL already taken');
  }

  // Hash password
  const hashedPassword = await hash(password);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      url,
    },
  });

  // Create session
  await createSession(user.id);

  // Nuke related cache
  await keyv.delete(CACHE_KEYS.allUsersUrl);

  // Next.js ISR
  revalidatePath('/[userUrl]');

  redirect('/dashboard');
}
