import { join } from 'path';

export const PROTO_DIR = join(__dirname, 'proto');

// 1. Caminho Absoluto para o arquivo .proto principal
// O build copia 'src/proto' para 'dist/proto', então o caminho relativo a partir do index.js (dist) é este:
export const AUTH_PROTO_PATH = join(__dirname, 'proto/auth/services/auth_service.proto');

// O nome do pacote definido dentro do arquivo .proto (verifique se é 'auth' ou 'auth.services')
export const AUTH_PACKAGE_NAME = 'auth';

// 2. Exportações dos Tipos Gerados (Baseado na sua imagem)

// Enum (Shared)
export * from './lib/generated/shared/enums/user_role.pb';

// Messages (Auth)
export { RegisterRequest } from './lib/generated/auth/messages/register_request.pb';
export { RegisterResponse } from './lib/generated/auth/messages/register_response.pb';

// Service (Interface e Controller)
export {
    AuthServiceClient,
    AuthServiceController,
    AuthServiceControllerMethods,
    AUTH_SERVICE_NAME,
} from './lib/generated/auth/services/auth_service.pb';