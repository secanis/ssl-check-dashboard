import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AuthModule } from '../auth/auth.module.js';
import { DataController } from './data.controller.js';
import { DataGateway } from './data.gateway.js';
import { DataService } from './data.service.js';

@Module({
    imports: [ConfigModule, AuthModule],
    providers: [DataService, DataGateway],
    controllers: [DataController],
})
export class DataModule {}
