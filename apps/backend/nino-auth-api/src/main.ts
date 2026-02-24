/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

import { AUTH_PACKAGE_NAME, AUTH_PROTO_PATH, PROTO_DIR } from '@ninomia/nino-contracts-lib';

import { AppModule } from './app/app.module';
import { GlobalRpcExceptionFilter } from './app/shared/filters/global-rpc-exception.filter';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: AUTH_PACKAGE_NAME,
        protoPath: AUTH_PROTO_PATH,
        url: '0.0.0.0:50051',
        loader: {
          includeDirs: [PROTO_DIR],
        },
      }
    }
  );

  // Global exception filter para erros do Prisma
  app.useGlobalFilters(new GlobalRpcExceptionFilter());

  await app.listen();
  console.log('🚀 Auth Service (gRPC) rodando na porta 50051');
}

bootstrap();
