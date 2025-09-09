'use client';

import { logout } from '@/features/auth/actions/logout';
import { useRouter } from 'next/navigation';
import { Button } from 'primereact/button';
import { type FormEvent, useState } from 'react';

export default function SignoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const submitHandler = async (ev: FormEvent) => {
    ev.preventDefault();
    setIsLoading(true);
    try {
      await logout();
    } finally {
      setIsLoading(false);
      router.push('/');
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <Button label="Logout" severity="secondary" outlined type="submit" loading={isLoading} />
    </form>
  );
}
