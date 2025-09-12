import { APP_NAME } from '@/features/consts/app';
import {
  BlogPostEditorContent,
  BlogPostEditorForm,
  BlogPostEditorSaveButton,
} from '@/features/dashboard/post-editor';
import { Metadata } from 'next';
import { InputText } from 'primereact/inputtext';

export const metadata: Metadata = {
  title: `Create new post - ${APP_NAME}`,
};

export default async function BlogPostEditor() {
  return (
    <BlogPostEditorForm>
      <h1 className="text-3xl font-semibold mb-2">Create a new post</h1>

      <div>
        <label htmlFor="title" className="mb-1">
          Title
        </label>
        <InputText
          id="title"
          name="title"
          required
          className="w-full"
          placeholder="Enter post title"
        />
      </div>

      <div>
        <label className="mb-1">Content</label>
        <div className="border rounded-md">
          <BlogPostEditorContent />
        </div>
      </div>

      <BlogPostEditorSaveButton>Save</BlogPostEditorSaveButton>
    </BlogPostEditorForm>
  );
}
