import { Controller, Get, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check() {
    try {
      // 1. Verify NestJS application alive (implicit by reaching here)
      // 2. Verify DB is connected
      await this.prisma.$queryRawUnsafe('SELECT 1');
      
      // 3. Verify PostGIS is installed
      const postgis = await this.prisma.$queryRawUnsafe<{ postgis_version: string }[]>(`SELECT PostGIS_Version();`);
      
      return {
        status: 'ok',
        database: 'connected',
        postgis: postgis.length > 0 ? 'available' : 'unavailable'
      };
    } catch (error: any) {
      this.logger.error('Health check failed', error);
      return {
        status: 'error',
        database: 'disconnected',
        details: error.message
      };
    }
  }
}
