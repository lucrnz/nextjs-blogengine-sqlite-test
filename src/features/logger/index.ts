import { createLogger, format, transports } from 'winston';
import z from 'zod';

const config = z
  .object({
    ['LOG_LEVEL']: z.string().optional(),
    ['LOG_JSON']: z.enum(['true', 'false']).optional(),
  })
  .transform((obj) => ({
    ['LOG_LEVEL']: obj.LOG_LEVEL ?? (process.env.NODE_ENV === 'development' ? 'debug' : 'info'),
    ['LOG_JSON']: obj.LOG_JSON ?? (process.env.NODE_ENV === 'development' ? false : true),
  }))
  .parse(process.env);

export const logger = createLogger({
  level: config.LOG_LEVEL,
  format: format.combine(
    format.timestamp({ format: () => new Date().toISOString() }),
    format.errors({ stack: true }),
    config.LOG_JSON
      ? format.json()
      : format.combine(
          format.colorize(),
          format.printf(({ level, message, timestamp }) => `[${level}] (${timestamp}) ${message}`),
        ),
  ),
  transports: [new transports.Console()],
});
