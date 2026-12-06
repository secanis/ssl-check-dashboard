import { Controller, Logger, Post, Request, UseGuards } from '@nestjs/common';

import { AuthService } from './auth.service.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';

@Controller()
export class AuthController {
    private readonly logger = new Logger(AuthController.name);

    constructor(private readonly authService: AuthService) {}

    @UseGuards(LocalAuthGuard)
    @Post('auth/login')
    async login(@Request() req: { user: { username: string } }) {
        this.logger.debug(`new login for user: ${req.user.username}`);
        return this.authService.login(req.user);
    }
}
