'use client';
// This is a client component we can now use browser events, etc

import { use } from 'react';
import { BookItem } from '../utils';

export function BookItems({ booksPromise }: { booksPromise: Promise<BookItem[]> }) {
  // Steams data back from the server - the "promise" code runs on the server - so it can use database, etc
  const books = use(booksPromise);

  return (
    <ul className="list-disc">
      {books.map((book) => (
        <li className="flex flex-col gap-2 mb-4" key={book.id}>
          <h2 className="font-semibold underline text-xl">{book.title}</h2>
          <p>Published: {book.publicationYear}</p>
          <p>{book.description}</p>
        </li>
      ))}
    </ul>
  );
}
