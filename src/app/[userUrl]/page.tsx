import { notFound } from 'next/navigation';
import { Card } from 'primereact/card';
import { getAllUsersUrl, getUserPostsByUrl } from '@/features/blog/actions/get-public-posts';
import Link from 'next/link';
import { logger } from '@/features/logger';

type Params = {
  userUrl: string;
};

type PageProps = {
  params: Promise<Params>;
};

export default async function UserBlogPage({ params }: PageProps) {
  const { userUrl } = await params;

  try {
    const result = await getUserPostsByUrl(userUrl);

    if (!result) {
      notFound();
    }

    const { posts, user } = result;

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto py-8 px-4">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{`${user.url}'s Blog`}</h1>
            <p className="text-gray-600">Welcome to my personal blog</p>
          </div>

          <div className="space-y-6">
            {posts.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-gray-500">No posts yet.</p>
              </Card>
            ) : (
              posts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <div className="mb-4">
                    <Link
                      href={`/${user.url}/${post.slug}`}
                      className="text-xl font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {post.title}
                    </Link>
                  </div>

                  <div className="text-sm text-gray-500 mb-4">
                    Published on {new Date(post.createdAt).toLocaleDateString()}
                    {post.modifiedAt > post.createdAt && (
                      <span className="ml-2">
                        (Updated {new Date(post.modifiedAt).toLocaleDateString()})
                      </span>
                    )}
                  </div>

                  <div className="text-gray-700 line-clamp-3">
                    {post.content.length > 200
                      ? `${post.content.substring(0, 200)}...`
                      : post.content}
                  </div>

                  <div className="mt-4">
                    <Link
                      href={`/${user.url}/${post.slug}`}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Read more →
                    </Link>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    logger.error(error);
    notFound();
  }
}

export async function generateMetadata({ params }: PageProps) {
  const { userUrl } = await params;

  const notFoundResult = {
    title: 'Blog Not Found',
  };

  try {
    const results = await getUserPostsByUrl(userUrl);

    if (!results) {
      return notFoundResult;
    }

    const { user } = results;
    return {
      title: `${user.url}'s Blog`,
      description: `Read posts from ${user.url}'s personal blog`,
    };
  } catch {
    return notFoundResult;
  }
}

export async function generateStaticParams(): Promise<Params[]> {
  const urls = await getAllUsersUrl();

  return urls.map(
    (userUrl) =>
      ({
        userUrl,
      }) as Params,
  );
}
