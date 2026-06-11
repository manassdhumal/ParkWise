import { ApiProperty } from '@nestjs/swagger';

export class AutocompleteItemDto {
  @ApiProperty({ example: 'POI' })
  entityType: string;

  @ApiProperty({ example: '123' })
  entityId: string;

  @ApiProperty({ example: 'Inorbit Mall' })
  name: string;

  @ApiProperty({ example: ['Inorbit', 'Mall'], isArray: true })
  aliases: string[];

  @ApiProperty({ example: 85 })
  relevanceScore: number;

  @ApiProperty({ example: 0.88 })
  rankingScore: number;
}

export class AutocompleteResponseDto {
  @ApiProperty({ type: [AutocompleteItemDto] })
  results: AutocompleteItemDto[];
}
