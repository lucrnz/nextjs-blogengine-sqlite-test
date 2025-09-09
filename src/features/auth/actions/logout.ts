'use server';

import { destroySession } from '@/features/session';

export async function logout() {
  await destroySession();
}
