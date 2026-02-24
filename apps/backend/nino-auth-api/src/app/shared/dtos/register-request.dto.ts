import { RegisterRequest } from "@ninomia/nino-contracts-lib";

export class RegisterRequestDto implements RegisterRequest {
  @IsEmail()
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: number;
}