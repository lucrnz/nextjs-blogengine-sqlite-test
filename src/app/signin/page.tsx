'use client';

import { type FormEvent, useState } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { signin } from '@/features/auth/actions/signin';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SigninPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const formData = new FormData(ev.currentTarget as HTMLFormElement);

    setIsLoading(true);
    setError(null);

    try {
      await signin(formData);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Sign In</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Enter your password"
              toggleMask
              feedback={false}
            />
          </div>

          {error && <Message severity="error" text={error} className="w-full" />}

          <Button type="submit" label="Sign In" loading={isLoading} className="w-full" />

          <div className="text-center">
            <Link href="/signup" className="text-sm text-blue-600 hover:underline">
              {"Don't have an account? Sign up"}
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
