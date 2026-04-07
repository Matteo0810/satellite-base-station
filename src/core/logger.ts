import { createLogger, format, transports } from 'winston';

const isProd = process.env.NODE_ENV === 'production';

const logger = createLogger({
  level: isProd ? 'info' : 'debug',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    format.splat(),
    isProd ? format.json() : format.simple()
  ),
  defaultMeta: { service: 'base-station' },
  transports: [
    new transports.Console({
      format: isProd
        ? format.json()
        : format.combine(format.colorize(), format.simple()),
    }),
  ]
});

export default logger;
