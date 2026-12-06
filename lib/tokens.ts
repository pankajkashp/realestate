export const tokens = {
  "color": {
    "ink": "#0E0F11",
    "dusk": "#1A2230",
    "sand": "#EEE6D8",
    "stone": "#A59C8D",
    "umber": "#5C564B",
    "amber": "#F2A93B",
    "line": "rgba(238,230,216,0.14)",
    "line-day": "rgba(14,15,17,0.14)"
  },
  "type": {
    "display": "clamp(3rem, 9vw, 9rem)",
    "display-lh": "0.95",
    "h2": "clamp(2rem, 5vw, 4.5rem)",
    "h2-lh": "1.02",
    "h3": "1.5rem",
    "body": "1.0625rem",
    "body-lh": "1.6",
    "label": "0.75rem",
    "label-tracking": "0.14em"
  },
  "space": {
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "24px",
    "6": "32px",
    "7": "48px",
    "8": "72px",
    "9": "120px",
    "section-mobile": "72px",
    "section-desktop": "120px",
    "radius": "2px",
    "pill": "999px",
    "max-w": "1200px",
    "btn-h": "52px",
    "bar-h": "56px",
    "panel-w": "380px",
    "panel-h": "560px"
  },
  "motion": {
    "ease": "cubic-bezier(0.22, 1, 0.36, 1)",
    "ease-gsap": "power3.out",
    "reveal-duration": "0.8",
    "reveal-stagger": "0.06",
    "reveal-y": "24",
    "scrub": "0.6",
    "lenis-lerp": "0.1"
  }
} as const;

export const motion = {
  ease: "power3.out",
  revealDuration: 0.8,
  revealStagger: 0.06,
  revealY: 24,
  scrub: 0.6,
  lenisLerp: 0.1,
} as const;
