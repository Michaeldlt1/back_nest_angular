import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";
import {user} from "../interfaces/user.interface"

export class LoginAuthDto implements user{
  @IsNotEmpty()
    @IsEmail()
  email: string;
  @MinLength(6)
  @MaxLength(25)
    @IsNotEmpty()
  password: string;
}
