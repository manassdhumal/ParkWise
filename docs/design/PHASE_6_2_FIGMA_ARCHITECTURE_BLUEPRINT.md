# Phase 6.2: ParkWise Figma Architecture Blueprint

## 1. Complete Figma Page Structure

To maintain a scalable, professional file setup for a Senior Product Designer, the Figma file must use the following strict page hierarchy:

* **00 ⚡️ Project Overview**: Cover image, Readme, Jira links, and changelog.
* **01 🎨 Foundations**: Design Tokens (Color, Typography, Elevation, Spacing).
* **02 🧩 Components**: Master components and variants (Buttons, Cards, Inputs, Modals).
* **03 🗺️ Map Cartography**: Static screenshots of the 3D Mapbox/Tesla map styles to be used as backgrounds.
* **04 📱 Mobile Flows**: Primary product screens structured by user journey.
* **05 💻 Web/Desktop Dashboard**: Split-pane layouts for the desktop counterpart.
* **06 🎬 Motion Library**: Animation sequence frames (e.g., Logo -> Intelligence Animation -> Mumbai).
* **07 🧪 Interactive Prototypes**: Wired screens for user testing.
* **08 🏗️ Developer Handoff**: Annotation layer, exact token mappings, and Framer Motion specs.

---

## 2. Design Token System

### Colors (Dark-First Tesla Aesthetic)
* `color-bg-base`: `#0A0A0E` (Deep void black)
* `color-surface-glass`: `rgba(20, 22, 28, 0.65)` (Used with 24px background blur)
* `color-border-glass`: `rgba(255, 255, 255, 0.08)`
* `color-accent-primary`: `#00E5FF` (Electric Cyan - destination beacons, routing lines)
* `color-accent-success`: `#00FFA3` (Neon Mint - high availability, low friction)
* `color-accent-warning`: `#FFB020` (Amber - medium demand)
* `color-accent-danger`: `#FF2A55` (Neon Crimson - full lots, severe friction)
* `color-text-primary`: `#FFFFFF`
* `color-text-secondary`: `#8A8F98`

### Typography
* **Family Primary**: `Inter` (Sans-serif, clean geometry for UI)
* **Family Numerics**: `JetBrains Mono` (Used strictly for Prices, Probabilities, Distances)
* `font-display`: 32px, Bold, -2% tracking
* `font-title`: 20px, SemiBold
* `font-body`: 16px, Medium
* `font-data`: 14px, JetBrains Mono, Medium

### Elevation & Effects
* `shadow-glow-cyan`: `0px 8px 32px rgba(0, 229, 255, 0.15)`
* `blur-surface`: `backdrop-filter: blur(24px)`

---

## 3. Component Inventory

* **Cards**:
  * `Card/HeroIntelligence`: Displays Parking Success Probability (Gauge), Expected Time (Metrics), Demand Level (Chip).
  * `Card/Recommendation`: Horizontal scrollable item containing Availability, Distance, Price, and Reliability scores.
  * `Card/EmptyState`: "No parking found nearby" text with a distressed/ghosted icon.
* **Map Elements**:
  * `Marker/DestinationBeacon`: Pulsing Cyan beacon.
  * `Marker/Parking`: Standard marker (Mint/Amber/Crimson based on availability).
  * `Overlay/TrafficHeatmap`: Semi-transparent gradient meshes for demand visualization.
* **Controls**:
  * `Input/Search`: Floating pill, placeholder "Where are you headed?".
  * `Button/Primary`: Large, neon border, glowing text. "Navigate".
  * `Button/Fab`: Map controls (Location, Layer Toggle).

---

## 4. Responsive Layout Guidelines

### Mobile Layout
* **Immersive Canvas**: The map occupies 100% of the viewport. No solid top/bottom nav bars.
* **Floating UI**: Search bar floats at the top. Intelligence/Recommendation cards act as Bottom Sheets (expandable from 25% -> 50% -> 90% screen height).

