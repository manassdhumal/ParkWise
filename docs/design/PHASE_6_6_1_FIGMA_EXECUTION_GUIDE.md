# Phase 6.6.1: The Founder's Guide to Figma Execution

This guide is designed specifically for a founder with **zero prior Figma experience**. It provides exact, step-by-step instructions to build the world-class, Tesla-inspired ParkWise prototype. Follow these steps exactly.

---

## Step 1: Create Figma Workspace Structure

1. Go to **Figma.com** and create a new **Design File**.
2. Look at the left sidebar. You will see a section called "Pages" (with a `+` icon next to it).
3. Click the `+` icon to create the following pages. Name them exactly like this:
   - `01 ⚡️ Inspiration Library`
   - `02 🎨 Foundations & Tokens`
   - `03 📱 Screens`
   - `04 🧪 Interactive Prototype`

*Why?* Organization separates the messy brainstorming from the clean, final product.

---

## Step 2 & 3: The Inspiration Library

1. Click on your `01 ⚡️ Inspiration Library` page.
2. Open Pinterest, Mobbin.com, or Google Images in your browser.
3. Search for and take screenshots of:
   - **Tesla UI**: Specifically the dark mode navigation and vehicle control screens.
   - **Apple Vision Pro**: Look at how they blur backgrounds (glassmorphism).
   - **Arc Browser**: Notice the extremely thin borders and clean typography.
   - **Rivian**: Notice the sharp, angular aesthetic.
   - **Uber/Google Maps**: Look at the bottom sheets where ride/location details pop up.
4. Paste these screenshots directly into Figma (`Ctrl+V` or `Cmd+V`).
5. Group them visually. This becomes your moodboard. When you design, you will constantly look back at this page to ensure ParkWise looks just as premium.

---

## Step 4, 5, 6, & 7: Build Foundations (Colors, Typography, Spacing)

1. Click on your `02 🎨 Foundations & Tokens` page.
2. **Colors**:
   - Press `R` on your keyboard to draw a Rectangle. Make it a square.
   - In the right sidebar, find **Fill**. Change the hex code to `#0A0A0E` (Deep Void Black).
   - Click the four-dots icon `::` next to Fill, click the `+` icon, and name it `ParkWise / Background Base`.
   - Repeat this to create squares and save the following colors:
     - `#141518` -> `ParkWise / Surface Glass`
     - `#00E5FF` -> `ParkWise / Electric Cyan` (Primary Accent)
     - `#00FFA3` -> `ParkWise / Neon Mint` (Success/Verified)
     - `#FF2A55` -> `ParkWise / Neon Crimson` (Friction/Full)
     - `#FFFFFF` -> `ParkWise / Text Primary`
3. **Typography**:
   - Press `T` to create a text box. Type "Destination Screen Title".
   - In the right sidebar under **Text**, change the font to `Inter`, size to `32`, weight to `Bold`.
   - Click the four-dots icon `::` next to Text, click `+`, and name it `H1 / Display`.
   - Create another text box. Type "12 mins away". Set font to `JetBrains Mono` (or any monospace font), size `14`, weight `Medium`. Save this as `Data / Numerics`.
4. **Spacing**:
   - We use the **8pt Grid**. You don't need to draw this, just remember the rule: *Every gap, padding, or margin must be a multiple of 8 (8, 16, 24, 32, 48, 64).*

---

## Step 8: Design the Home Screen

1. Click on your `03 📱 Screens` page.
2. Press `F` to create a Frame. On the right sidebar, choose **iPhone 15 Pro**.
3. Rename the frame to `1. Home Map` (double click the text above the frame).
4. **The Map**: Go to Google Images, search for "Dark mode map UI empty". Copy a high-res image of a dark map. Paste it into your iPhone frame so it fills the entire background.
5. **The Search Bar**:
   - Press `R` and draw a rectangle near the top of the phone screen.
   - Set width to `360`, height to `56`.
   - In the right sidebar, change **Corner Radius** to `28` (makes it a pill shape).
   - Change Fill color to your `Surface Glass` token.
   - *Crucial Step:* Look for **Effects** in the right sidebar. Click `+`, change "Drop Shadow" to **Background Blur**, and set the blur to `24`.
   - Add a Stroke (border): `White`, opacity `10%`.
   - Press `T`, type "Where are you headed?", set to `Inter 16px`, color `White 50% opacity`. Place it inside the pill.

---

## Step 9: Design the Arrival Outlook (Intelligence Summary)

1. Select your `1. Home Map` frame. Press `Ctrl+D` (or `Cmd+D`) to duplicate it. Rename to `2. Intelligence Summary`.
2. Delete the Search Bar.
3. **The Bottom Sheet**:
   - Press `R` and draw a large rectangle at the bottom of the screen. Width `393` (full width), Height `400`.
   - Set top corner radius to `24`.
   - Set Fill to `Surface Glass`, add Background Blur `24`, add Stroke `White 10%`.
4. **The Confidence Score Gauge**:
   - Press `O` to draw a circle. Hold `Shift` to make it a perfect circle (size `120x120`).
   - Remove Fill. Add a Stroke. Set Stroke weight to `12`.
   - Change Stroke color to a gradient: Neon Crimson to Neon Mint.
   - Press `T`, type "12%", font `JetBrains Mono 48px Bold`. Place it perfectly in the center of the circle.
   - Press `T`, type "Parking Confidence", place it under the circle.

---

## Step 10: Design Recommendation Experience

1. Duplicate the `2. Intelligence Summary` frame. Rename to `3. Recommendations`.
2. Delete the massive Bottom Sheet.
3. **The Carousel**:
   - Press `F` to draw a Frame. Width `320`, Height `140`. Place it near the bottom of the screen.
   - Set Fill to `Surface Glass`, blur `24`, border radius `20`, Stroke `White 10%`.
   - Inside this card, use `T` to type:
     - "Jio World Drive" (Inter Bold)
     - "[VERIFIED]" (JetBrains Mono, Neon Mint)
     - "2 mins walk • ₹100/hr" (JetBrains Mono, White)
4. **The Map Pin**:
   - Draw a small circle (16x16). Fill it with `Electric Cyan`. Add a massive Drop Shadow (color: Electric Cyan, blur: 24). Place it on a building on the map above the card.
   - Draw a curved line (using the Pen tool `P`) from the pin to the center of the map. Color it Electric Cyan, weight 4. This is the routing line.

---

## Step 11: The Click-Through Prototype

Now we bring it to life so it feels like a real app.

1. At the very top right of Figma, click the **Prototype** tab (next to Design).
2. Hover over the Search Bar in your `1. Home Map` frame. A small blue circle with a `+` will appear on the edge of the bar.
3. Click and drag that `+` to your `2. Intelligence Summary` frame.
   - A menu will pop up. Set it to: `On Click` -> `Navigate to` -> `2. Intelligence Summary`.
   - Set Animation to **Smart Animate**. Choose `Quick` or `Ease In and Out`, duration `400ms`.
4. In `2. Intelligence Summary`, draw an invisible rectangle over the bottom sheet. Drag its prototype arrow to `3. Recommendations`.
   - Set to: `On Click` -> `Navigate to` -> `3. Recommendations`.
   - Set Animation to **Smart Animate**, duration `400ms`.
5. Click the **Play** button (▶) in the top right corner of Figma to launch your interactive app.

**Congratulations.** You have just built a highly professional, Tesla-grade product prototype. When you show this to investors or users, they will immediately click "Search", watch the City Intelligence gauge spring up, and understand instantly: *"ParkWise tells me where to park before I arrive."*
