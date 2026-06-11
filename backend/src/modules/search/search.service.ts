import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { SearchType } from '@prisma/client';

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async autocomplete(query: string) {
    if (!query || query.length < 3) {
      throw new BadRequestException('Query must be at least 3 characters long');
    }

    // Fuzzy matching via pg_trgm and JSONB aliases.
    const results = await this.prisma.$queryRaw`
      SELECT 
        entity_type as "entityType",
        entity_id as "entityId",
        name,
        aliases,
        relevance_score as "relevanceScore",
        (similarity(name, ${query}) * 0.4) + ((relevance_score / 100.0) * 0.6) AS "rankingScore"
      FROM "SearchEntity_MV"
      WHERE 
        name % ${query} OR 
        aliases ?| array[${query}]
      ORDER BY "rankingScore" DESC
      LIMIT 10
    `;

    return results;
  }

  async resolve(entityType: string, entityId: string, userId?: string, anonymousId?: string) {
    let entity: any = null;
    let latitude = null;
    let longitude = null;
    let locationNodeId = null;

    if (entityType === 'LOCATION') {
      entity = await this.prisma.locationNode.findUnique({
        where: { id: entityId },
        include: { parent: true }
      });
      if (entity) {
        latitude = entity.latitude;
        longitude = entity.longitude;
        locationNodeId = entity.id;
      }
    } else if (entityType === 'POI') {
      entity = await this.prisma.pointOfInterest.findUnique({
        where: { id: BigInt(entityId) },
        include: { locationNode: true }
      });
      if (entity) {
        latitude = entity.latitude;
        longitude = entity.longitude;
        locationNodeId = entity.locationNodeId;
      }
    } else {
      throw new BadRequestException('Invalid entityType');
    }

    if (!entity) {
      throw new NotFoundException('Entity not found');
    }

    // Analytics logging
    try {
      await this.prisma.searchLog.create({
        data: {
          searchType: entityType === 'POI' ? SearchType.LANDMARK : SearchType.AREA,
          queryText: entity.name,
          resultCount: 1,
          hasResults: true,
          latitude: latitude,
          longitude: longitude,
          userId: userId,
          anonymousId: anonymousId || 'anonymous',
          locationNodeId: locationNodeId,
        }
      });
    } catch (e) {
      console.error('Failed to log search:', e);
    }

    return {
      entityType,
      entityId,
      details: entity,
      coordinates: { latitude, longitude }
    };
  }
}
