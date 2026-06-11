import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AutocompleteDto {
  @ApiProperty({ description: 'The search query string, must be at least 3 characters', example: 'inorbit', minLength: 3 })
  @IsString()
  @MinLength(3, { message: 'Search query must be at least 3 characters long' })
  q: string;
}
