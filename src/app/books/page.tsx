import { BookItems } from '@/features/use-hook/books/components';
import { fetchBooks } from '@/features/use-hook/books/utils';
import { Suspense } from 'react';

export default async function booksPage() {
  const booksPromise = fetchBooks();

  return (
    <>
      <h1 className="font-semibold text-4xl underline mb-4">Books</h1>

      <Suspense fallback={<p>Loading...</p>}>
        <BookItems booksPromise={booksPromise} />
      </Suspense>
    </>
  );
}
