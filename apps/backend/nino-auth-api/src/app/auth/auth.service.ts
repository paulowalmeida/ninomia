import { Injectable } from '@nestjs/common';

import { RegisterResponse, type RegisterRequest } from '@ninomia/nino-contracts-lib';
import * as bcrypt from 'bcrypt';

import { AuthRepository } from './auth.repository';

@Injectable()
export class AuthService {
	constructor(private readonly authRepository: AuthRepository) {}

	async register(data: RegisterRequest): Promise<RegisterResponse> {
		const salt = bcrypt.genSaltSync(10);
    const cryptedPassword = bcrypt.hashSync(data.password, salt);
		return await this.authRepository.register({
			...data,
			password: cryptedPassword
		})
	}
}