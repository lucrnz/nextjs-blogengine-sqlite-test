'use client';

import type { ReactNode } from 'react';
import { Button } from 'primereact/button';
import { useFormStatus } from 'react-dom';

export function BlogPostEditorSaveButton({ children }: { children: ReactNode }) {
  const { pending: isLoading } = useFormStatus();

  return (
    <Button type="submit" loading={isLoading}>
      {children}
    </Button>
  );
}
