CREATE EXTENSION IF NOT EXISTS postgis;

-- CreateEnum
CREATE TYPE "LocationNodeType" AS ENUM ('COUNTRY', 'STATE', 'CITY', 'REGION', 'AREA', 'SUB_AREA', 'SECTOR', 'STREET', 'LANDMARK', 'PARKING_ZONE', 'EVENT_ZONE');

-- CreateEnum
CREATE TYPE "ParkingClusterType" AS ENUM ('PUBLIC', 'PRIVATE', 'MALL', 'STATION', 'AIRPORT', 'SOCIETY', 'STREET', 'MULTI_LEVEL');

-- CreateEnum
CREATE TYPE "ParkingSpotType" AS ENUM ('SURFACE', 'COVERED', 'UNDERGROUND', 'VALET', 'OVERFLOW');

-- CreateEnum
CREATE TYPE "RateType" AS ENUM ('HOURLY', 'DAILY', 'MONTHLY', 'EVENT');

-- CreateEnum
CREATE TYPE "AvailabilityStatus" AS ENUM ('AVAILABLE', 'ALMOST_FULL', 'FULL', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "AvailabilityRecordType" AS ENUM ('ACTUAL', 'PREDICTED');

-- CreateEnum
CREATE TYPE "TrafficLevel" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH');

-- CreateEnum
CREATE TYPE "EventType" AS ENUM ('SPORTS', 'CONCERT', 'FESTIVAL', 'POLITICAL', 'RELIGIOUS', 'EXHIBITION');

-- CreateEnum
CREATE TYPE "ReportType" AS ENUM ('FULL', 'AVAILABLE', 'UNSAFE', 'CLOSED', 'PRICE_CHANGE', 'INCORRECT_INFO', 'OTHER');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "DataSourceType" AS ENUM ('PUBLIC_DATASET', 'API', 'USER_GENERATED', 'OPERATOR_FEED', 'MANUAL');

-- CreateEnum
CREATE TYPE "SearchType" AS ENUM ('AREA', 'STREET', 'LANDMARK', 'PIN', 'ADDRESS');

-- CreateEnum
CREATE TYPE "RecommendationType" AS ENUM ('DRIVE_NOW', 'LEAVE_EARLIER', 'LEAVE_LATER', 'ALTERNATE_PARKING', 'PUBLIC_TRANSPORT');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'OPERATOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "RecommendationInteraction" AS ENUM ('VIEWED', 'CLICKED', 'NAVIGATED', 'DISMISSED');

-- CreateEnum
CREATE TYPE "AuditAction" AS ENUM ('CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT');

-- CreateEnum
CREATE TYPE "AuditEntityType" AS ENUM ('USER', 'LOCATION_NODE', 'DATA_SOURCE', 'PARKING_CLUSTER', 'PARKING_SPOT', 'PARKING_RATE', 'AVAILABILITY_RECORD', 'EVENT', 'SEARCH_LOG', 'RECOMMENDATION', 'SYSTEM_CONFIG');

-- CreateTable
CREATE TABLE "LocationNode" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nodeType" "LocationNodeType" NOT NULL,
    "parentId" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "geom" geography(Point, 4326),
    "boundary" geography(Polygon, 4326),
    "metadata" JSONB,
    "searchKeywords" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LocationNode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DataSource" (
    "id" TEXT NOT NULL,
    "sourceName" TEXT NOT NULL,
    "description" TEXT,
    "sourceType" "DataSourceType" NOT NULL,
    "reliabilityScore" INTEGER NOT NULL DEFAULT 100,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DataSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "authProviderId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'USER',
    "trustScore" INTEGER NOT NULL DEFAULT 50,
    "preferences" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ParkingCluster" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "clusterType" "ParkingClusterType" NOT NULL,
    "totalCapacity" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "locationNodeId" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "geom" geography(Point, 4326),
    "boundary" geography(Polygon, 4326),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ParkingCluster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ParkingSpot" (
    "id" TEXT NOT NULL,
    "clusterId" TEXT NOT NULL,
    "spotIdentifier" TEXT NOT NULL,
    "spotType" "ParkingSpotType" NOT NULL,
    "level" TEXT,
    "isAccessible" BOOLEAN NOT NULL DEFAULT false,
    "hasEVCharging" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "geom" geography(Point, 4326),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ParkingSpot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ParkingRate" (
    "id" TEXT NOT NULL,
    "clusterId" TEXT NOT NULL,
    "dataSourceId" TEXT,
    "rateType" "RateType" NOT NULL,
    "basePrice" DECIMAL(10,2),
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "isFree" BOOLEAN NOT NULL DEFAULT false,
    "validFrom" TIMESTAMP(3),
    "validTo" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ParkingRate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AvailabilityRecord" (
    "id" BIGSERIAL NOT NULL,
    "clusterId" TEXT NOT NULL,
    "dataSourceId" TEXT NOT NULL,
    "recordType" "AvailabilityRecordType" NOT NULL,
    "status" "AvailabilityStatus" NOT NULL,
    "availableCount" INTEGER,
    "occupancyPercentage" DECIMAL(5,2),
    "confidenceScore" INTEGER NOT NULL DEFAULT 50,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,

    CONSTRAINT "AvailabilityRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "eventType" "EventType" NOT NULL,
    "expectedAttendance" INTEGER,
    "impactRadiusMeters" INTEGER,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "locationNodeId" TEXT,
    "parkingClusterId" TEXT,
    "dataSourceId" TEXT,
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "geom" geography(Point, 4326),
    "boundary" geography(Polygon, 4326),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SearchLog" (
    "id" BIGSERIAL NOT NULL,
    "searchType" "SearchType" NOT NULL,
    "queryText" TEXT,
    "resultCount" INTEGER NOT NULL DEFAULT 0,
    "hasResults" BOOLEAN NOT NULL DEFAULT false,
    "searchRadiusMeters" INTEGER,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "userId" TEXT,
    "anonymousId" TEXT,
    "locationNodeId" TEXT,
    "parkingClusterId" TEXT,
    "eventId" TEXT,
    "searchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,

    CONSTRAINT "SearchLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" BIGSERIAL NOT NULL,
    "recommendationType" "RecommendationType" NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "confidenceScore" INTEGER NOT NULL DEFAULT 50,
    "rankPosition" INTEGER,
    "explanation" TEXT,
    "interaction" "RecommendationInteraction",
    "userId" TEXT,
    "anonymousId" TEXT,
    "parkingClusterId" TEXT NOT NULL,
    "eventId" TEXT,
    "searchLogId" BIGINT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" BIGSERIAL NOT NULL,
    "action" "AuditAction" NOT NULL,
    "userId" TEXT NOT NULL,
    "entityType" "AuditEntityType" NOT NULL,
    "entityId" TEXT NOT NULL,
    "oldValues" JSONB,
    "newValues" JSONB,
    "reason" TEXT,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LocationNode_slug_key" ON "LocationNode"("slug");

-- CreateIndex
CREATE INDEX "LocationNode_parentId_idx" ON "LocationNode"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "DataSource_sourceName_key" ON "DataSource"("sourceName");

-- CreateIndex
CREATE INDEX "DataSource_sourceType_idx" ON "DataSource"("sourceType");

-- CreateIndex
CREATE UNIQUE INDEX "User_authProviderId_key" ON "User"("authProviderId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE UNIQUE INDEX "ParkingCluster_slug_key" ON "ParkingCluster"("slug");

-- CreateIndex
CREATE INDEX "ParkingCluster_locationNodeId_idx" ON "ParkingCluster"("locationNodeId");

-- CreateIndex
CREATE INDEX "ParkingCluster_clusterType_idx" ON "ParkingCluster"("clusterType");

-- CreateIndex
CREATE INDEX "ParkingCluster_verificationStatus_idx" ON "ParkingCluster"("verificationStatus");

-- CreateIndex
CREATE INDEX "ParkingSpot_clusterId_idx" ON "ParkingSpot"("clusterId");

-- CreateIndex
CREATE UNIQUE INDEX "ParkingSpot_clusterId_spotIdentifier_key" ON "ParkingSpot"("clusterId", "spotIdentifier");

-- CreateIndex
CREATE INDEX "ParkingRate_clusterId_idx" ON "ParkingRate"("clusterId");

-- CreateIndex
CREATE INDEX "AvailabilityRecord_clusterId_recordedAt_idx" ON "AvailabilityRecord"("clusterId", "recordedAt" DESC);

-- CreateIndex
CREATE INDEX "AvailabilityRecord_dataSourceId_idx" ON "AvailabilityRecord"("dataSourceId");

-- CreateIndex
CREATE INDEX "AvailabilityRecord_recordedAt_idx" ON "AvailabilityRecord"("recordedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Event_slug_key" ON "Event"("slug");

-- CreateIndex
CREATE INDEX "Event_locationNodeId_idx" ON "Event"("locationNodeId");

-- CreateIndex
CREATE INDEX "Event_parkingClusterId_idx" ON "Event"("parkingClusterId");

-- CreateIndex
CREATE INDEX "Event_startTime_endTime_idx" ON "Event"("startTime", "endTime");

-- CreateIndex
CREATE INDEX "Event_eventType_idx" ON "Event"("eventType");

-- CreateIndex
CREATE INDEX "Event_verificationStatus_idx" ON "Event"("verificationStatus");

-- CreateIndex
CREATE INDEX "SearchLog_searchedAt_idx" ON "SearchLog"("searchedAt");

-- CreateIndex
CREATE INDEX "SearchLog_userId_idx" ON "SearchLog"("userId");

-- CreateIndex
CREATE INDEX "SearchLog_anonymousId_idx" ON "SearchLog"("anonymousId");

-- CreateIndex
CREATE INDEX "SearchLog_locationNodeId_idx" ON "SearchLog"("locationNodeId");

-- CreateIndex
CREATE INDEX "SearchLog_parkingClusterId_idx" ON "SearchLog"("parkingClusterId");

-- CreateIndex
CREATE INDEX "SearchLog_eventId_idx" ON "SearchLog"("eventId");

-- CreateIndex
CREATE INDEX "SearchLog_searchType_searchedAt_idx" ON "SearchLog"("searchType", "searchedAt");

-- CreateIndex
CREATE INDEX "Recommendation_createdAt_idx" ON "Recommendation"("createdAt");

-- CreateIndex
CREATE INDEX "Recommendation_userId_idx" ON "Recommendation"("userId");

-- CreateIndex
CREATE INDEX "Recommendation_anonymousId_idx" ON "Recommendation"("anonymousId");

-- CreateIndex
CREATE INDEX "Recommendation_parkingClusterId_idx" ON "Recommendation"("parkingClusterId");

-- CreateIndex
CREATE INDEX "Recommendation_eventId_idx" ON "Recommendation"("eventId");

-- CreateIndex
CREATE INDEX "Recommendation_searchLogId_idx" ON "Recommendation"("searchLogId");

-- CreateIndex
CREATE INDEX "AuditLog_entityType_entityId_idx" ON "AuditLog"("entityType", "entityId");

-- CreateIndex
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog"("userId");

-- CreateIndex
CREATE INDEX "AuditLog_createdAt_idx" ON "AuditLog"("createdAt");

-- AddForeignKey
ALTER TABLE "LocationNode" ADD CONSTRAINT "LocationNode_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "LocationNode"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParkingCluster" ADD CONSTRAINT "ParkingCluster_locationNodeId_fkey" FOREIGN KEY ("locationNodeId") REFERENCES "LocationNode"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParkingSpot" ADD CONSTRAINT "ParkingSpot_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "ParkingCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParkingRate" ADD CONSTRAINT "ParkingRate_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "ParkingCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParkingRate" ADD CONSTRAINT "ParkingRate_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "DataSource"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvailabilityRecord" ADD CONSTRAINT "AvailabilityRecord_clusterId_fkey" FOREIGN KEY ("clusterId") REFERENCES "ParkingCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvailabilityRecord" ADD CONSTRAINT "AvailabilityRecord_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "DataSource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_locationNodeId_fkey" FOREIGN KEY ("locationNodeId") REFERENCES "LocationNode"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_parkingClusterId_fkey" FOREIGN KEY ("parkingClusterId") REFERENCES "ParkingCluster"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "DataSource"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchLog" ADD CONSTRAINT "SearchLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchLog" ADD CONSTRAINT "SearchLog_locationNodeId_fkey" FOREIGN KEY ("locationNodeId") REFERENCES "LocationNode"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchLog" ADD CONSTRAINT "SearchLog_parkingClusterId_fkey" FOREIGN KEY ("parkingClusterId") REFERENCES "ParkingCluster"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchLog" ADD CONSTRAINT "SearchLog_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_parkingClusterId_fkey" FOREIGN KEY ("parkingClusterId") REFERENCES "ParkingCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_searchLogId_fkey" FOREIGN KEY ("searchLogId") REFERENCES "SearchLog"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Spatial Indexes
CREATE INDEX locationnode_geom_idx ON "LocationNode" USING GIST(geom);
CREATE INDEX locationnode_boundary_idx ON "LocationNode" USING GIST(boundary);

CREATE INDEX parkingcluster_geom_idx ON "ParkingCluster" USING GIST(geom);
CREATE INDEX parkingcluster_boundary_idx ON "ParkingCluster" USING GIST(boundary);

CREATE INDEX parkingspot_geom_idx ON "ParkingSpot" USING GIST(geom);

CREATE INDEX event_geom_idx ON "Event" USING GIST(geom);
CREATE INDEX event_boundary_idx ON "Event" USING GIST(boundary);

-- Data Integrity Constraints
ALTER TABLE "SearchLog"
ADD CONSTRAINT chk_search_identity
CHECK ("userId" IS NOT NULL OR "anonymousId" IS NOT NULL);

ALTER TABLE "Event"
ADD CONSTRAINT chk_event_anchor
CHECK (
  "locationNodeId" IS NOT NULL
  OR
  "parkingClusterId" IS NOT NULL
);

ALTER TABLE "Event"
ADD CONSTRAINT chk_event_time
CHECK ("endTime" > "startTime");

ALTER TABLE "Recommendation"
ADD CONSTRAINT chk_recommendation_score
CHECK (score >= 0.0 AND score <= 1.0);

ALTER TABLE "AvailabilityRecord"
ADD CONSTRAINT chk_avail_conf
CHECK ("confidenceScore" >= 0 AND "confidenceScore" <= 100);

ALTER TABLE "Recommendation"
ADD CONSTRAINT chk_rec_conf
CHECK ("confidenceScore" >= 0 AND "confidenceScore" <= 100);

ALTER TABLE "DataSource"
ADD CONSTRAINT chk_source_rel
CHECK ("reliabilityScore" >= 0 AND "reliabilityScore" <= 100);

ALTER TABLE "AvailabilityRecord"
ADD CONSTRAINT chk_occupancy
CHECK ("occupancyPercentage" >= 0);
