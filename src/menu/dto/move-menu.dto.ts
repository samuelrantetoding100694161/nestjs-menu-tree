import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

export class MoveMenuDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  newParentId?: string;
}
