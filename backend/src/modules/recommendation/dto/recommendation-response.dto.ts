import { ApiProperty } from '@nestjs/swagger';

export class ScoreBreakdownDto {
  @ApiProperty({ example: 0.63 })
  distance: number;

  @ApiProperty({ example: 1.0 })
  availability: number;

  @ApiProperty({ example: 0.77 })
  price: number;

  @ApiProperty({ example: 1.0 })
  reliability: number;
}

export class RecommendationItemDto {
  @ApiProperty({ example: 'cluster-123' })
  clusterId: string;

  @ApiProperty({ example: 'Inorbit Mall Vashi Parking' })
  clusterName: string;

  @ApiProperty({ example: 0.808 })
  score: number;

  @ApiProperty({ example: 110 })
  distanceMeters: number;

  @ApiProperty({ example: 'AVAILABLE' })
  availability: string;

  @ApiProperty({ example: '23 INR' })
  price: string;

  @ApiProperty({ example: 'VERIFIED' })
  reliability: string;

  @ApiProperty({ example: 'Nearby verified parking with high availability and moderate pricing.' })
  recommendationReason: string;

  @ApiProperty({ type: ScoreBreakdownDto })
  scoreBreakdown: ScoreBreakdownDto;
}

export class PerformanceMetricsDto {
  @ApiProperty({ example: 20.88 })
  discoveryMs: number;

  @ApiProperty({ example: 21.65 })
  hydrationMs: number;

  @ApiProperty({ example: 0.07 })
  scoringMs: number;

  @ApiProperty({ example: 85.71 })
  totalMs: number;
}

export class RecommendationResponseDto {
  @ApiProperty({ example: 'SUCCESS', enum: ['SUCCESS', 'NO_PARKING_FOUND'] })
  status: string;

  @ApiProperty({ type: PerformanceMetricsDto, required: false })
  performanceMetrics?: PerformanceMetricsDto;

  @ApiProperty({ type: [RecommendationItemDto], required: false })
  results?: RecommendationItemDto[];
}
