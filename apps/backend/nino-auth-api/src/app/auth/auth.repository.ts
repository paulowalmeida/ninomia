import { Injectable } from "@nestjs/common";

import { RegisterRequest, RegisterResponse } from "@ninomia/nino-contracts-lib";

import { PrismaService } from "../shared/services/prisma/prisma.service";

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) { }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
   
    const newUser = await this.prisma.user.create({
      data: {
        hashedRefreshToken: null,
        role: {
          connect: {
            code: data.role as unknown as number,
          }
        },
        personalData: {
          create: {
            email: data.email,
            password: data.password,
            firstName: data.firstName,
            lastName: data.lastName
          }
        },
      },
      include: {
        personalData: true,
        role: true,
      }
    });
    return {
      user: {
        id: newUser.id,
        email: newUser.personalData.email,
        role: newUser.role.code,
        createdAt: newUser.createdAt.toISOString(),
        updatedAt: newUser.updatedAt.toISOString(),
        personalData: {
          firstName: newUser.personalData.firstName,
          lastName: newUser.personalData.lastName,
        },
      }
    }
  }
}