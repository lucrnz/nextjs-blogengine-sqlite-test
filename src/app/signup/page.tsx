'use client';

import { useState } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { signup } from '@/features/auth/actions/signup';
import Link from 'next/link';

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);

    try {
      await signup(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <InputText
              id="email"
              name="email"
              type="email"
              required
              className="w-full"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Password
            </label>
            <Password
              id="password"
              name="password"
              required
              className="w-full"
              inputClassName="w-full"
              placeholder="Choose a strong password"
              toggleMask
            />
          </div>

          <div>
            <label htmlFor="url" className="block text-sm font-medium mb-1">
              Your Blog URL
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-r-0 border-gray-300 rounded-l-md">
                localhost:3000/
              </span>
              <InputText
                id="url"
                name="url"
                required
                className="rounded-l-none"
                placeholder="your-blog-url"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Only letters, numbers, hyphens, and underscores allowed
            </p>
          </div>

          {error && <Message severity="error" text={error} className="w-full" />}

          <Button type="submit" label="Create Account" loading={isLoading} className="w-full" />

          <div className="text-center">
            <Link href="/signin" className="text-sm text-blue-600 hover:underline">
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
