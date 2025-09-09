import { Card } from 'primereact/card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to BlogEngine</h1>
          <p className="text-xl text-gray-600 mb-6">
            Create your personal blog in minutes. Share your thoughts with the world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="p-4">
            <div className="text-3xl mb-2">📝</div>
            <h3 className="font-semibold mb-2">Easy Writing</h3>
            <p className="text-sm text-gray-600">
              Rich text editor with markdown support for beautiful content
            </p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="font-semibold mb-2">Fast Publishing</h3>
            <p className="text-sm text-gray-600">Instant publishing with optimized performance</p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-2">🌐</div>
            <h3 className="font-semibold mb-2">Custom URLs</h3>
            <p className="text-sm text-gray-600">
              Your unique blog URL that you can share anywhere
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center flex-col sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/signin"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
}
