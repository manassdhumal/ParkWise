# ParkWise Design System & Figma Architecture (V1)

## 1. Core Product Philosophy
ParkWise is a **City Intelligence Platform**, not just a parking utility. Parking is framed as a consequence of understanding urban dynamics. 

**Design Tenets:**
- **Tesla-Inspired Aesthetic:** Sleek, minimal, data-dense, and highly responsive.
- **Dark-First:** A premium, immersive dark mode experience that makes neon intelligence data "pop."
- **Map-Centric:** The map is the canvas; the UI is merely a glass lens floating above it.
- **Intelligence Before Routing:** Users are shown the "friction" of their destination before they are ever shown a parking spot.

---

## 2. Complete Design System

### 2.1 Color Palette
- **Background (Base):** `#0A0A0C` (Deep void black)
- **Surface (Elevated):** `#141518` (Dark carbon)
- **Primary Accent (Intelligence):** `#00F0FF` (Electric Cyan - used for active states, routing, and selection)
- **Secondary Accent (Safe/Available):** `#00FFA3` (Neon Mint - used for high availability and low friction)
- **Warning (High Friction/Full):** `#FF2A55` (Neon Crimson - used for towing zones, full lots, heavy traffic)
- **Text Primary:** `#FFFFFF` (Pure White)
- **Text Secondary:** `#8A8F98` (Slate Gray)

### 2.2 Typography Hierarchy
**Font Family:** `Inter` (Sans-serif) combined with `JetBrains Mono` for live numerical data (prices, distances, ETAs).
- **H1 (Display):** 32px / Bold / -2% Tracking (Destination Names)
- **H2 (Section):** 20px / SemiBold (Sheet Titles, Intelligence Summaries)
- **Body (Primary):** 16px / Medium (Address, Descriptions)
- **Caption (Data):** 12px / JetBrains Mono / Regular (Distances, Prices, Scores)

### 2.3 Spacing & Elevation System
- **Grid:** Strict 8px grid system (4px for micro-spacing).
- **Glassmorphism Rules:** Instead of solid backgrounds, UI panels use `background: rgba(20, 21, 24, 0.65)` with a `backdrop-filter: blur(24px)`.
- **Elevation (Borders):** Depth is achieved using 1px borders of `rgba(255, 255, 255, 0.08)` and soft, large-spread shadows (`box-shadow: 0px 32px 64px rgba(0,0,0,0.4)`).

---

## 3. Figma Project Structure

To maintain a scalable and modular design environment, the Figma file must be structured into the following pages:

1. **Cover & Readme:** Project status, links, and changelog.
2. **Foundations:** Color tokens, typography styles, shadows, blur effects, and grid rules.
3. **Map Styles:** Screenshots and Mapbox Studio references for the 3D dark map aesthetic.
4. **Components (Local Design System):**
   - Buttons & Controls
   - Glass Panels & Bottom Sheets
   - Search Bars & Input Fields
   - Map Markers (Available, Full, Selected, Destination)
   - Intelligence Cards
5. **Patterns:** Reusable combinations (e.g., The Search Header, The Recommendation Carousel).
6. **Screens (Flows):** The actual user journeys.
7. **Prototypes:** Interactive wired flows demonstrating the Framer Motion physics.

---

## 4. Core Screens

### 4.1 City Home
- **Visuals:** Immersive 3D map. No bottom nav bar.
- **UI Overlay:** A single, floating glassmorphic search bar at the top with a subtle glowing border. A minimal horizontal scroll of "Quick Pills" (e.g., "Work", "Airport", "Bandra Kurla Complex").

### 4.2 Search Experience
- **Transition:** Upon tapping search, the map blurs heavily (`blur(40px)`). The search bar expands.
- **Content:** Autocomplete results appear instantly, prefixed by intuitive icons (🏥 Hospital, 🛍️ Mall, 🏢 IT Park).

### 4.3 City Intelligence Summary (Pre-Recommendation)
- **Context:** Shown immediately after selecting a destination.
- **UI:** A half-screen bottom sheet.
- **Data Points:**
  - Destination Friction Score (0-100 gauge).
  - Walkability grade.
  - Historical demand graph (sparkline) for the current hour.
  - "Analyzing supply..." loading skeleton.

### 4.4 Parking Recommendations
- **Visuals:** Map camera flies to the destination and tilts to 60°.
- **UI Overlay:** A horizontal carousel of parking cards at the bottom of the screen.
- **Map Interaction:** As the user swipes through the carousel, the corresponding map marker glows and pulses, and a curved route line animates from the parking spot to the final destination.

### 4.5 Parking Detail
- **Context:** When a user taps a recommendation card.
- **UI:** Bottom sheet expands to 85% height.
- **Data:** Exact walking path preview, pricing breakdown table, live availability probability, and a large, electric cyan "Navigate" button.

---

## 5. Map Experience

- **Tesla-Inspired Styling:** The map must feel like a tactical HUD. Roads are deep charcoal; buildings are extruded in 3D (pitch: 60°) with semi-transparent dark gray faces and subtle glowing edges.
- **Traffic Visualization:** Avoid standard red/yellow/green lines. Use subtle glowing particle trails along major arteries to indicate flow.
- **City Health Layer:** Hexagonal heatmaps or glowing auras around major hubs indicating current parking demand (Blue = Empty, Red = Saturated).
- **Weather/Time Layer:** The map ambient lighting matches real-world sunset/sunrise and weather conditions (e.g., darker/rainy tint if it's currently raining in Mumbai).

---

## 6. Motion System (Framer Motion Specs)

All UI interactions must feel physical, resilient, and instantly responsive, avoiding linear CSS transitions.

- **Spring Physics (Bottom Sheets & Modals):**
  - `type: "spring"`
  - `stiffness: 350`
  - `damping: 30`
  - `mass: 0.8`
- **Transitions (Fades & Color changes):**
  - `ease: [0.25, 0.1, 0.25, 1]` (Cubic Bezier)
  - `duration: 0.25s`
- **Map Camera Fly-To:**
  - Easing curve: `ease-in-out`
  - Duration: `1200ms`
  - Sequence: Zoom out slightly -> Pan -> Zoom in -> Tilt to 60°.
- **Microinteractions:**
  - Tapping a button scales it to `0.97` with a rapid spring recovery.
  - Searching triggers a subtle staggered fade-up of list items (`staggerChildren: 0.05`).
