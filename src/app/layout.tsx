import { APP_NAME } from '@/features/consts/app';
import { PrimeReactProvider } from 'primereact/api';
import type { Metadata } from 'next';
import 'primeicons/primeicons.css';
import './globals.css';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Share your thoughts with the word, create your free blog now!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="pt-4 m-auto">
        <PrimeReactProvider>{children}</PrimeReactProvider>
      </body>
    </html>
  );
}
