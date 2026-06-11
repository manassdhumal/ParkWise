import { ApiProperty } from '@nestjs/swagger';

class CoordinatesDto {
  @ApiProperty({ example: 19.0645 })
  latitude: number;

  @ApiProperty({ example: 72.9967 })
  longitude: number;
}

export class ResolveResponseDto {
  @ApiProperty({ example: 'POI' })
  entityType: string;

  @ApiProperty({ example: '123' })
  entityId: string;

  @ApiProperty({ type: 'object', additionalProperties: true, description: 'The raw database entity details' })
  details: Record<string, any>;

  @ApiProperty({ type: CoordinatesDto })
  coordinates: CoordinatesDto;
}
