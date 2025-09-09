import { keyv } from './keyv';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Callback = (...args: any[]) => Promise<any>;
type KeyGeneratorFn<CT extends Callback> = (...args: Parameters<CT>) => string;

/**
 * Wraps a callback function with caching functionality using Keyv.
 *
 * This higher-order function returns a new function that automatically caches the results
 * of the original callback based on the provided key. If a cached value exists for the
 * generated key, it returns the cached result instead of executing the callback.
 * Otherwise, it executes the callback, caches the result, and returns it.
 *
 * @template CT - The type of the callback function, extending the Callback type
 * @param callback - The original asynchronous function to be cached
 * @param key - Either a static string key for all calls, or a function that generates
 *              a cache key based on the callback's arguments
 * @returns A new function with the same signature as the callback, but with caching behavior
 */
export function fnCache<CT extends Callback>(callback: CT, key: string | KeyGeneratorFn<CT>) {
  const functionWithCache = async (...args: Parameters<CT>): Promise<Awaited<ReturnType<CT>>> => {
    const cacheKey = typeof key === 'string' ? key : key(...args);
    const cacheEntry = keyv.entry<Awaited<ReturnType<CT>>>(cacheKey);

    if (await cacheEntry.exists()) {
      return (await cacheEntry.get()) as Awaited<ReturnType<CT>>;
    }

    const result = (await callback(...args)) as Awaited<ReturnType<CT>>;
    await cacheEntry.set(result);

    return result;
  };

  return functionWithCache;
}
