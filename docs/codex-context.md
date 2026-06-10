# ParkWise - Codex Context

## Project Overview

ParkWise is a hyperlocal parking intelligence platform focused on Mumbai Metropolitan Region (MMR).

The system helps users determine:

* Where parking is available
* Expected occupancy
* Pricing
* Safety
* Walking distance
* Whether to drive, leave earlier, leave later, or use public transport

Users can search by:

* Area
* Street
* Landmark
* Address
* Dropped map pin

---

## Tech Stack

Backend:

* NestJS
* TypeScript
* Prisma
* PostgreSQL
* PostGIS
* Supabase

Frontend:

* React
* TypeScript

---

## Database Status

Schema v1.0 is frozen.

Core tables:

* location_nodes
* parking_clusters
* parking_spots
* parking_rates
* availability_records
* traffic_signals
* events
* users
* user_reports
* data_sources
* search_logs
* recommendations
* audit_logs

Do not redesign these relationships.

New features should be implemented through additional tables rather than modifying core relationships.

---

## Current Development Stage

Completed:

* GitHub setup
* NestJS setup
* Prisma setup
* Supabase setup
* PostgreSQL connection
* Schema v1.0 design

Next Task:
Implement Prisma models beginning with LocationNode.

---

## Architecture Rules

1. No redesign of frozen schema.
2. Use PostGIS for geospatial data.
3. Use Prisma for ORM.
4. Use migrations for all schema changes.
5. Keep modules separated:

   * location
   * parking
   * reports
   * recommendations
   * data-ingestion
6. Design for scalability across multiple cities.

---

## Long-Term Vision

ParkWise should evolve into:

* Parking discovery platform
* Parking prediction platform
* Urban mobility intelligence platform
* Smart city analytics platform
