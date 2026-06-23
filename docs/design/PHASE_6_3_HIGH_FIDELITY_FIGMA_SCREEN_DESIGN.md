# Phase 6.3: High-Fidelity Figma Screen Specifications

## Design Philosophy Updates
- **Parking Confidence Score**: We have shifted from "Probability" to "Confidence Score", reflecting the deterministic nature of our gravity models prior to ML integration.
- **The Trust Layer**: Every piece of intelligence features a strict provenance tag:
  - `[VERIFIED]` (Mint `#00FFA3`): Official MCGM or API-integrated mall data.
  - `[COMMUNITY DATA]` (Cyan `#00E5FF`): Crowdsourced validations from ParkWise users.
  - `[ESTIMATED]` (Amber `#FFB020`): Algorithmic gravity model deductions.

---

## Screen 1: Splash Screen
- **Layout Hierarchy**: 100% full-screen immersive canvas.
- **Component Placement**: ParkWise wordmark dead center.
- **Visual Hierarchy**: Stark contrast. Deep void black `#0A0A0E` background.
- **Motion Behavior**: Logo pulses gently. The "City Intelligence Animation" triggers—a glowing hexagonal mesh expands outward from the center, sweeping across the canvas to reveal the 3D map.
- **Map Behavior**: Hidden until the animation completes.
- **Responsive Desktop/Mobile**: Scales proportionally.
- **Microinteractions**: Haptic snap (mobile) when the map fully materializes.

## Screen 2: Home Map Screen
- **Layout Hierarchy**: Z-Index 1: Map. Z-Index 10: Floating Search Bar, Quick Pills, FABs.
- **Component Placement**: 
  - Top (Safe Area + 16px): Floating Search Pill ("Where are you headed?").
  - Below Search: Horizontally scrolling Quick Destinations.
  - Bottom Right: FABs (Layer Toggle, My Location).
- **Visual Hierarchy**: The map is the undisputed hero. UI elements are heavily glassmorphed (`blur(24px)`) to keep the map visible underneath.
- **Motion Behavior**: Elements float in from the top/bottom on load (`spring` stiffness 300).
- **Map Behavior**: Flat 2D overhead view, zoomed out enough to show the immediate neighborhood. 
- **Accessibility**: High contrast text inside the glassmorphic pill.
- **Microinteractions**: Map rotates slightly with device gyroscope (if applicable).

## Screen 3: Search Overlay
- **Layout Hierarchy**: Z-Index 20: Blurred overlay. Z-Index 30: Search List.
- **Component Placement**: Search Input locked to top. Scrollable results list below it.
- **Visual Hierarchy**: Focus entirely on the typed text and matching results.
- **Motion Behavior**: Heavy map blur fades in (`duration: 0.2s`). Keyboard slides up natively.
- **Loading Skeletons**: 3 shimmering rectangles mimicking list items.
- **Microinteractions**: Icons (🏥, 🛍️) beside autocomplete results pop with a micro-scale on appearance.

## Screen 4: City Intelligence Summary
- **Layout Hierarchy**: Half-screen Bottom Sheet over the Map.
- **Component Placement**: 
  - Map: Pitch 60°, Camera centered on destination.
  - Sheet Top: Destination Title & Distance.
  - Sheet Middle: **Hero Intelligence Card** (Parking Confidence Score [Gauge], Demand Level, Trust Layer Tag).
- **Visual Hierarchy**: The glowing "Confidence Score" dominates the visual weight.
- **Motion Behavior**: Bottom sheet springs up from the bottom edge. Data gauge sweeps from 0 to actual value over 800ms.
- **Map Behavior**: Camera flies to the destination seamlessly, pitching to reveal 3D buildings. Destination Beacon pulses cyan.
- **Responsive Mobile**: Anchored bottom sheet.
- **Responsive Desktop**: Anchored left-side panel.
- **Microinteractions**: Tapping the Trust Layer tag opens a tooltip explaining the data source.

## Screen 5: Parking Recommendation Experience
- **Layout Hierarchy**: Bottom carousel floating above the map.
- **Component Placement**: Horizontally scrolling cards representing individual parking options (Availability, Distance, Price, Reliability).
- **Visual Hierarchy**: Cards highlight the "Trade-off" (e.g., "Closest", "Cheapest", "Safest").
- **Motion Behavior**: Swiping left/right snaps to the next card. 
- **Map Behavior**: As the carousel snaps, the Map Camera smoothly pans to keep both the Destination and the currently selected Parking spot in view. A glowing cyan route curve connects them.
- **Accessibility**: Support swipe gestures and tap targets > 48px.

## Screen 6: Parking Detail Screen
- **Layout Hierarchy**: Expanded Bottom Sheet (85% height).
- **Component Placement**: 
  - Header: Parking Name, Trust Layer Badge.
  - Body: Walking ETA map preview, Detailed Pricing Table, Confidence Breakdown.
  - Footer (Fixed): Massive primary "Navigate" button.
- **Visual Hierarchy**: The "Navigate" button is the most prominent call to action.
- **Motion Behavior**: Expands fluidly from the Carousel Card.
- **Microinteractions**: Price table rows stagger-fade in.

## Screen 7: Navigation Transition Screen
- **Layout Hierarchy**: Full-screen modal overlay.
- **Component Placement**: "Switching to Route..." text centered with a spinning/glowing cyan routing icon.
- **Visual Hierarchy**: Pure distraction-free transition state.
- **Motion Behavior**: Crossfade transition to the embedded Google Maps view.
- **Map Behavior**: Morphs from the 3D Intelligence Map to the Turn-by-Turn Routing map layer.

## Screen 8: Empty State (No Parking Found)
- **Layout Hierarchy**: Bottom Sheet (30% height).
- **Component Placement**: Distressed/hollowed-out Parking Icon, bold "No parking found nearby" text, and a "Expand Search Radius" secondary button.
- **Visual Hierarchy**: Centered content, subdued colors (grayscale/amber) to lower user panic.
- **Motion Behavior**: Subtle lateral shake on entry to indicate failure gracefully.
- **Map Behavior**: Zooms out slightly to suggest a wider search area is needed.

## Screen 9: Error State (Connectivity/API)
- **Layout Hierarchy**: Top SnackBar or partial bottom sheet.
- **Component Placement**: "City Intelligence Offline." Retry button.
- **Visual Hierarchy**: Crimson `#FF2A55` border to indicate system friction.
- **Motion Behavior**: Drops down from the top edge with a slight bounce.
- **Microinteractions**: Pulsing offline icon.

## Screen 10: City Intelligence Dashboard (Desktop Only)
- **Layout Hierarchy**: Left 30% Panel, Right 70% Map.
- **Component Placement**: 
  - Left Panel: Search, Intelligence Summary, and a vertical scrollable list of Recommendations.
  - Right: Immersive 3D map.
- **Visual Hierarchy**: Left-to-right reading flow. Data on left, visualization on right.
- **Motion Behavior**: Left panel elements load with staggered vertical fades.
- **Map Behavior**: Supports massive wide-angle 3D views. Hovering over list items on the left highlights the 3D map markers on the right instantly.
