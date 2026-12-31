export const motionConfig = {
  /** Shared easing curves */
  easing: {
    editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
    micro: "cubic-bezier(0.2, 0, 0, 1)",
    expoOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  },

  /** Shared durations in ms */
  duration: {
    micro: 180,
    button: 260,
    reveal: 700,
    section: 850,
    cursorTransition: 280,
  },

  /** Spring physics constants for pointer-driven kinetic typography */
  spring: {
    stiffness: 0.14,
    damping: 0.72,
    proximityRadius: 170,
    maxRepel: 16,
    maxSkewDeg: 6,
  },

  /** Cursor linear interpolation factor (0.12 - 0.22 feels fluid & responsive) */
  cursor: {
    lerp: 0.16,
    magnetStrength: 0.26,
    magnetMaxOffset: 10,
  },

  /** Marquee velocity tuning */
  marquee: {
    baseSpeedPxPerSec: 52,
    scrollVelocityMultiplier: 0.22,
    maxVelocityBoost: 240,
    hoverSpeedFactor: 0.28,
    velocityDecay: 0.92,
  },

  /** Cinematic Hero -> Services scroll transition range */
  heroTransition: {
    minScale: 1,
    maxScale: 1.09,
    parallaxY: 36,
  },
} as const;