### Desktop/Web Dashboard Layout
* **Split Pane**: 
  * Left 30%: Fixed dark panel containing Search, Hero Intelligence Card, and vertical list of Recommendations.
  * Right 70%: Massive 3D immersive map experience.

---

## 5. Motion Specifications

Using Framer Motion/Reanimated principles:
* **Bottom Sheet Springs**: `type: "spring", stiffness: 350, damping: 30, mass: 0.8`. Ensures a snappy, physical bounce.
* **Data Number Tickers**: When loading the Hero Intelligence Card, probabilities (e.g., `85%`) tick up rapidly from 0.
* **Pulse Animations**: The destination beacon scales infinitely: `scale: [1, 1.2, 1], opacity: [0.8, 0, 0.8]` over 2000ms.

---

## 6. Map Interaction Specifications

* **Tesla-Level 3D Map**: Mapbox GL JS with extruded 3D buildings (dark grey), minimal POI labels, emphasizing road networks.
* **Camera Fly-To**: Upon search, camera flies to destination, zooms to `level 16`, and pitches to `60 degrees` to show 3D buildings.
* **Demand Heatmap Layer**: A dynamic raster/hexagon layer visualizing local parking stress.
* **Routing**: Curved, glowing cyan lines drawn over the 3D terrain leading to the parking spot.

---

## 7. Screen-by-Screen Breakdown

1. **SPLASH**: ParkWise Logo centers. Map hex-grid loads staggeredly (City Intelligence Animation). Fades into Mumbai Map.
2. **HOME**: Immersive map. Floating "Where are you headed?" search bar. User location glows.
3. **SEARCH**: Map blurs aggressively. Recent searches and predicted POIs drop down.
4. **INTELLIGENCE SUMMARY**: Destination beacon drops. Camera tilts 60°. Hero Intelligence Card slides up showing Friction & Probability.
5. **RECOMMENDATIONS**: Below the Hero Card, a horizontal carousel of Parking Cards appears.
   * Priority rendering: Availability > Distance > Price > Reliability.
6. **DETAIL**: User taps a recommendation. Sheet expands. Shows walking route from parking to destination.
7. **NAVIGATE**: Tapping "Navigate" transitions into an embedded Google Maps turn-by-turn dark-mode experience.

---

## 8. User Flow Architecture

`App Launch` -> `Splash Anim` -> `Home Map View`
`Tap Search` -> `Search State (Blurred)` -> `Type Destination`
`Select Destination` -> `Camera Fly-To & Pitch 60°` -> `Load Intelligence Data`
`Display Hero Card (Friction)` -> `Show Recommendation Carousel`
`Swipe Carousel` -> `Sync Map Markers & Routes`
`Tap Parking Spot` -> `Open Detail Sheet`
`Tap Navigate` -> `Embedded Google Maps Routing`

---

## 9. Prototype Interaction Map

* **Trigger**: Tap "Where are you headed?" -> **Action**: Map Blur + Keyboard Focus.
* **Trigger**: Select "Bandra Kurla Complex" -> **Action**: 1200ms ease-in-out camera fly-to, tilt 60°.
* **Trigger**: Swipe Recommendation Carousel -> **Action**: Camera pans slightly to center the active parking marker. Route line re-draws dynamically.
* **Trigger**: Tap "Navigate" -> **Action**: UI elements fade out, embedded Google Maps navigation layer fades in.

---

## 10. Handoff Specifications for Implementation

* **Platform Assumptions**: React Native (Expo) for Mobile, Next.js for Web.
* **Map Engine**: Mapbox GL JS/React Native Maps (with custom style URL for Tesla 3D mode).
* **Navigation Overlay**: `@react-native-mapbox-gl/maps` or embedded Google Maps intents.
* **Animation Library**: `react-native-reanimated` for native fluid 60FPS gestures.
* **Glassmorphism**: Use `@react-native-community/blur` for native blurs matching the Figma `backdrop-filter`.
