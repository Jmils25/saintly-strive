/**
 * Saintly Strive design tokens — the shared contract between Figma and code.
 *
 * Naming rule: a Figma variable `color/brand/cyan` is `tokens.color.brand.cyan` here.
 * Slashes become dots; names never diverge. See docs/token-contract.md.
 *
 * Values marked PROVISIONAL are placeholders until the Figma design system settles them.
 * Unmarked colors were sampled from the reference mockups in design/reference/.
 */

/** Points per art pixel. Every border, offset, and notch is a whole multiple of this. */
const pixel = {
  /** UI chrome (borders, press offset, corner notches). 1 UI pixel = 2pt. PROVISIONAL */
  ui: 2,
  /** Sprite art (Carlo, Eucharist, icons). 1 sprite pixel = 4pt. PROVISIONAL — depends on extracted sprite resolution */
  sprite: 4,
} as const;

const palette = {
  black: '#000000',
  nearBlack: '#020206', // sampled: background
  gridLine: '#120A1B', // sampled: background grid
  white: '#FFFFFF',
  cyan: '#00FFFF', // spec §2 (renders as #00F9FE in mockups)
  yellow: '#FDE30C', // sampled: title lettering, Cross
  gold: '#FBD907', // sampled: logo stairs
  amber: '#E77803', // sampled: stair shading
  magenta: '#E600D9', // sampled: corner brackets
  magentaDeep: '#B60097', // sampled: poster frame
  red: '#D62128', // sampled: question mark, Carlo's sweater
  redText: '#FF5A5F', // PROVISIONAL: AA-safe red for text (palette red is only 2.95:1 on black)
  blue: '#0062CB', // sampled: calendar header
  lime: '#39FF14', // PROVISIONAL: spec §2 names it; no mockup uses it yet
  gray: '#808080', // PROVISIONAL: mockup placeholder #585857 is 3.0:1 on black (fails AA)
} as const;

export const tokens = {
  pixel,

  color: {
    bg: {
      base: palette.nearBlack,
      grid: palette.gridLine,
      surface: palette.black, // tile and dialogue interiors
    },
    brand: {
      cyan: palette.cyan,
      yellow: palette.yellow,
      gold: palette.gold,
      amber: palette.amber,
      white: palette.white,
      magenta: palette.magenta,
      magentaDeep: palette.magentaDeep,
      red: palette.red,
      blue: palette.blue,
      lime: palette.lime,
    },
    text: {
      primary: palette.white, // dialogue, tile labels
      secondary: palette.cyan, // "YOU MEET CARLO", date line, speaker tab
      highlight: palette.yellow, // {displayName}, "Saintly Strive" in dialogue
      onAccent: palette.black, // button text on cyan or white
      placeholder: palette.gray,
      error: palette.redText, // name-rejection message — PROVISIONAL placement and color
    },
    border: {
      default: palette.cyan,
      active: palette.white, // button hover/focus/press; tile focus
      inner: palette.white, // button's inner pixel border
    },
    button: {
      fill: palette.cyan,
      fillActive: palette.white,
    },
    star: [palette.cyan, palette.magenta, palette.blue, palette.yellow],
    bracket: { primary: palette.cyan, secondary: palette.magenta },
  },

  space: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 24,
    6: 32,
    7: 48,
    8: 64,
  },

  border: {
    thin: pixel.ui, // 2pt
    thick: pixel.ui * 2, // 4pt
  },

  /** Pixel-art corners are notched (stair-stepped), never rounded. Radius is always 0. */
  corner: {
    radius: 0,
    notch: pixel.ui * 2, // PROVISIONAL
  },

  /** Font families are pending selection. Sizes are PROVISIONAL, estimated from mockups. */
  type: {
    family: {
      ui: 'PENDING', // tile labels, buttons, headings
      body: 'PENDING', // dialogue text
    },
    size: {
      heading: 16, // "YOU MEET CARLO", date
      body: 16, // dialogue
      label: 16, // menu tile labels
      button: 24, // START, CONFIRM, YES, NO
      input: 16,
    },
    lineHeight: {
      body: 24,
    },
  },

  motion: {
    /** §6: hover/focus/press shifts 1 pixel down and 1 pixel right. One UI pixel. */
    pressOffset: pixel.ui,
    /** All animation is stepped (frame-by-frame), never eased. */
    starburst: { frames: 5, frameMs: 90 }, // PROVISIONAL timing; 5 frames per §6
    selectFlashMs: 120, // §17 tile "selected" flash — PROVISIONAL
  },

  layout: {
    designWidth: 393, // iPhone 15/16 Pro logical width — the Figma frame size
    designHeight: 852,
    gutter: 16,
    touchTargetMin: 44, // Apple HIG minimum
    menuGridGap: 16, // PROVISIONAL
  },
} as const;

export type Tokens = typeof tokens;
