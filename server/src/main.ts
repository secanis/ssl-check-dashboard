import { Logger, LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
    FastifyAdapter,
    NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { setupGracefulShutdown } from 'nestjs-graceful-shutdown';

import { AppModule } from './app.module.js';

const allLogLevels: LogLevel[] = [
    'verbose',
    'debug',
    'log',
    'warn',
    'error',
    'fatal',
];
const levels = allLogLevels.slice(
    allLogLevels.indexOf((process.env.LOG_LEVEL ?? 'debug') as LogLevel),
    allLogLevels.length,
);

async function bootstrap() {
    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter(),
        {
            logger: levels,
        },
    );
    const configService = app.get(ConfigService);
    const logger = new Logger('bootstrap');

    app.enableCors({ origin: '*' });
    app.setGlobalPrefix('/api');

    setupGracefulShutdown({ app });

    logger.debug(`Server running on port ${configService.get<number>('port')}`);
    await app.listen(configService.get<number>('port')!, '0.0.0.0');
}

bootstrap();
export default bootstrap;
