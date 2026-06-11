import { Controller, Get, Query } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import { SearchRecommendationDto } from './dto/search-recommendation.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { RecommendationResponseDto } from './dto/recommendation-response.dto';

@ApiTags('Recommendations')
@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get('search')
  @Throttle({ default: { limit: 60, ttl: 60000 } })
  @ApiOperation({ summary: 'Search for parking recommendations' })
  @ApiResponse({ status: 200, description: 'Ranked parking recommendations', type: RecommendationResponseDto })
  async search(@Query() query: SearchRecommendationDto) {
    return this.recommendationService.search(query.entityType, query.entityId);
  }
}
