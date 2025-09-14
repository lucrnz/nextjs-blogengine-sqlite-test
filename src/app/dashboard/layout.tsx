import type { ReactNode } from 'react';
import { APP_NAME } from '@/features/consts/app';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Dashboard - ${APP_NAME}`,
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">{children}</div>
    </div>
  );
}
