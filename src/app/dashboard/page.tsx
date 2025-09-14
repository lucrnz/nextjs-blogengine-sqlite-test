import { Card } from 'primereact/card';
import { getCurrentUserPosts } from '@/features/blog/actions/get-posts';
import { BlogTable } from '@/features/dashboard/components/BlogTable';
import { SignoutButton } from '@/features/dashboard/components/SignoutButton';
import { LinkButton } from '@/features/ui/link-button';

export default async function DashboardPage() {
  const posts = await getCurrentUserPosts();
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <LinkButton href="/dashboard/editor" icon="pi pi-plus">
            Create Post
          </LinkButton>
          <SignoutButton />
        </div>
      </div>
      <Card>
        <BlogTable posts={posts} />
      </Card>
    </>
  );
}
