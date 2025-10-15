import { PartialType } from "@nestjs/mapped-types"
import { LoginAuthDto } from "./login-auth.dto"
import { IsEmail, isEmail, IsNotEmpty, MaxLength, maxLength, MinLength } from "class-validator"

export class RegisterAuthDto extends PartialType(LoginAuthDto) {
  id?: number;
  @IsNotEmpty()
  name: string;
  @IsNotEmpty()
  @IsEmail()
  email: string;
  @IsNotEmpty()
  @MaxLength(25)
  @MinLength(6)
  password: string;
}
