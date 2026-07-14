/**
 * Nutri Delight Virtual Rock Paper Scissors Design Tokens
 * Centrally defined colors and style constants as recommended in TECH_STACK.md.
 */

export const colors = {
  // Brand Green: primary actions, player score, success, positive status
  brandGreen: '#2D8A4E',

  // Citrus Orange: Buddy score, energy, highlights, opponent move
  citrusOrange: '#FF7A00',

  // Warm Cream: welcome/result backgrounds and neutral surfaces
  warmCream: '#FAF6EE',

  // Dark Overlay: translucent HUD backing and camera-scene readability
  darkOverlay: 'rgba(13, 14, 17, 0.6)',

  // White: high-contrast text and cards where required
  white: '#FFFFFF',
} as const;

export type DesignColors = typeof colors;
export type DesignColorName = keyof DesignColors;
