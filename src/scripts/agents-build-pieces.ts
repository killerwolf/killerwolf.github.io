// What the agents build, in which order, and how. Pure data: read by the overlay script and,
// at build time, by AgentsBuildPre.astro to hide the pieces before the first paint.
//
// LCP rule (Hamdi, 2026-12-11): on the automatic first visit the headline (pieces with `keep`)
// stays visible from the first paint; agents mark it (frame + filling underline) instead of
// building it. Everything else is really built: hidden, then cut in, typed, dropped or painted.
// On a Replay (Replay button, Konami code) everything is built, headline included.

// strip: paper cut in from the left, then its text typed · type: text typed · pop: dropped in
// with a bounce · paint: revealed bottom-up · mark: frame + underline over visible text.
export type Kind = 'strip' | 'type' | 'pop' | 'paint' | 'mark';
export type Piece = {
  sel: string; // every match becomes one piece
  kind: Kind;
  agent: number; // index in AGENTS (desktop)
  phoneAgent?: number; // index in the phone pair; leave out to skip the piece on phones
  label: string;
  keep?: boolean; // visible from the first paint on the automatic first visit (LCP)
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
  { sel: '.nav__name', kind: 'strip', agent: 0, phoneAgent: 0, label: 'placing the nav', phase: 1 },
  { sel: '.hero__kicker', kind: 'strip', agent: 0, label: 'pinning the kicker', phase: 1 },
  { sel: '.hero .ask', kind: 'strip', agent: 0, phoneAgent: 1, label: 'checking the ask', phase: 1 },
  // layout: the headline and the buttons
  { sel: '.hero h1 > span:nth-child(1)', kind: 'strip', agent: 1, phoneAgent: 0, label: 'headline grid', keep: true, phase: 1 },
  { sel: '.hero h1 > span:nth-child(2)', kind: 'strip', agent: 1, phoneAgent: 0, label: 'setting the headline', keep: true, phase: 1 },
  { sel: '.hero h1 > span:nth-child(3)', kind: 'strip', agent: 1, phoneAgent: 0, label: 'setting the headline', keep: true, phase: 1 },
  { sel: '.hero h1 > span:nth-child(4)', kind: 'strip', agent: 1, phoneAgent: 0, label: 'the plot twist', keep: true, phase: 1 },
  { sel: '.hero__actions > a', kind: 'pop', agent: 1, phoneAgent: 0, label: 'dropping buttons', phase: 1 },
  // copy: the words
  { sel: '.hero__narrator', kind: 'type', agent: 2, phoneAgent: 1, label: 'typing the line', phase: 1 },
  { sel: '.hero__pitch', kind: 'strip', agent: 2, phoneAgent: 1, label: 'writing the pitch', phase: 1 },
  // paint: the visuals
  { sel: '.nav__links a', kind: 'pop', agent: 3, label: 'hanging nav links', phase: 1 },
  { sel: '.nav .langs li', kind: 'pop', agent: 3, phoneAgent: 1, label: 'pinning flags', phase: 1 },
  { sel: '@portrait', kind: 'paint', agent: 3, phoneAgent: 1, label: 'painting the portrait', phase: 1 },

  // phase 2, desktop: first chapter of the story
  { sel: `${CH1} .chapter__copy > span`, kind: 'strip', agent: 0, label: 'chapter one', phase: 2 },
  { sel: `${CH1} h2 > span`, kind: 'strip', agent: 1, label: 'setting the title', phase: 2 },
  { sel: `${CH1} .narrator`, kind: 'type', agent: 2, label: 'typing the line', phase: 2 },
  { sel: `${CH1} .card`, kind: 'strip', agent: 2, label: 'writing the story', phase: 2 },
  { sel: `${CH1} .chapter__char`, kind: 'paint', agent: 3, label: 'painting the portrait', phase: 2 },
  { sel: '#story .signpost .hm-sign', kind: 'pop', agent: 3, label: 'planting signposts', phase: 2 },
];

// The portrait is the floating mascot when it is on, else the Hero image.
export const PORTRAIT = ['.mascot__body', '.hero__char'];

export const selectorsOf = (p: Piece) => (p.sel === '@portrait' ? PORTRAIT : [p.sel]);

/** CSS hiding the pieces (all but the headline) while <html> has .ab-pre (autoplaying first visit, before the script runs). */
export function preHideCss(): string {
  const hidden = PIECES.filter((p) => !p.keep);
  const all = hidden.filter((p) => p.phoneAgent !== undefined).flatMap(selectorsOf);
  const wide = hidden.filter((p) => p.phoneAgent === undefined).flatMap(selectorsOf);
  const rule = (list: string[]) =>
    `${list.map((s) => `.ab-pre ${s}`).join(',')}{opacity:0!important;animation:none!important}`;
  return `${rule(all)}@media (min-width:760px){${rule(wide)}}`;
}
