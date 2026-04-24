// Animation variants matching Hero.tsx patterns
// Reusable across components for consistent entrance animations

export const EASE = {
  // Smooth deceleration - great for entrances
  out: [0.22, 1, 0.36, 1] as const,
  // Smooth acceleration then deceleration
  inOut: [0.65, 0, 0.35, 1] as const,
  // Subtle spring-like feel
  smooth: [0.25, 0.1, 0.25, 1] as const,
  // More dramatic entrance
  expo: [0.16, 1, 0.3, 1] as const,
};

export const DURATION = {
  fast: 0.4,
  normal: 0.6,
  slow: 0.8,
  slower: 1.0,
  background: 1.5,
};

export const STAGGER = {
  fast: 0.08,
  normal: 0.12,
  slow: 0.15,
};

// Container stagger for sequential animations
export const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.normal,
      delayChildren: 0.1,
    },
  },
};

// Container with slower stagger for more dramatic effect
export const containerSlowVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.slow,
      delayChildren: 0.15,
    },
  },
};

// Fade up with blur (like Hero's fadeUpBlurVariants)
export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.normal,
      ease: EASE.out,
    },
  },
};

// Smaller fade up for subtle elements
export const fadeUpSmallVariants = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.fast,
      ease: EASE.out,
    },
  },
};

// Title with more dramatic effect
export const titleVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.slower,
      ease: EASE.out,
    },
  },
};

// Visual/sidebar element entrance
export const visualVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.slow,
      ease: EASE.smooth,
    },
  },
};

// Scale fade for cards
export const scaleFadeVariants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.normal,
      ease: EASE.smooth,
    },
  },
};

// Simple fade
export const fadeVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: DURATION.fast,
      ease: EASE.out,
    },
  },
};

// Background variants
export const backgroundVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: DURATION.background,
      ease: EASE.out,
    },
  },
};

// Stagger item for list animations
export const staggerItemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.fast,
      ease: EASE.out,
    },
  },
};

// Slide in from left (for RTL support)
export const slideInLeftVariants = {
  hidden: {
    opacity: 0,
    x: -30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.normal,
      ease: EASE.out,
    },
  },
};

// Slide in from right (for RTL support)
export const slideInRightVariants = {
  hidden: {
    opacity: 0,
    x: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: DURATION.normal,
      ease: EASE.out,
    },
  },
};
