# Design System: MA Tech – Luxury Tech

**Project ID:** 9964251186701903066

## 1. Visual Theme & Atmosphere

The MA Tech aesthetic is "Luxury Tech"—a high-density, immersive "Command Center" experience for technology enthusiasts. It combines deep backgrounds with vibrant cyan glows, metallic textures, and glassmorphic interfaces. The atmosphere is sophisticated, trustworthy, and futuristic.

## 2. Color Palette & Roles

* **Deep Space Black (#0A0C10):** Primary background color for pages and sections.
* **Midnight Blue-Black (#0F1218):** Secondary background for section layering.
* **Glass Surface (#141820):** Elevated background for glassmorphic cards and dropdowns.
* **Metallic Cyan (#00D2FF):** Primary accent for interactive elements, glows, and key data.
* **Solar Gold (#FFD700):** Exclusive accent for "Elite" status, limited deals, and badges.
* **Electric Purple (#A855F7):** Secondary status accent for high-performance metrics.
* **Frosted Silver (#C0C9D4):** Neutral metallic for secondary text and borders.
* **Off-White Text (#F0F4FF):** High-contrast primary text color.
* **Slate Muted Text (#8B9AB5):** Secondary/informational text.

## 3. Typography Rules

* **Display:** 'Outfit' (Sans-serif) for high-impact headings and section titles. Bold weights (700-900) emphasize the premium feel.
* **Body:** 'Inter' (Sans-serif) for all UI copy, navigation, and product details. Clean and highly readable.
* **Technical:** Monospaced fonts for system metrics, product specs, and technical data points (e.g., "RTX 50-series").

## 4. Component Stylings

* **Buttons:**
  * *Primary:* Metallic Cyan gradient background with dark text. Strong cyan outer glow (#00D2FF40).
  * *Secondary:* Transparent with Cyan border (1px). Subtle hover glow.
* **Cards/Containers:**
  * *Glassmorphic:* Semi-transparent background (rgba(20, 24, 32, 0.6)) with `backdrop-filter: blur(16px)`.
  * *Borders:* 1px subtle cyan tint (rgba(0, 210, 255, 0.15)).
  * *Shadows:* Diffused cyan glows instead of traditional black shadows.
* **Inputs/Forms:**
  * Dark field background (#1A1D23) with 1px border. Focus state triggers Cyan border and subtle glow.

## 5. Layout Principles

* **High Density:** Amazon-style information density, packing metadata (specs, ratings, comparative data) without clutter.
* **Visual Hierarchy:** Large hero visuals followed by dense product grids and technical feature strips.
* **Whitespace:** Purposeful "breathing room" around key CTAs, but generally compact for a "pro-tool" feel.
* **Grid Specs:** Standardized 12-column grid with generous 1440px max-width Container.

## 6. Design System Notes for Stitch Generation

When generating with Stitch, always ensure:

1. Glassmorphic cards use `blur-lg` and semi-transparent dark backgrounds.
2. Every major section has a "Luxury Tech" glow or metallic accent.
3. Typography transitions clearly between 'Outfit' (impact) and 'Inter' (usability).
4. Information density matches the "Command Center" philosophy—don't shy away from specs.
