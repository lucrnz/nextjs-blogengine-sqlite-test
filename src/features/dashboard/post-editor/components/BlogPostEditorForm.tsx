'use client';

import { createPost } from '@/features/blog/actions/create-post';
import { use, useEffect, useState, type ReactNode } from 'react';
import { useBlogPostEditorState } from '../store';
import { BlogPostForEditor } from '../types';

type Props = {
  children: ReactNode;
  blogPostPromise?: Promise<BlogPostForEditor>;
};

export function BlogPostEditorForm({ children, blogPostPromise }: Props) {
  const setStoreInitialValues = useBlogPostEditorState((s) => s.setAllValues);
  const initialValues = blogPostPromise ? use(blogPostPromise) : undefined;

  useEffect(() => {
    if (initialValues) setStoreInitialValues(initialValues);
  }, [setStoreInitialValues]);

  return (
    <form action={createPost} className="space-y-4">
      {children}
    </form>
  );
}
