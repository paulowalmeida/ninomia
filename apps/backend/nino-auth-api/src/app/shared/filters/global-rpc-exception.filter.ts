import { status } from "@grpc/grpc-js";
import { ArgumentsHost, Catch, RpcExceptionFilter } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { Prisma } from "@prisma/client";
import { throwError } from "rxjs";

@Catch()
export class GlobalRpcExceptionFilter implements RpcExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    let code = status.INTERNAL;
    let message = 'Ocorreu um erro interno no servidor.';

    // 1. Tratamento para Prisma (Extração via Regex por causa do adapter-pg)
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      // Malandragem que você achou: o campo vive no constraint.fields do driverAdapterError
      const driverFields = (exception.meta?.driverAdapterError['cause'])?.constraint?.fields;
      const targetFields = exception.meta?.target;
      
      console.log(driverFields);
      const field = (Array.isArray(driverFields) ? driverFields[0] : null) || 
                    (Array.isArray(targetFields) ? targetFields[0] : null) || 
                    'campo';

      const prismaCodes = {
        P2002: {
          code: status.ALREADY_EXISTS,
          msg: `O ${field} informado já está em uso.`
        },
        P2003: {
          code: status.INVALID_ARGUMENT,
          msg: `Falha de vínculo no campo: ${field}.`
        },
        P2025: {
          code: status.NOT_FOUND,
          msg: 'Registro não encontrado.'
        },
      };

      const mapped = prismaCodes[exception.code];
      if (mapped) {
        code = mapped.code;
        message = mapped.msg;
      }
    }
    // 2. Tratamento para RpcException manual (Ex: throw new RpcException)
    else if (exception instanceof RpcException) {
      const rpcError = exception.getError() as any;
      code = rpcError.code || status.INTERNAL;
      message = rpcError.message || message;
    }

    // 3. Resposta em formato de Objeto (JSON em string) para o Insomnia
    const errorResponse = JSON.stringify({
      code,
      message,
      timestamp: new Date().toISOString(),
    });

    return throwError(() => ({
      code,
      message: errorResponse
    }));
  }
}