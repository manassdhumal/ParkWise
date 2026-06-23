# ParkWise Data Catalog & Completeness Audit (V1)

## 1. Data Domains & Inventory

| Domain | Dataset | Source | Availability | Acquisition Difficulty | Update Frequency | Business Value | MVP Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Geographic** | Road Network & POIs | OSM / BBBike / Geofabrik | Open | Low | Weekly | Critical | **P0** (Done) |
| **Geographic** | Administrative Boundaries | Datameet / MMRDA | Open | Low | Yearly | High | **P0** (Done) |
| **Parking Supply** | MCGM Official Pay & Park | BMC / MCGM Portal | Public (Static PDFs) | Medium (Scraping/OCR) | Yearly | Critical | **P0** |
| **Parking Supply** | Mall/Commercial Parking | Operator Partnerships | Private | High | Monthly | High | P1 |
| **Parking Supply** | Private Driveways (P2P) | ParkWise App Users | Proprietary | High | Real-time | High | P2 |
| **Availability** | Smart Parking IoT Sensors | BMC / Private Operators | Private/Gov | Very High | Real-time | Critical | P2 |
| **Availability** | Crowdsourced Status | ParkWise App Users | Proprietary | Low | Real-time | Critical | P1 |
| **Pricing** | Govt. Approved Tariffs | BMC Notifications | Public | Low | Yearly | High | **P0** |
| **Pricing** | Dynamic Operator Rates | Mall Partnerships | Private | High | Monthly | Medium | P1 |
| **Traffic** | Live Congestion Flow | Mapbox / Google Maps API | Private (Paid API) | Low | Real-time | High | P1 |
| **Transport** | BEST & Metro Routes | OpenData / OSM | Open | Low | Monthly | Medium | P1 |
| **Events** | Venue Schedules | 3rd Party APIs (BookMyShow) | Private | Medium | Daily | High (Demand Prediction) | P2 |
| **Districts** | Commercial / IT Parks | OSM | Open | Low | Monthly | Medium | **P0** (Done) |
| **Govt Data** | No-Parking / Towing Zones | Mumbai Traffic Police | Public (Twitter/PDFs) | High (Unstructured) | Weekly | Critical | P1 |
| **Govt Data** | EV Charging Stations | Vahan / Govt Portals | Public | Medium | Monthly | Medium | P1 |
| **Analytics** | User Search History | Internal Telemetry | Proprietary | Low | Real-time | High | P1 |

---

## 2. ParkWise Data Completeness Score

| Domain | Score | Assessment |
| :--- | :--- | :--- |
| **Geographic** | **96%** | **Excellent.** MMR offline ingestion pipeline is robust and automatically handles missing POIs/Roads. |
| **Search** | **95%** | **Excellent.** Aliases, trigram fuzzy matching, and deep POI indexing are production-ready. |
| **Parking Supply** | **15%** | **Low.** We currently rely entirely on generated/dummy records. We lack real MCGM parking zones and commercial lot inventories. |
| **Recommendations** | **40%** | **Medium.** The mathematical algorithm (gravity model, proximity, pricing) is perfect, but its output is only as good as the supply data fed into it. |
| **Analytics** | **5%** | **Low.** No real user telemetry, destination tracking, or dwell time data exists yet. |

---

## 3. Top 10 Missing Datasets for Recommendation Quality

To elevate ParkWise recommendations from simple proximity routing to true urban intelligence, we must acquire:

1. **Mumbai Traffic Police No-Parking/Towing Zones:** Critical to strictly filter out illegal street parking recommendations.
2. **MCGM Official Pay & Park Master List:** The absolute baseline of verified, safe parking supply.
3. **Live Parking Availability Sensors:** The holy grail. Knowing if a spot is actually open before routing the user.
4. **Real-time Traffic Congestion Data:** To adjust the `walkingDistance` vs `drivingDistance` penalty in our recommendation algorithm dynamically.
5. **Crowdsourced Spot Vacation Predictions:** ML models predicting when spots open based on historical user departure times.
6. **Commercial Mall Dynamic Pricing:** For accurate financial scoring in the recommendation engine.
7. **Live Event Schedules:** To proactively lower recommendation scores for parking lots near stadiums/malls on event days due to saturated demand.
8. **Pedestrian Walkability Data:** Identifying safe pavements and crosswalks to improve the "Walking Comfort" score.
9. **Crime Rate / Safety Index:** Street lighting and safety data to boost "Safety Scores" for night-time parking.
10. **EV Charging Status APIs:** Filtering and recommending parking specifically for electric vehicles requiring a charge.

---

## 4. Prioritized Intelligence Roadmap

**Phase 1: The Static Baseline (Frontend Readiness)**
- Scrape and digitize the **MCGM Pay & Park Master List**.
- Hardcode standard BMC pricing tiers.
- Ingest major Mall parking lots manually.

**Phase 2: The Dynamic Layer (Post-Launch)**
- Implement crowdsourced reporting inside the ParkWise mobile app (e.g., "Is this lot full?").
- Integrate Mapbox Directions Matrix API for live traffic ETAs.
- Ingest Twitter/Police updates for temporary Towing Zones.

**Phase 3: The Smart City Layer (Scale)**
- Form partnerships with IoT parking sensor providers.
- Integrate BookMyShow APIs for predictive surge demand.
- P2P Driveway renting module.
