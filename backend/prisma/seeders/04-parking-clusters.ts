import { PrismaClient, ParkingClusterType, VerificationStatus } from '@prisma/client';

export async function seedParkingClusters(prisma: any) {
  console.log('Seeding ParkingClusters...');

  // Target areas and their approx coordinates
  const targets = [
    { name: 'Airport T2', lat: 19.0974, lng: 72.8743, type: 'AIRPORT', locNode: 'T2' },
    { name: 'BKC', lat: 19.0660, lng: 72.8640, type: 'BUSINESS', locNode: 'BKC' },
    { name: 'Inorbit Mall Vashi', lat: 19.0658, lng: 72.9972, type: 'RETAIL', locNode: 'VASHI' },
    { name: 'DY Patil Stadium', lat: 19.0435, lng: 73.0245, type: 'SPORTS', locNode: 'NERUL' },
    { name: 'Palm Beach Road', lat: 19.0305, lng: 73.0163, type: 'STREET', locNode: 'NAVI_MUMBAI' },
    { name: 'CST', lat: 18.9400, lng: 72.8347, type: 'TRANSPORT', locNode: 'CST' },
    { name: 'Andheri Station', lat: 19.1200, lng: 72.8467, type: 'TRANSPORT', locNode: 'ANDHERI' }
  ];

  let defaultNode = await prisma.locationNode.findFirst();
  if (!defaultNode) {
    defaultNode = await prisma.locationNode.create({
      data: { name: 'Mumbai', slug: 'mumbai-node', nodeType: 'CITY' }
    });
  }

  let clusterCount = 0;

  for (const target of targets) {
    const count = Math.floor(Math.random() * 6) + 10;
    
    for (let i = 0; i < count; i++) {
      const latOffset = (Math.random() - 0.5) * 0.01;
      const lngOffset = (Math.random() - 0.5) * 0.01;
      const lat = target.lat + latOffset;
      const lng = target.lng + lngOffset;
      
      let clusterType = ParkingClusterType.PUBLIC as any;
      if (target.type === 'STREET') clusterType = ParkingClusterType.STREET as any;
      if (Math.random() > 0.9) clusterType = ParkingClusterType.PRIVATE as any;

      const capacity = Math.floor(Math.random() * 980) + 20;

      const slug = target.name.toLowerCase().replace(/\\s+/g, '-') + '-cluster-' + i + '-' + Date.now();

      const cluster = await prisma.parkingCluster.create({
        data: {
          name: target.name + ' Parking ' + (i + 1),
          slug,
          clusterType,
          totalCapacity: capacity,
          isActive: true,
          verificationStatus: Math.random() > 0.3 ? VerificationStatus.VERIFIED : VerificationStatus.PENDING,
          locationNodeId: defaultNode.id,
          latitude: lat,
          longitude: lng,
        }
      });
      
      await prisma.$executeRawUnsafe(
        'UPDATE "ParkingCluster" SET geom = ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography WHERE id = $3',
        lng, lat, cluster.id
      );

      clusterCount++;
    }
  }

  console.log('Successfully seeded ' + clusterCount + ' ParkingClusters.');
  return clusterCount;
}
