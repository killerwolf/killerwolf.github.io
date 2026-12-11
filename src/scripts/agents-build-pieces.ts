// What the agents build, in which order, and how. Pure data: read by the overlay script and,
// at build time, by AgentsBuildPre.astro to hide the secondary pieces before the first paint.
//
// SEO rule (Hamdi, 2026-12-11): indexed text (headline, kicker, narrator lines, pitch, asks, story
// copy) is never hidden, not even for a moment. Those are 'mark' pieces: an agent draws a frame
// and fills an underline over text that stays visible. Only secondary pieces (nav links, flags,
// buttons, portraits, signposts) may start hidden and appear ('pop', 'paint').

export type Kind = 'mark' | 'pop' | 'paint';
export type Piece = {
  sel: string; // every match becomes one piece
  kind: Kind;
  agent: number; // index in AGENTS (desktop)
  phoneAgent?: number; // index in the phone pair; leave out to skip the piece on phones
  label: string;
  phase: 1 | 2; // 1 = nav + hero, 2 = first story chapter (desktop only)
};

export const AGENTS = [
  { name: 'plan', bg: 'var(--blue)', fg: 'var(--paper)' },
  { name: 'layout', bg: 'var(--red)', fg: 'var(--paper)' },
  { name: 'copy', bg: 'var(--yellow)', fg: 'var(--ink)' },
  { name: 'paint', bg: 'var(--paper)', fg: 'var(--ink)' },
];
// Phones get two agents: layout (0) and copy (1).
export const PHONE_AGENTS = [1, 2];

const CH1 = '#story .chapter:first-of-type';

export const PIECES: Piece[] = [
  // plan: frame and labels
  { sel: '.nav__name', kind: 'mark', agent: 0, phoneAgent: 0, label: 'placing the nav', phase: 1 },
  { sel: '.hero__kicker', kind: 'mark', agent: 0, label: 'pinning the kicker', phase: 1 },
  { sel: '.hero .ask', kind: 'mark', agent: 0, phoneAgent: 1, label: 'checking the ask', phase: 1 },
  // layout: the headline and the buttons
  { sel: '.hero h1 > span:nth-child(1)', kind: 'mark', agent: 1, phoneAgent: 0, label: 'headline grid', phase: 1 },
  { sel: '.hero h1 > span:nth-child(2)', kind: 'mark', agent: 1, phoneAgent: 0, label: 'setting the headline', phase: 1 },
  { sel: '.hero h1 > span:nth-child(3)', kind: 'mark', agent: 1, phoneAgent: 0, label: 'setting the headline', phase: 1 },
  { sel: '.hero h1 > span:nth-child(4)', kind: 'mark', agent: 1, phoneAgent: 0, label: 'the plot twist', phase: 1 },
  { sel: '.hero__actions > a', kind: 'pop', agent: 1, phoneAgent: 0, label: 'dropping buttons', phase: 1 },
  // copy: the words
  { sel: '.hero__narrator', kind: 'mark', agent: 2, phoneAgent: 1, label: 'proofing the line', phase: 1 },
  { sel: '.hero__pitch', kind: 'mark', agent: 2, phoneAgent: 1, label: 'proofing the pitch', phase: 1 },
  // paint: the visuals
  { sel: '.nav__links a', kind: 'pop', agent: 3, label: 'hanging nav links', phase: 1 },
  { sel: '.nav .langs li', kind: 'pop', agent: 3, phoneAgent: 1, label: 'pinning flags', phase: 1 },
  { sel: '@portrait', kind: 'paint', agent: 3, phoneAgent: 1, label: 'painting the portrait', phase: 1 },

  // phase 2, desktop: first chapter of the story
  { sel: `${CH1} .chapter__copy > span`, kind: 'mark', agent: 0, label: 'chapter one', phase: 2 },
  { sel: `${CH1} h2 > span`, kind: 'mark', agent: 1, label: 'setting the title', phase: 2 },
  { sel: `${CH1} .narrator`, kind: 'mark', agent: 2, label: 'proofing the line', phase: 2 },
  { sel: `${CH1} .card`, kind: 'mark', agent: 2, label: 'proofing the story', phase: 2 },
  { sel: `${CH1} .chapter__char`, kind: 'paint', agent: 3, label: 'painting the portrait', phase: 2 },
  { sel: '#story .signpost .hm-sign', kind: 'pop', agent: 3, label: 'planting signposts', phase: 2 },
];

// The portrait is the floating mascot when it is on, else the Hero image.
export const PORTRAIT = ['.mascot__body', '.hero__char'];

export const selectorsOf = (p: Piece) => (p.sel === '@portrait' ? PORTRAIT : [p.sel]);

/** CSS hiding the secondary pieces while <html> has .ab-pre (autoplaying first visit, before the script runs). */
export function preHideCss(): string {
  const hidden = PIECES.filter((p) => p.kind !== 'mark');
  const all = hidden.filter((p) => p.phoneAgent !== undefined).flatMap(selectorsOf);
  const wide = hidden.filter((p) => p.phoneAgent === undefined).flatMap(selectorsOf);
  const rule = (list: string[]) =>
    `${list.map((s) => `.ab-pre ${s}`).join(',')}{opacity:0!important;animation:none!important}`;
  return `${rule(all)}@media (min-width:760px){${rule(wide)}}`;
}
