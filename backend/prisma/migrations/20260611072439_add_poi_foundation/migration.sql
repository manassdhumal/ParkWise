-- CreateEnum
CREATE TYPE "POICategory" AS ENUM ('TRANSPORT', 'RETAIL', 'BUSINESS', 'HEALTHCARE', 'EDUCATION', 'TOURISM', 'SPORTS', 'GOVERNMENT', 'RELIGIOUS', 'HOSPITALITY', 'INFRASTRUCTURE');


-- CreateTable
CREATE TABLE "PointOfInterest" (
    "id" BIGSERIAL NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "aliases" TEXT[],
    "category" "POICategory" NOT NULL,
    "type" VARCHAR(100) NOT NULL,
    "latitude" DECIMAL(10,7) NOT NULL,
    "longitude" DECIMAL(10,7) NOT NULL,
    "geom" geography(Geometry, 4326),
    "locationNodeId" TEXT NOT NULL,
    "parkingRelevanceScore" SMALLINT NOT NULL DEFAULT 50,
    "searchVolume" BIGINT NOT NULL DEFAULT 0,
    "dataSourceId" TEXT NOT NULL,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PointOfInterest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "POIParkingAssociation" (
    "id" BIGSERIAL NOT NULL,
    "pointOfInterestId" BIGINT NOT NULL,
    "parkingClusterId" TEXT NOT NULL,
    "walkingDistanceMeters" INTEGER NOT NULL,
    "walkingDurationSeconds" INTEGER NOT NULL,
    "associationScore" DOUBLE PRECISION NOT NULL,
    "isDynamicFallback" BOOLEAN NOT NULL DEFAULT false,
    "lastComputedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "POIParkingAssociation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PointOfInterest_slug_key" ON "PointOfInterest"("slug");

-- CreateIndex
CREATE INDEX "PointOfInterest_name_idx" ON "PointOfInterest"("name");

-- CreateIndex
CREATE INDEX "PointOfInterest_category_parkingRelevanceScore_idx" ON "PointOfInterest"("category", "parkingRelevanceScore" DESC);

-- CreateIndex
CREATE INDEX "PointOfInterest_locationNodeId_idx" ON "PointOfInterest"("locationNodeId");

-- CreateIndex
CREATE INDEX "POIParkingAssociation_pointOfInterestId_associationScore_idx" ON "POIParkingAssociation"("pointOfInterestId", "associationScore" DESC);

-- CreateIndex
CREATE INDEX "POIParkingAssociation_lastComputedAt_idx" ON "POIParkingAssociation"("lastComputedAt");

-- CreateIndex
CREATE UNIQUE INDEX "POIParkingAssociation_pointOfInterestId_parkingClusterId_key" ON "POIParkingAssociation"("pointOfInterestId", "parkingClusterId");

-- AddForeignKey
ALTER TABLE "PointOfInterest" ADD CONSTRAINT "PointOfInterest_locationNodeId_fkey" FOREIGN KEY ("locationNodeId") REFERENCES "LocationNode"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PointOfInterest" ADD CONSTRAINT "PointOfInterest_dataSourceId_fkey" FOREIGN KEY ("dataSourceId") REFERENCES "DataSource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "POIParkingAssociation" ADD CONSTRAINT "POIParkingAssociation_pointOfInterestId_fkey" FOREIGN KEY ("pointOfInterestId") REFERENCES "PointOfInterest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "POIParkingAssociation" ADD CONSTRAINT "POIParkingAssociation_parkingClusterId_fkey" FOREIGN KEY ("parkingClusterId") REFERENCES "ParkingCluster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Create spatial index for PointOfInterest geom column
CREATE INDEX "PointOfInterest_geom_idx" ON "PointOfInterest" USING GIST ("geom");
