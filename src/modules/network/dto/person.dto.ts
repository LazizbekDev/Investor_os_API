import { IsEmail, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreatePersonDto {
  @IsString()
  fullName: string;

  @IsOptional() @IsString()
  title?: string;

  @IsOptional() @IsEmail()
  email?: string;

  @IsOptional() @IsUrl()
  linkedin?: string;
}
