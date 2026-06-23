# Phase 6.5: Pixel-Perfect Hero Screen Specifications

**Role Context:** Principal Product Designer (Tesla / Apple Vision Pro)
**Visual Language:** "Tactical Automotive" (Dark-first, high contrast, heavy frosted glass, spring physics)

---

## 1. Home Map Screen

- **Complete Visual Hierarchy:** 
  1. The Map Canvas (Pure black, charcoal roads, neon cyan user beacon)
  2. The Floating Search Pill
  3. Horizontal Quick Destination Pills
- **Exact Spacing System:** 
  - Search Pill: `top: env(safe-area-inset-top) + 16px`, `left: 16px`, `right: 16px`, `height: 56px`, `border-radius: 28px`.
  - Quick Pills: `top: 88px`, `left: 16px`, `gap: 12px`.
- **Component Arrangement:** Top-heavy floating UI, leaving the bottom 70% of the screen entirely empty for map exploration.
- **Typography Usage:** 
  - Search Placeholder: `Inter / 16px / Medium / #8A8F98`
- **Color Usage:** 
  - Pill Backgrounds: `rgba(20, 22, 28, 0.65)` with `backdrop-filter: blur(24px)`.
  - Borders: `1px solid rgba(255, 255, 255, 0.08)`.
- **Map Behavior:** Fixed at 0° pitch (overhead view). 
- **Motion Choreography:** Elements spring into place sequentially upon app load. 
- **Microinteractions:** Tapping the search bar instantly dims the map behind it using an animated `backdrop-blur(40px)`.

---

## 2. City Intelligence Summary

- **Complete Visual Hierarchy:** 
  1. Hero Intelligence Card (Detached Dashboard)
  2. Parking Confidence Score Gauge
  3. Destination Beacon
- **Exact Spacing System:** 
  - Detached Dashboard: `bottom: env(safe-area-inset-bottom) + 16px`, `width: calc(100vw - 32px)`, `border-radius: 24px`, `padding: 24px`.
- **Component Arrangement:** 
  - Top Left: Destination Name (`H1`).
  - Top Right: Trust Layer Badge (`[ESTIMATED]`).
  - Center: Large Circular Gauge representing the Confidence Score.
- **Typography Usage:** 
  - Gauge Number: `JetBrains Mono / 48px / Bold / #FFFFFF`.
  - Trust Layer: `JetBrains Mono / 10px / Bold / #FFB020` (Amber).
- **Color Usage:** Gauge arc is a glowing gradient from Crimson (`#FF2A55`) to Mint (`#00FFA3`), filled up to the score percentage.
- **Map Behavior:** Camera flies to the destination over `1200ms`, pitching aggressively to `60°` to reveal extruded 3D buildings. A sharp, angular Destination Beacon drops in.
- **Motion Choreography:** The Detached Dashboard springs up from the bottom (`stiffness: 350, damping: 25`). The gauge visually "revs" up from 0 to the target number.

---

## 3. Parking Recommendation Experience

- **Complete Visual Hierarchy:** 
  1. Active Angular Tech Pin (on map)
  2. Glowing cyan route line
  3. Horizontal Recommendation Carousel
- **Exact Spacing System:** 
  - Carousel Container: `bottom: 16px`.
  - Cards: `width: 85vw`, `height: 140px`, `margin-right: 16px`, `border-radius: 20px`, `padding: 16px`.
- **Component Arrangement:** Cards display Name, Distance, Price, and a small inline Confidence Score.
- **Typography Usage:** 
  - Price/ETA: `JetBrains Mono / 16px / SemiBold / #00E5FF`.
- **Color Usage:** Active card border glows `rgba(0, 229, 255, 0.5)`. 
- **Map Behavior:** As the user swipes the carousel, the map camera effortlessly pans to keep the new destination and parking spot framed. The previous route line dissolves, and the new one draws itself.
- **Microinteractions:** Haptic snap on every carousel swipe. The 3D map marker physically bounces when its corresponding card becomes active.

---

## 4. Parking Detail Screen

- **Complete Visual Hierarchy:** 
  1. Massive Electric Cyan `[NAVIGATE]` Button.
  2. Pricing Matrix.
  3. Walkability Map Snippet.
- **Exact Spacing System:** 
  - Sheet Height: `85vh` (stops just below the top safe area).
  - Navigate Button: `bottom: 24px`, `height: 64px`, `border-radius: 16px`, `width: 100%`.
- **Typography Usage:** 
  - Button Text: `Inter / 18px / Bold / #000000` (Inverted for max contrast against Cyan background).
- **Color Usage:** 
  - Button Background: `#00E5FF` with a massive drop shadow `0px 12px 32px rgba(0, 229, 255, 0.4)`.
- **Map Behavior:** Pushed back and darkened; focus is completely on the bottom sheet.
- **Motion Choreography:** The carousel card physically morphs and expands upwards into this full sheet, retaining context.

---

## 5. Desktop Command Center

- **Complete Visual Hierarchy:** 
  1. Floating Intelligence Panel (Left Side)
  2. Full-bleed Immersive 3D Map
- **Exact Spacing System:** 
  - Left Panel: `top: 24px`, `left: 24px`, `bottom: 24px`, `width: 400px`, `border-radius: 24px`.
- **Component Arrangement:** Top-to-bottom scrollable layout inside the floating glass panel. Search -> Hero Intelligence Gauge -> Stacked Recommendation Cards.
- **Map Behavior:** Spans `100vw` and `100vh`. The left panel sits completely overlaid on top, casting a massive shadow (`0px 48px 100px rgba(0,0,0,0.8)`).
- **Microinteractions:** Hovering over a card in the left panel instantly highlights the corresponding 3D Angular Tech Pin on the massive map canvas.

---

## The Strategic Hero Shots

### A. The Single Best Dribbble-Style Hero Shot
**The "City Scale" Perspective.** 
An isometric angle of an iPhone 15 Pro floating against a pure black background. The screen displays the **Parking Recommendation Experience**. The map is pitched at an aggressive 60-degree angle showing glowing charcoal 3D skyscrapers in Bandra Kurla Complex. A vivid electric cyan line arcs over the 3D buildings from an Angular Tech Pin to a glowing Destination Beacon. The bottom UI is a frosted glass card hovering 16px from the bottom edge, showcasing a `[VERIFIED]` Mint green badge next to a sleek `92% Confidence` gauge.

### B. The Single Best App Store Screenshot
**The "Intelligence First" Moment.**
Screen: **City Intelligence Summary**.
Caption above phone: *"Know before you arrive."*
The screenshot features the Detached Dashboard front and center. The glowing circular gauge reads `12%` in harsh Crimson, surrounded by frosted glass. The map behind it shows a deep red hexagon demand heatmap covering the entire street. It perfectly communicates that ParkWise isn't just navigating you; it is actively warning you about high-friction destinations before you even depart.

### C. The Single Best Landing Page Hero Section
**The "Tactical Command Center".**
A massive Apple Pro Display XDR dominating the web viewport. Inside the display is the **Desktop Command Center**. The left floating glass panel contains densely packed, highly technical urban data (JetBrains Mono font, sparkling confidence scores). The rest of the massive screen is filled with a sweeping 3D dark-mode map of Mumbai, dotted with neon pins. It looks less like a consumer app and more like military-grade city infrastructure software. The headline text beside the monitor reads: **"The OS for Urban Mobility."**
