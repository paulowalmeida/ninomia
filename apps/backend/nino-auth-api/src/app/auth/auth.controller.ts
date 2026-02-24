import { Controller } from '@nestjs/common';
import { GrpcMethod, Payload } from '@nestjs/microservices';

import { type RegisterRequest } from '@ninomia/nino-contracts-lib';

import { AuthService } from './auth.service';

@Controller('')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @GrpcMethod('AuthService', 'Register')
    async register(@Payload() payload: RegisterRequest) {
       return await this.authService.register(payload);
    }
}
