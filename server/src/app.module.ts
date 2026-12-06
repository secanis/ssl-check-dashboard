import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { GracefulShutdownModule } from 'nestjs-graceful-shutdown';
import { join } from 'path';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { HealthController } from './controllers/health/health.controller.js';
import { DataModule } from './data/data.module.js';
import configuration from './environment/environment.js';
import { UsersModule } from './users/users.module.js';

@Module({
    imports: [
        ConfigModule.forRoot({
            load: [configuration],
            isGlobal: true,
        }),
        ServeStaticModule.forRoot({
            rootPath: join(import.meta.dirname, 'public'),
        }),
        GracefulShutdownModule.forRoot(),
        DataModule,
        AuthModule,
        UsersModule,
    ],
    controllers: [AppController, HealthController],
    providers: [AppService],
    exports: [AppService],
})
export class AppModule {}
