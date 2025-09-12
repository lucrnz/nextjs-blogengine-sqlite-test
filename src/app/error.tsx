'use client';

import { isAuthError as detectIsAuthError } from '@/features/session/errors';
import { LinkButton } from '@/features/ui/link-button';
import { useRouter } from 'next/navigation';
import { Button } from 'primereact/button';
import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const isAuthError = detectIsAuthError(error);

  useEffect(() => {
    if (isAuthError) {
      const currentPath = `${window.location.pathname}${window.location.search}`;
      router.replace(`/signin?${new URLSearchParams({ redirect: currentPath })}`);
      return;
    }
  }, [error, router]);

  return (
    <main>
      {isAuthError ? (
        <p className="text-center font-semibold">Please wait, you are being redirected...</p>
      ) : (
        <>
          <h1 className="text-3xl font-semibold mb-4">Oops - something went wrong</h1>
          <p className="text-red-500 mb-2">{error.message ?? 'An unexpected error occurred.'}</p>

          <div className="w-full flex flex-row gap-2 items-center">
            <LinkButton href="/">Go home</LinkButton>

            <Button onClick={() => reset()} severity="secondary">
              Try again
            </Button>
          </div>
        </>
      )}
    </main>
  );
}
