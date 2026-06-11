import { ApiProperty } from '@nestjs/swagger';

export class ErrorDetailsDto {
  @ApiProperty({ example: 400 })
  code: number;

  @ApiProperty({ example: 'Bad Request' })
  message: string;
}

export class ErrorResponseDto {
  @ApiProperty({ example: false })
  success: boolean;

  @ApiProperty({ type: ErrorDetailsDto })
  error: ErrorDetailsDto;
}

// A generic wrapper for successful responses
export class SuccessResponseDto<T> {
  @ApiProperty({ example: true })
  success: boolean;

  data: T;
}
