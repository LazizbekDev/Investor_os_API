import { IsNotEmpty, IsOptional, IsString, IsUUID, IsUrl } from 'class-validator';

export class CreateNoteDto {
  @IsUUID()
  dealId: string;

  @IsString() @IsNotEmpty()
  content: string;

  @IsOptional() @IsUrl()
  sourceUrl?: string;

  @IsOptional() @IsString()
  author?: string;
}
