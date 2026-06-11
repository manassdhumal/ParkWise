import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RecommendationService {
  constructor(private readonly prisma: PrismaService) {}

  private getRadiusByCategory(category?: string): number {
    switch (category) {
      case 'RETAIL': return 300;
      case 'HEALTHCARE': return 500;
      case 'TRANSPORT': return 1000;
      case 'SPORTS': return 2000;
      case 'AIRPORT': return 3000;
      default: return 500;
    }
  }

  async search(entityType: string, entityId: string, userId?: string, anonymousId?: string) {
    let latitude: number | null = null;
    let longitude: number | null = null;
    let radius = 500;
    let locationNodeId: string | null = null;
    const tStart = performance.now();

    if (entityType === 'LOCATION') {
      const entity = await this.prisma.locationNode.findUnique({
        where: { id: entityId },
      });
      if (!entity) throw new NotFoundException('Location not found');
      latitude = entity.latitude;
      longitude = entity.longitude;
      locationNodeId = entity.id;
    } else if (entityType === 'POI') {
      console.log('DEBUG prisma exists?', !!this.prisma, 'pointOfInterest exists?', this.prisma ? !!this.prisma.pointOfInterest : false);
      const entity = await this.prisma.pointOfInterest.findUnique({
        where: { id: BigInt(entityId) },
      });
      if (!entity) throw new NotFoundException('POI not found');
      latitude = Number(entity.latitude);
      longitude = Number(entity.longitude);
      radius = this.getRadiusByCategory(entity.category);
      locationNodeId = entity.locationNodeId;
    }

    if (!latitude || !longitude) {
      throw new NotFoundException('Entity coordinates missing');
    }

    // Discovery Layer
    const discoveryQuery = await this.prisma.$queryRaw<any[]>`
      SELECT 
        id as "clusterId",
        ST_Distance(geom, ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)::geography) as "distanceMeters"
      FROM "ParkingCluster"
      WHERE ST_DWithin(
        geom, 
        ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)::geography, 
        ${radius}
      ) AND "isActive" = true
    `;
    const tDiscovery = performance.now();

    if (!discoveryQuery || discoveryQuery.length === 0) {
      await this._logSearch(entityType, entityId, latitude, longitude, userId, anonymousId, locationNodeId, 0);
      return { status: 'NO_PARKING_FOUND' };
    }

    // Hydration Layer
    const clusterIds = discoveryQuery.map(d => d.clusterId);
    const clusters = await this.prisma.parkingCluster.findMany({
      where: { id: { in: clusterIds } },
      include: {
        parkingRates: true,
        availabilityRecords: {
          orderBy: { recordedAt: 'desc' },
          take: 1
        }
      }
    });
    const tHydration = performance.now();

    // Scoring Layer
    const scoredResults = clusters.map(cluster => {
      const discoveryData = discoveryQuery.find(d => d.clusterId === cluster.id);
      const distanceMeters = discoveryData ? discoveryData.distanceMeters : radius;
      
      // Distance Score (0-1)
      const distanceScore = Math.max(0, 1 - (distanceMeters / radius));
      
      // Availability Score (0-1)
      let availabilityScore = 0.5; // default unknown
      let availabilityDesc = 'UNKNOWN';
      if (cluster.availabilityRecords && cluster.availabilityRecords.length > 0) {
        const record = cluster.availabilityRecords[0];
        if (record.status === 'AVAILABLE') {
          availabilityScore = 1.0;
          availabilityDesc = 'AVAILABLE';
        } else if (record.status === 'FULL') {
          availabilityScore = 0.0;
          availabilityDesc = 'FULL';
        } else if (record.occupancyPercentage) {
          availabilityScore = 1 - (Number(record.occupancyPercentage) / 100);
          availabilityDesc = (100 - Number(record.occupancyPercentage)).toString() + '% FREE';
        }
      }

      // Price Score (0-1)
      let priceScore = 0.5; // default avg
      let priceDesc = 'UNKNOWN';
      if (cluster.parkingRates && cluster.parkingRates.length > 0) {
        const hasFree = cluster.parkingRates.some(r => r.isFree);
        if (hasFree) {
          priceScore = 1.0;
          priceDesc = 'FREE';
        } else {
          // Simplistic formula for MVP: assumes 100 INR is "expensive"
          const minPrice = Math.min(...cluster.parkingRates.filter(r => r.basePrice).map(r => Number(r.basePrice)));
          if (minPrice !== Infinity) {
            priceScore = Math.max(0, 1 - (minPrice / 100));
            priceDesc = minPrice.toString() + ' INR';
          }
        }
      }

      // Reliability Score (0-1)
      const reliabilityScore = cluster.verificationStatus === 'VERIFIED' ? 1.0 : 0.5;

      const totalScore = (distanceScore * 0.40) + (availabilityScore * 0.30) + (priceScore * 0.20) + (reliabilityScore * 0.10);

      // Heuristic generation for recommendationReason
      let reasonChunks: string[] = [];
      if (distanceScore > 0.8) reasonChunks.push('Closest');
      else if (distanceScore > 0.5) reasonChunks.push('Nearby');
      
      if (reliabilityScore === 1.0) reasonChunks.push('verified parking');
      else reasonChunks.push('unverified parking');

      if (availabilityScore > 0.8) reasonChunks.push('with high availability');
      else if (availabilityScore > 0.4) reasonChunks.push('with moderate availability');
      else reasonChunks.push('with low availability');

      if (priceScore > 0.8) reasonChunks.push('and low pricing.');
      else if (priceScore > 0.4) reasonChunks.push('and moderate pricing.');
      else reasonChunks.push('and premium pricing.');

      const recommendationReason = reasonChunks.join(' ');

      return {
        clusterId: cluster.id,
        clusterName: cluster.name,
        score: Number(totalScore.toFixed(3)),
        distanceMeters: Math.round(distanceMeters),
        availability: availabilityDesc,
        price: priceDesc,
        reliability: cluster.verificationStatus,
        recommendationReason,
        scoreBreakdown: {
          distance: Number(distanceScore.toFixed(2)),
          availability: Number(availabilityScore.toFixed(2)),
          price: Number(priceScore.toFixed(2)),
          reliability: Number(reliabilityScore.toFixed(2)),
        }
      };
    });

    scoredResults.sort((a, b) => b.score - a.score);
    const tScoring = performance.now();
    const top10 = scoredResults.slice(0, 10);

    await this._logSearch(entityType, entityId, latitude, longitude, userId, anonymousId, locationNodeId, top10.length);

    return {
      status: 'SUCCESS',
      performanceMetrics: {
        discoveryMs: Number((tDiscovery - tStart).toFixed(2)),
        hydrationMs: Number((tHydration - tDiscovery).toFixed(2)),
        scoringMs: Number((tScoring - tHydration).toFixed(2)),
        totalMs: Number((performance.now() - tStart).toFixed(2))
      },
      results: top10
    };
  }

  private async _logSearch(entityType: string, entityId: string, lat: number, lng: number, userId: string | undefined, anonymousId: string | undefined, locationNodeId: string | null, resultCount: number) {
    try {
      await this.prisma.searchLog.create({
        data: {
          searchType: entityType === 'POI' ? 'LANDMARK' : 'AREA',
          queryText: entityId, // Ideally would pass real text name
          resultCount,
          hasResults: resultCount > 0,
          latitude: lat,
          longitude: lng,
          userId,
          anonymousId: anonymousId || 'anonymous',
          locationNodeId,
        }
      });
    } catch (e) {
      console.error('Failed to log search:', e);
    }
  }
}
