import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';
import { AutocompleteDto } from './dto/autocomplete.dto';
import { ResolveDto } from './dto/resolve.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { AutocompleteResponseDto } from './dto/autocomplete-response.dto';
import { ResolveResponseDto } from './dto/resolve-response.dto';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('autocomplete')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  @ApiOperation({ summary: 'Fuzzy search autocomplete' })
  @ApiResponse({ status: 200, description: 'List of matching locations and POIs', type: AutocompleteResponseDto })
  async autocomplete(@Query() query: AutocompleteDto) {
    return this.searchService.autocomplete(query.q);
  }

  @Get('resolve')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  @ApiOperation({ summary: 'Resolve an entity to its full location properties' })
  @ApiResponse({ status: 200, description: 'Full entity payload', type: ResolveResponseDto })
  async resolve(@Query() query: ResolveDto) {
    return this.searchService.resolve(query.entityType, query.entityId);
  }
}
