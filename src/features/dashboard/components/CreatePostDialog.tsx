'use client';

import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { createPost } from '@/features/blog/actions/create-post';
import {
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  markdownShortcutPlugin,
  toolbarPlugin,
  UndoRedo,
  BoldItalicUnderlineToggles,
  ListsToggle,
  CreateLink,
  InsertImage,
  Separator,
} from '@mdxeditor/editor';

import { ForwardRefEditor as MDXEditor } from '@/features/blog/components/mdx-editor';

export function CreatePostDialog() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      await createPost(formData);
      setVisible(false);
      setTitle('');
      setContent('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button label="New Post" icon="pi pi-plus" onClick={() => setVisible(true)} />

      <Dialog
        header="Create New Post"
        visible={visible}
        onHide={() => setVisible(false)}
        style={{ width: '80vw', maxWidth: '800px' }}
        footer={
          <div className="flex justify-end gap-2">
            <Button label="Cancel" icon="pi pi-times" outlined onClick={() => setVisible(false)} />
            <Button
              label="Create Post"
              icon="pi pi-check"
              loading={loading}
              onClick={handleSubmit}
            />
          </div>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-1">
              Title
            </label>
            <InputText
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full"
              placeholder="Enter post title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Content</label>
            <div className="border rounded-md">
              <MDXEditor
                markdown={content}
                onChange={setContent}
                plugins={[
                  toolbarPlugin({
                    toolbarPosition: 'top',
                    toolbarContents: () => (
                      <>
                        <UndoRedo />
                        <Separator />
                        <BoldItalicUnderlineToggles />
                        <Separator />
                        <ListsToggle />
                        <Separator />
                        <CreateLink />
                        <InsertImage />
                      </>
                    ),
                  }),
                  headingsPlugin(),
                  listsPlugin(),
                  quotePlugin(),
                  markdownShortcutPlugin(),
                ]}
                className="min-h-[300px]"
              />
            </div>
          </div>

          {error && <div className="text-red-600 text-sm">{error}</div>}
        </form>
      </Dialog>
    </>
  );
}
