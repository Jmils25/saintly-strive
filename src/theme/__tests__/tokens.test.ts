import { tokens } from '../tokens';
import { AA_TEXT, contrastRatio } from '../contrast';

const HEX = /^#[0-9A-F]{6}$/;

function collectColors(node: unknown, path: string, out: [string, string][]) {
  if (typeof node === 'string') out.push([path, node]);
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node)) collectColors(v, path ? `${path}.${k}` : k, out);
}

describe('color tokens', () => {
  const colors: [string, string][] = [];
  collectColors(tokens.color, 'color', colors);

  it.each(colors)('%s is an uppercase #RRGGBB hex (%s)', (_path, value) => {
    expect(value).toMatch(HEX);
  });

  const textOnBackground = Object.entries(tokens.color.text).filter(([k]) => k !== 'onAccent');
  it.each(textOnBackground)('text.%s meets WCAG AA on the background', (_name, color) => {
    expect(contrastRatio(color, tokens.color.bg.base)).toBeGreaterThanOrEqual(AA_TEXT);
    expect(contrastRatio(color, tokens.color.bg.surface)).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it('button text meets WCAG AA on both button fills', () => {
    expect(contrastRatio(tokens.color.text.onAccent, tokens.color.button.fill)).toBeGreaterThanOrEqual(AA_TEXT);
    expect(contrastRatio(tokens.color.text.onAccent, tokens.color.button.fillActive)).toBeGreaterThanOrEqual(AA_TEXT);
  });
});

describe('pixel grid discipline', () => {
  it('borders, notches, and the press offset are whole UI pixels', () => {
    for (const v of [tokens.border.thin, tokens.border.thick, tokens.corner.notch, tokens.motion.pressOffset]) {
      expect(v % tokens.pixel.ui).toBe(0);
    }
  });

  it('corners are never rounded', () => {
    expect(tokens.corner.radius).toBe(0);
  });

  it('the starburst has the five frames §6 specifies', () => {
    expect(tokens.motion.starburst.frames).toBe(5);
  });

  it('the touch target minimum meets Apple HIG', () => {
    expect(tokens.layout.touchTargetMin).toBeGreaterThanOrEqual(44);
  });
});
