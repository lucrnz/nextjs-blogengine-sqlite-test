import { getPostBySlug } from '@/features/blog/actions/get-public-posts';
import { APP_NAME } from '@/features/consts/app';
import {
  BlogPostEditorContent,
  BlogPostEditorForm,
  BlogPostEditorSaveButton,
  BlogPostForEditor,
} from '@/features/dashboard/post-editor';
import { BlogPostEditorTitleInput } from '@/features/dashboard/post-editor/components/BlogPostEditorTitleInput';
import { requireAuth } from '@/features/session';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export async function generateMetadata({ params: paramsPromise }: PageProps): Promise<Metadata> {
  const params = await paramsPromise;
  const isEditMode = !!params.slug?.at(0);
  return {
    title: isEditMode ? `Edit post - ${APP_NAME}` : `Create new post - ${APP_NAME}`,
  };
}

export default async function BlogPostEditor({ params }: PageProps) {
  const { url: userUrl } = await requireAuth();
  const postSlug = (await params).slug?.at(0);

  const postPromise = postSlug
    ? new Promise<BlogPostForEditor>(async (resolve, reject) => {
        const result = await getPostBySlug(userUrl, postSlug);
        if (!result) return reject(new Error('Post not found'));
        const { content, title, id } = result!.posts.at(0)!;
        resolve({
          content,
          title,
          id,
        });
      })
    : undefined;

  return (
    <BlogPostEditorForm blogPostPromise={postPromise}>
      <h1 className="text-3xl font-semibold mb-2">
        {postSlug ? 'Edit post' : 'Create a new post'}
      </h1>

      <div>
        <label htmlFor="title" className="mb-1">
          Title
        </label>
        <BlogPostEditorTitleInput />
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
