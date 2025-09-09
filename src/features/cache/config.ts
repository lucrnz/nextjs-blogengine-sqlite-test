import z from 'zod';
import { parse as msParse } from 'ms';

export const config = z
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
