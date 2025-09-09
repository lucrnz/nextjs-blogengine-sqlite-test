import Keyv, { StoredDataNoRaw } from 'keyv';
import KeyvRedis from '@keyv/redis';
import z from 'zod';
import { parse as msParse } from 'ms';
import superjson from 'superjson';

const config = z
  .object({
    ['REDIS_URL']: z.url().optional().default('redis://localhost:6379'),
    ['REDIS_NAMESPACE']: z.string().optional().default('blogengineapp'),
    ['REDIS_TTL']: z.string().optional().default('5m'),
  })
  .transform((obj) => ({
    ...obj,
    ['REDIS_TTL']: msParse(obj.REDIS_TTL),
  }))
  .refine((obj) => !Number.isNaN(obj.REDIS_TTL), {
    path: ['REDIS_TTL'],
    error: 'Redis ttl must be compatible with vercel/ms library',
  })
  .parse(process.env);

type BoundCacheEntry<T> = {
  exists: () => Promise<boolean>;
  set: (value: T) => ReturnType<(typeof keyv)['set']>;
  get: () => Promise<StoredDataNoRaw<T>>;
};

class KeyvWrapper extends Keyv {
  private readonly sortOptions: Intl.CollatorOptions = {
    sensitivity: 'base',
    numeric: true,
    caseFirst: 'false',
  };

  private readonly localeForKeysOperation = 'en_US';

  constructor() {
    const keyvRedis = new KeyvRedis(config.REDIS_URL, {
      namespace: config.REDIS_NAMESPACE,
    });

    super(keyvRedis, {
      ttl: config.REDIS_TTL,
      serialize: superjson.stringify,
      deserialize: superjson.parse,
    });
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
    const normalizeValue = (v: string) => v.trim().toLocaleLowerCase(this.localeForKeysOperation);

    entries.sort(([kA], [kB]) =>
      kA.localeCompare(kB, this.localeForKeysOperation, this.sortOptions),
    );

    const normalizedParts = entries.flatMap(([k, v]) => [k, normalizeValue(v)]);

    return [prefix, ...normalizedParts].join(delimiter);
  }

  entry<T>(key: string): BoundCacheEntry<T> {
    return {
      exists: async () => await this.has(key),
      get: async () => await this.get<T>(key),
      set: async (value: T) => await this.set<T>(key, value),
    };
  }
}

export const keyv = new KeyvWrapper();
