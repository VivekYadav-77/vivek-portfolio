---
name: Cyber-Brutalist Portfolio Admin
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#3a4a43'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#6a7b72'
  outline-variant: '#b9cbc1'
  surface-tint: '#006c50'
  primary: '#006c50'
  on-primary: '#ffffff'
  primary-container: '#00ffc2'
  on-primary-container: '#007255'
  inverse-primary: '#00e1ab'
  secondary: '#a7009d'
  on-secondary: '#ffffff'
  secondary-container: '#d100c5'
  on-secondary-container: '#fffbff'
  tertiary: '#676000'
  on-tertiary: '#ffffff'
  tertiary-container: '#f4e500'
  on-tertiary-container: '#6c6500'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#36ffc4'
  primary-fixed-dim: '#00e1ab'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#00513c'
  secondary-fixed: '#ffd7f2'
  secondary-fixed-dim: '#ffaced'
  on-secondary-fixed: '#390035'
  on-secondary-fixed-variant: '#83007b'
  tertiary-fixed: '#f5e700'
  tertiary-fixed-dim: '#d7ca00'
  on-tertiary-fixed: '#1f1c00'
  on-tertiary-fixed-variant: '#4d4800'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-xl:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Anton
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.2'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.2'
spacing:
  border-width: 4px
  border-width-thick: 6px
  hard-shadow-offset: 6px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

This design system embraces **Neo-Brutalism**, characterized by high-contrast interfaces, raw structural elements, and a rebellious, anti-establishment aesthetic. It is tailored for creative technologists who want their administrative tools to feel as expressive as their front-facing work.

The visual language is defined by heavy 4px to 6px black borders, vibrant acid-toned accents, and a total rejection of traditional soft shadows. The "Cyber-Nature" theme adds a layer of surrealism, blending organic motifs like digital trees and bionic birds with a harsh, industrial UI. The emotional response is one of energy, confidence, and precision.

## Colors

The palette is anchored by a neutral off-white/light gray base to prevent visual fatigue, while using high-saturation neon accents for functional and decorative elements.

- **Neo-Mint (#00FFC2):** Primary action color and success states.
- **Electric Pink (#FF10F0):** Secondary accents, destructive actions, and hover states.
- **Bright Yellow (#FFF000):** Warning states, primary highlights, and sticker-style labels.
- **Deep Black (#000000):** Used for all structural borders, hard shadows, and typography.
- **Base Gray (#F5F5F5):** The canvas color, providing high contrast for the black-bordered elements.

## Typography

The typographic system creates a tension between high-impact, condensed sans-serif headlines and functional, monospaced body text.

- **Headlines:** Utilize **Anton** for an urgent, advertising-inspired look. Headlines should always be uppercase or title case to maximize their "blocky" feel.
- **Body & Interface:** Utilize **JetBrains Mono** for all data and instructional text. The monospaced nature emphasizes the "code" and "admin" aspect of the system.
- **Hierarchy:** Use heavy weight shifts rather than subtle color shifts to denote importance.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy with a rigid 12-column structure for desktop.

- **The Grid:** Content is housed in containers with heavy black borders. Spacing is generous to allow the thick borders "room to breathe."
- **Rhythm:** Use an 8px base grid for all internal padding and margins. 
- **Mobile Adaption:** On mobile, the 6px borders should scale down to 4px, and the 12-column layout collapses to a single column. The sidebar transforms into a full-screen drawer with large, sticker-style navigation buttons.
- **Cyber-Nature Accents:** Decorative digital tree illustrations should be anchored to the bottom right of large containers, often overlapping borders slightly for a layered "sticker" effect.

## Elevation & Depth

This system rejects all forms of blur, transparency, and gradients.

- **Hard Shadows:** Depth is achieved using a "Hard Shadow" technique. Surfaces feature a solid black offset (typically 6px down and 6px right) with 100% opacity.
- **Layering:** When an element is hovered or active, the shadow may disappear as the element "pushes down" (translate x: 4px, y: 4px), simulating a physical mechanical press.
- **Sticker Layers:** Tooltips and labels use the 'Electric Pink' or 'Bright Yellow' backgrounds and are treated as top-level layers that ignore the underlying grid, often tilted by 1-2 degrees for a chaotic, DIY feel.

## Shapes

The shape language is **Sharp**. 

- **Corners:** 0px border-radius across all components (buttons, cards, inputs, tags). 
- **Exceptions:** Icons and "Cyber-Nature" decorative elements may contain organic or circular lines, but they must be contained within sharp-edged frames or defined by the same thick black stroke weight (4px).

## Components

### Buttons
- **Primary:** Neon Mint background, 4px black border, 6px hard black shadow. Text in Anton, uppercase.
- **Secondary:** Bright Yellow background, same border and shadow specs.
- **Hover State:** Translate button 4px right/down and reduce shadow size to create a "pressed" effect.

### Input Fields
- White or Off-white background with a 4px black border. 
- Placeholder text in JetBrains Mono, 40% opacity black.
- Focus state: Border changes to Electric Pink or Neon Mint with no shadow change.

### Cards
- Use for dashboard widgets and project items. 
- 4px black border, 8px hard black shadow.
- Header of the card should have a solid black bottom border separating it from the content.

### Sticker Labels (Chips)
- High-contrast backgrounds (Pink/Yellow).
- 2px black border.
- No shadow, or very small (2px) shadow.
- Can be placed at slight angles (-3 to +3 degrees) over images or card corners.

### Iconography
- Custom "Cyborg" style: 4px stroke weight, non-rounded ends, incorporating mechanical bits into nature icons (e.g., a leaf with circuit traces).


neo_brutalism_illustration_a_stylized_geometric_digital_tree_in_one_corner_of_a.png
neo_brutalism_sticker_icon_a_cyborg_bird._a_mix_of_organic_bird_shapes_and.png