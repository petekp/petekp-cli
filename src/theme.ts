/**
 * Visual theme. Tweak these to re-skin the whole portfolio.
 * `gradient` feeds <Gradient colors={...}> for the hero + accents.
 */
export const theme = {
  /** Left-to-right gradient stops (pink → purple → blue → cyan). */
  gradient: ['#F72585', '#B5179E', '#7209B7', '#4361EE', '#4CC9F0'] as string[],

  /** Primary accent (selected item, link values). */
  accent: 'magenta',
  /** Secondary accent (labels, section titles). */
  accentAlt: 'cyan',

  /** De-emphasized text (hints, metadata, unselected items). */
  muted: 'gray',
  /** Body text. */
  text: 'white',
}
