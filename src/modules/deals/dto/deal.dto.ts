import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { DealDecision, DealStage } from '../../../entities/deal.entity';

export class CreateDealDto {
  @IsString() @IsNotEmpty()
  title: string;

  @IsString() @IsNotEmpty()
  companyName: string;

  @IsOptional() @IsString()
  owner?: string;
}

export class UpdateDealDto {
  @IsOptional() @IsString()
  title?: string;

  @IsOptional() @IsEnum(DealStage)
  stage?: DealStage;

  @IsOptional() @IsEnum(DealDecision)
  decision?: DealDecision;

  @IsOptional() @IsString()
  owner?: string;
}

export class TransitionStageDto {
  @IsEnum(DealStage)
  to: DealStage;
}

export class DecideDto {
  @IsEnum(DealDecision)
  decision: DealDecision;
}
