# PARKWISE_FRONTEND_EXPERIENCE_BLUEPRINT_V1

## 1. Backend Capability Analysis & Frontend Mapping
The backend APIs offer advanced geospatial matching and ranking. The frontend must elegantly surface these layers without overwhelming the user.

- **Geographic Hierarchy & POI Search (`SearchEntity_MV`)**: Super-fast fuzzy text matching enables a highly responsive "predictive search" bar that updates on every keystroke.
- **Location Resolution (`resolve`)**: Allows the frontend to instantly fly the camera to the destination coordinates once an autocomplete result is tapped.
- **Recommendation Engine (`search`)**: Provides pre-ranked parking clusters with explicit heuristics (e.g., "Nearby verified parking with high availability"). The frontend can map these as glowing POIs around the destination, utilizing the provided exact coordinates and confidence scores.
- **Availability Records**: The boolean/percentage data allows color-coding markers (Green for Available, Red for Full, Yellow for High Occupancy).
- **Search Analytics**: Backend tracking ensures we capture failed searches implicitly; the frontend only needs to guarantee the `userId`/`anonymousId` token headers are present.

---

## 2. Minimum Viable Product (MVP) Screen Inventory

| Screen | Primary Purpose | Key Elements |
| :--- | :--- | :--- |
| **1. Landing / Map Home** | Initial orientation and primary CTA. | Immersive 3D map viewport, floating search bar, "Locate Me" FAB (Floating Action Button), contextual nearby hotspots. |
| **2. Search Experience** | Predictive text input. | Full-screen overlay on mobile, dropdown on desktop. Shows recent searches and fuzzy matching results with category icons (POI vs Location). |
| **3. Destination Detail** | Resolving the intent. | Bottom sheet drawer showing destination metadata (e.g. "Airport T2"), camera flies to destination, glowing radius circle indicating search scope. |
| **4. Recommendation Results** | Visualizing options. | Interactive map markers clustered around the destination. A horizontally scrolling "Carousel" of cards synced to the map markers. |
| **5. Parking Detail** | Decision making. | Expanded bottom sheet. Shows exact walking distance, pricing tiers, live availability gauge, reliability badge, and "Navigate" primary CTA. |
| **6. Favorites & Profile** | Personalization. | Drawer/Sidebar. List of saved home/work locations, previous parking receipts. |
| **7. Empty States** | Graceful degradation. | "No Parking Found" illustration, CTA to expand search radius or suggest a new parking location. |
| **8. Error States** | Network/Location recovery. | Offline indicator, "Location Services Disabled" modal with direct link to OS settings. |

---

## 3. Core User Journey Flow
The user journey is built around progressive disclosure and map-centric navigation.

```mermaid
graph TD
    A[Launch App: 3D Map View] --> B[Tap Search Bar]
    B --> C[Type Destination: Autocomplete hits /api/v1/search/autocomplete]
    C --> D[Select Result: Resolves via /api/v1/search/resolve]
    D --> E[Map flies to Destination, Radius expands]
    E --> F[Fetch via /api/v1/recommendations/search]
    F --> G[Map populates with 3D Pins & Carousel appears]
    G --> H[Swipe Carousel / Tap Pin to focus]
    H --> I[Tap 'Navigate']
    I --> J[Handoff to Google Maps / Apple Maps]
```

---

## 4. Information & Navigation Architecture

### Information Hierarchy (Z-Index Strategy)
1. **Z=0**: The Map Layer (The world, streets, base POIs).
2. **Z=1**: The Data Layer (Heatmaps, Radius Rings, Route Lines).
3. **Z=2**: The Marker Layer (Parking cluster pins, destination beacon).
4. **Z=3**: The UI Layer (Floating search bar, FABs, Navigation Rails).
5. **Z=4**: The Interaction Layer (Bottom Sheets, Modals, Autocomplete Dropdown).

### Layout Strategies
- **Mobile First**: Single viewport map. All interactions happen via a resilient Bottom Sheet (Half-screen for results, Full-screen for deep details) to allow thumb-friendly map panning.
- **Desktop**: Split-screen design. Left pane fixed for Search/List results (350px width), right pane full viewport for immersive Map interactions.

---

## 5. Advanced Visual Opportunities

> [!TIP]
> ParkWise should feel like a state-of-the-art navigation tool, heavily utilizing spatial design.

- **3D Maps & Building Extrusions**: Render 3D building outlines at high zoom levels so users can visually understand basement vs street parking entrances relative to their destination.
- **Live Availability Visualization**: Instead of static pins, use glowing, pulsating markers. A fast pulse indicates rapidly filling parking; solid green indicates high availability.
- **Interactive Parking Clusters**: When zooming out, parking spots merge into a single "Density Cluster". When zooming in, they spider out into individual parking bay lines.
- **Motion Design**: Smooth Bezier camera flights between the user's current location and the destination. Transition the bottom sheet with physics-based spring animations.

---

## 6. Technology Stack Recommendation

To achieve a 60fps, visually stunning, cross-platform geospatial experience, the following stack is recommended:

### Web & Progressive Web App (PWA) Route
- **Framework**: **Next.js (React)** or **Vite + React** (For high-performance SPA delivery).
- **Mapping Engine**: **Mapbox GL JS** (Provides unparalleled 3D terrain, building extrusions, and hardware-accelerated WebGL rendering).
- **Animation System**: **Framer Motion** (For fluid, spring-based UI transitions and bottom-sheet physics).
- **Data Fetching / State**: **TanStack Query** (React Query) for aggressive caching of recommendation results and predictive search deduping. Zustand for lightweight global state (e.g. selected marker).
- **UI Architecture**: **Tailwind CSS** + **Radix UI** (For unstyled, accessible primitives like Dialogs and Popovers).

### Mobile App Route (If native is prioritized)
- **Framework**: **React Native (Expo)**.
- **Mapping Engine**: **react-native-maps** (with Apple Maps / Google Maps under the hood) or **Mapbox RN SDK** for 3D parity.
- **Animation**: **Reanimated 3**.

*Verdict: For maximum reach and easiest API consumption validation, a Vite+React PWA using Mapbox GL JS is recommended for Phase 6.*
