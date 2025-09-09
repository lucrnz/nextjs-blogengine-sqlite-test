import Keyv, { StoredDataNoRaw } from 'keyv';
import KeyvRedis from '@keyv/redis';
import z from 'zod';
import { parse as msParse } from 'ms';
import superjson from 'superjson';
import KeyvSqlite from '@keyv/sqlite';
import { logger } from '../logger';

const config = z
  .object({
    ['REDIS_ENABLED']: z.enum(['true', 'false']).optional(),
    ['REDIS_URL']: z.url().optional().default('redis://localhost:6379'),
    ['CACHE_NAMESPACE']: z.string().optional().default('blogengineapp'),
    ['CACHE_TTL']: z.string().optional().default('5m'),
    ['CACHE_DEBUG']: z.enum(['true', 'false']).optional().default('false'),
  })
  .transform((obj) => ({
    ...obj,
    ['CACHE_TTL']: msParse(obj.CACHE_TTL),
    ['CACHE_DEBUG']: obj.CACHE_DEBUG.toLowerCase() === 'true',
    ['REDIS_ENABLED']:
      ((obj.REDIS_ENABLED ?? process.env.NODE_ENV === 'development') ? 'false' : 'true') === 'true',
  }))
  .refine((obj) => !Number.isNaN(obj.CACHE_TTL), {
    path: ['CACHE_TTL'],
    error: 'Cache TTL must be compatible with vercel/ms library',
  })
  .parse(process.env);

type BoundCacheEntry<T> = {
  exists: () => Promise<boolean>;
  set: (value: T) => ReturnType<(typeof keyv)['set']>;
  get: () => Promise<StoredDataNoRaw<T>>;
};

class KeyvWrapper extends Keyv {
  private readonly localeForKeysOperation: Intl.Collator = new Intl.Collator('en-US', {
    sensitivity: 'base',
    numeric: true,
    caseFirst: 'false',
  });

  constructor() {
    const keyvBackend = config.REDIS_ENABLED
      ? new KeyvRedis(config.REDIS_URL)
      : new KeyvSqlite('sqlite://:memory:');

    if (!config.REDIS_ENABLED) {
      logger.warn(
        '[KeyV] Using in-memory SQLite backend. This might not be optimal in production environments.',
      );
    }

    super(keyvBackend, {
      ttl: config.CACHE_TTL,
      namespace: config.CACHE_NAMESPACE,
      serialize: superjson.stringify,
      deserialize: superjson.parse,
    });

    if (config.CACHE_DEBUG) {
      logger.debug('[KeyV] Cache debug is enabled');
    }
  }

  /**
   * Normalizes a key with added parameters
   * @param prefix subject for the key
   * @param params paremters for the key
   * @returns Normalized key
   */
  keyWithParams(prefix: string, params: Record<string, string>): string {
    const delimiter = ':';
    const entries = Object.entries(params).filter(([, v]) => !!v);
    const normalizeValue = (v: string) => v.trim().toLowerCase();

    entries.sort(([kA], [kB]) => this.localeForKeysOperation.compare(kA, kB));

    const normalizedParts = entries.flatMap(([k, v]) => [k, normalizeValue(v)]);

    return [prefix, ...normalizedParts].join(delimiter);
  }

  entry<T>(key: string): BoundCacheEntry<T> {
    return {
      exists: async () => {
        const result = await this.has(key);

        if (config.CACHE_DEBUG) {
          logger.debug(`[KeyV] Check entry exists; key:${key}; exists:${result}`);
        }

        return result;
      },
      get: async () => {
        const result = await this.get<T>(key);

        if (config.CACHE_DEBUG) {
          logger.debug(
            `[KeyV] Cache get; key:${key}; value:${result === undefined ? 'undefined' : 'found'}`,
          );
        }

        return result;
      },
      set: async (value: T) => {
        const result = await this.set<T>(key, value);

        if (config.CACHE_DEBUG) {
          logger.debug(`[KeyV] Cache set; key:${key}; success:${result}`);
        }

        return result;
      },
    };
  }
}

export const keyv = new KeyvWrapper();
