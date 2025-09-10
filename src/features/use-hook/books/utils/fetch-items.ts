import { mockBooks } from '../data';
import { BookItem, bookItemSchema } from './schema';

/*export async function fetchBooks() {
  const host = (await headers()).get('host');
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
  const baseUrl = `${protocol}://${host}`;
  const url = new URL('/api/books', baseUrl).toString();

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  const data = (await response.json()) as unknown;
  const books = bookItemSchema.array().parse(data);
  return books;
} */

export async function fetchBooks(): Promise<BookItem[]> {
  // Wait
  await new Promise((r) => setTimeout(() => r(void 0), 500));
  // Return items
  return bookItemSchema.array().parse(mockBooks);
}
