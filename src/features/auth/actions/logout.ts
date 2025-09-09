'use server';

import { destroySession } from '../../../shared/lib/session';
import { redirect } from 'next/navigation';

export async function logout() {
  await destroySession();
}
