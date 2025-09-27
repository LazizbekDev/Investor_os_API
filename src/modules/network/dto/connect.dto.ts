import { IsOptional, IsString, IsUUID } from 'class-validator';

export class ConnectPeopleDto {
  @IsUUID()
  sourceId: string;

  @IsUUID()
  targetId: string;

  @IsOptional() @IsString()
  label?: string;
}
