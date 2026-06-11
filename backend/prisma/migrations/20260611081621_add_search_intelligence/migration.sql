-- Enable pg_trgm extension
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create indexes on PointOfInterest
CREATE INDEX IF NOT EXISTS "PointOfInterest_name_trgm_idx" ON "PointOfInterest" USING GIN ("name" gin_trgm_ops);
CREATE INDEX IF NOT EXISTS "PointOfInterest_aliases_gin_idx" ON "PointOfInterest" USING GIN ("aliases");

-- Create index on LocationNode
CREATE INDEX IF NOT EXISTS "LocationNode_name_trgm_idx" ON "LocationNode" USING GIN ("name" gin_trgm_ops);

-- Create Materialized View
CREATE MATERIALIZED VIEW "SearchEntity_MV" AS
SELECT
  'LOCATION' AS entity_type,
  id AS entity_id,
  name,
  "searchKeywords" AS aliases,
  50 AS relevance_score
FROM "LocationNode"
UNION ALL
SELECT
  'POI' AS entity_type,
  id::text AS entity_id,
  name,
  aliases,
  "parkingRelevanceScore" AS relevance_score
FROM "PointOfInterest";

-- Create indexes on Materialized View
CREATE UNIQUE INDEX "SearchEntity_MV_unique_idx" ON "SearchEntity_MV" (entity_type, entity_id);
CREATE INDEX "SearchEntity_MV_name_trgm_idx" ON "SearchEntity_MV" USING GIN (name gin_trgm_ops);
CREATE INDEX "SearchEntity_MV_aliases_gin_idx" ON "SearchEntity_MV" USING GIN (aliases);
