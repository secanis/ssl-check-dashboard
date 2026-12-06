import { Logger } from '@nestjs/common';
import {
    ConnectedSocket,
    MessageBody,
    OnGatewayConnection,
    OnGatewayInit,
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

import { AuthService } from '../auth/auth.service.js';
import { WS_PATH } from '../types.js';
import { DataService } from './data.service.js';

@WebSocketGateway({
    cors: { origin: '*' },
    path: WS_PATH,
})
export class DataGateway implements OnGatewayInit, OnGatewayConnection {
    constructor(
        private readonly dataService: DataService,
        private readonly authService: AuthService,
    ) {}

    @WebSocketServer()
    server: Server = new Server();

    private logger: Logger = new Logger('AppGateway');

    afterInit() {
        this.logger.log('socket initialized');
        this.dataService.socket = this.server;
    }

    async handleConnection(client: Socket, ...args: any[]) {
        const shouldConnect = this.checkAuthorization(client);
        if (shouldConnect) {
            this.dataService.emitState();
            this.dataService.emitErrors();
            this.logger.debug(`client connected: ${client.id}`);
        }
    }

    @SubscribeMessage('events')
    async handleSslDataEvent(
        @MessageBody() data: string,
        @ConnectedSocket() client: Socket,
    ): Promise<void> {
        this.checkAuthorization(client);
        this.dataService.emitState();
        await this.dataService.emitData();
    }

    private checkAuthorization(client: Socket): boolean {
        const authHeader = client.handshake.headers.authorization;
        const errMessage = {
            error: 'not authenticated',
            code: 401,
        };

        if (!authHeader) {
            client.emit('conerr', errMessage);
            client.disconnect();
            return false;
        }
        const isAuthorized = this.authService.verify(authHeader);
        if (!isAuthorized) {
            client.emit('conerr', errMessage);
            client.disconnect();
            return false;
        }

        return isAuthorized;
    }
}
