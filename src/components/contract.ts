/**
 * Component prop contract — shared names between Figma component variants and React props.
 *
 * A Figma component `PixelButton` with variant properties `size=full` maps to
 * `<PixelButton size="full" />`. Names and values here are the source of truth for both.
 *
 * `state` exists only in Figma (to draw each look). In code it is derived from
 * interaction (press, focus, hover), never passed as a prop.
 *
 * Components are built after the Figma system settles. This file fixes their API first
 * so design and code can proceed in parallel without renaming later.
 */

/** §5–6. Cyan beveled button with white inner border. */
export interface PixelButtonProps {
  label: string;
  size: 'full' | 'half'; // full: START, CONFIRM. half: YES / NO pairs.
  disabled?: boolean;
  onPress: () => void;
}
/** Figma-only. §6: hover and focus share the white, offset look; touch press uses it too. */
export type PixelButtonState = 'default' | 'active' | 'disabled';

/** §15–17. Main menu selection tile. */
export interface PixelCardProps {
  label: string; // may contain a line break: "SAINTLY\nDEVOTIONS"
  icon: SpriteName | readonly SpriteName[]; // Saintly Devotions shows two sprites
  onSelect: () => void;
}
/** Figma-only. §17. */
export type PixelCardState = 'default' | 'focus' | 'pressed' | 'selected';

/** §7. RPG dialogue box with a speaker tab and continue chevron. */
export interface PixelDialogProps {
  speaker: string; // "CARLO"
  /** Dialogue segments; `highlight` renders in the yellow highlight color. Rendered as text, never HTML (§26). */
  lines: readonly DialogueSegment[][];
  showContinue?: boolean;
}
export interface DialogueSegment {
  text: string;
  highlight?: boolean;
}

/** §7. Name entry field. */
export interface PixelInputProps {
  value: string;
  placeholder: string; // "ENTER YOUR NAME..."
  error?: string; // "This name is not allowed. Please try again"
  maxLength: number;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
}
/** Figma-only. */
export type PixelInputState = 'default' | 'focus' | 'error';

/** §5, §13. The wordmark is an image asset, not a font. */
export interface BrandTitleProps {
  size: 'hero' | 'compact'; // hero: Start/onboarding. compact: Main Menu (§13: smaller, condensed)
  withLogo: boolean; // §13: false on Main Menu — logo lives in the Holiness Pathway tile
}

/** §2. Grid, stars, and neon corner brackets. */
export interface PixelBackgroundProps {
  stars?: boolean;
  brackets?: boolean;
}

/** Every sprite asset. Names match files in assets/sprites/ and Figma component names. */
export type SpriteName =
  | 'carlo'
  | 'eucharist'
  | 'logo'
  | 'prayerHands'
  | 'calendar'
  | 'bibleAndPen'
  | 'questionMark';

export interface SpriteProps {
  name: SpriteName;
  /** Height in points. Scaled with nearest-neighbor only, never smoothed. */
  height: number;
}
