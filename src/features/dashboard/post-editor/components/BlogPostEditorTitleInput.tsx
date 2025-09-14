'use client';

import { InputText } from 'primereact/inputtext';
import { useBlogPostEditorState } from '../store';

export function BlogPostEditorTitleInput() {
  const title = useBlogPostEditorState((s) => s.editingPost.title);
  const setTitle = useBlogPostEditorState((s) => s.setTitle);

  return (
    <InputText
      id="title"
      name="title"
      required
      className="w-full"
      placeholder="Enter post title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />
  );
}
