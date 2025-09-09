'use server';

import { verify } from '@node-rs/argon2';
import { prisma } from '@/shared/lib/prisma';
import { createSession } from '@/shared/lib/session';
import { signinSchema } from '@/shared/lib/validations';

export async function signin(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Validate input using Zod schema
  const validationResult = signinSchema.safeParse({ email, password });
  if (!validationResult.success) {
    const errorMessage = validationResult.error.issues.map((issue) => issue.message).join(', ');
    throw new Error(errorMessage);
  }

  // Find user
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValidPassword = await verify(user.password, password);

  if (!isValidPassword) {
    throw new Error('Invalid email or password');
  }

  // Create session
  await createSession(user.id);
}
