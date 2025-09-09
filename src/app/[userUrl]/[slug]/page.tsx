import { notFound } from 'next/navigation';
import { Card } from 'primereact/card';
import {
  getAllUsersUrl,
  getPostBySlug,
  getUserPostsByUrl,
} from '@/features/blog/actions/get-public-posts';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';

type Params = { userUrl: string; slug: string };

interface PageProps {
  params: Promise<Params>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { userUrl, slug } = await params;

  const result = await getPostBySlug(userUrl, slug);

  if (!result) {
    notFound();
  }

  const { user, posts } = result;

  const post = posts.at(0);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="mb-6">
          <Link
            href={`/${user.url}`}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {`← Back to ${user.url}'s blog`}
          </Link>
        </div>

        <Card className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="text-sm text-gray-500 mb-6">
            By {user.url} • Published on {new Date(post.createdAt).toLocaleDateString()}
            {post.modifiedAt > post.createdAt && (
              <span className="ml-2">
                • Updated {new Date(post.modifiedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </Card>

        <Card>
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-gray-900 mb-4 mt-8 first:mt-0">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-xl font-semibold text-gray-900 mb-3 mt-6">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-lg font-medium text-gray-900 mb-2 mt-4">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 mb-4 leading-relaxed">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside text-gray-700 mb-4 ml-4">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside text-gray-700 mb-4 ml-4">{children}</ol>
                ),
                li: ({ children }) => <li className="mb-1">{children}</li>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4">
                    {children}
                  </blockquote>
                ),
                code: ({ children }) => (
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="bg-gray-100 p-4 rounded overflow-x-auto my-4">{children}</pre>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    className="text-blue-600 hover:text-blue-800 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </Card>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { userUrl, slug } = await params;

  const notFoundResult = {
    title: 'Post Not Found',
    description: '',
  };

  try {
    const result = await getPostBySlug(userUrl, slug);
    if (!result) {
      return notFoundResult;
    }

    const { posts } = result;
    const post = posts.at(0);

    if (!post) {
      return notFoundResult;
    }

    return {
      title: post.title,
      description: post.content.substring(0, 160),
    };
  } catch {
    return notFoundResult;
  }
}

export async function generateStaticParams(): Promise<Params[]> {
  const userUrls = await getAllUsersUrl();
  const allParams: Params[] = [];

  for (const userUrl of userUrls) {
    const results = await getUserPostsByUrl(userUrl);
    if (!results) {
      continue;
    }
    const { posts } = results;

    for (const post of posts) {
      allParams.push({
        userUrl,
        slug: post.slug,
      });
    }
  }

  return allParams;
}
