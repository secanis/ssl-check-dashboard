import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

import { User } from '../types.js';

@Injectable()
export class UsersService {
    private readonly users: User[];

    constructor(private readonly configService: ConfigService) {
        this.users = [
            {
                userId: crypto
                    .createHash('sha1')
                    .update(
                        this.configService.getOrThrow<string>('auth.username'),
                    )
                    .digest('hex')
                    .toString(),
                username: this.configService.get<string>('auth.username')!,
                password: bcrypt.hashSync(
                    this.configService.getOrThrow<string>('auth.password'),
                    7,
                ),
            },
        ];
    }

    async findOne(username: string): Promise<User | undefined> {
        return this.users.find((user) => user.username === username);
    }
}
