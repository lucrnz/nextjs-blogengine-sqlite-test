'use client';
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
  Separator,
} from '@mdxeditor/editor';
import { ForwardRefEditor as MDXEditor } from '@/features/blog/components/mdx-editor';
import { useBlogPostEditorState } from '../store';

export function BlogPostEditorContent() {
  const editingPost = useBlogPostEditorState((s) => s.editingPost);
  const setContent = useBlogPostEditorState((s) => s.setContent);

  return (
    <>
      <MDXEditor
        markdown={editingPost.content}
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
      <input type="hidden" name="content" value={editingPost.content} />
    </>
  );
}
