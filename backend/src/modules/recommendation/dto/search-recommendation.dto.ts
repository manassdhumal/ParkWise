import { IsString, IsNotEmpty, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SearchRecommendationDto {
  @ApiProperty({ description: 'The type of the entity', example: 'POI', enum: ['POI', 'LOCATION'] })
  @IsString()
  @IsNotEmpty()
  @IsIn(['POI', 'LOCATION'])
  entityType: string;

  @ApiProperty({ description: 'The unique identifier of the entity', example: '123' })
  @IsString()
  @IsNotEmpty()
  entityId: string;
}
