// Styles ride with the script (inlined as text) so pages without the overlay carry none of them.
import css from '../styles/agents-build.css?inline';

// "This page is built by agents": a scripted, optional illustration on top of the Hero.
// The agents are invented and nothing runs: no model, no network call, no stored data
// except one localStorage flag so it only plays by itself on the first visit.
// One requestAnimationFrame loop; cursors, boxes and ticks only move through transform / opacity.

type AgentDef = { name: string; bg: string; fg: string };
type Step =
  | { t: number; a: number; do: 'move'; sel: string; text?: string }
  | { t: number; a: number; do: 'say'; text: string }
  | { t: number; a: number; do: 'box'; sel: string }
  | { t: number; a: number; do: 'tick'; sel: string }
  | { t: number; a: -1; do: 'outro' };
type Tween = { t0: number; d: number; fn: (k: number) => void; done?: () => void };

const KEY = 'h4md1.agentsBuild.seen';
const AGENTS: AgentDef[] = [
  { name: 'plan', bg: 'var(--blue)', fg: 'var(--paper)' },
  { name: 'layout', bg: 'var(--red)', fg: 'var(--paper)' },
  { name: 'copy', bg: 'var(--yellow)', fg: 'var(--ink)' },
  { name: 'polish', bg: 'var(--paper)', fg: 'var(--ink)' },
];

const S = {
  kicker: '.hero__kicker',
  h1: '.hero h1',
  strip: (n: number) => `.hero h1 > span:nth-child(${n})`,
  narrator: '.hero__narrator',
  pitch: '.hero__pitch',
  asks: '.hero .asks',
  actions: '.hero__actions',
  char: '.hero__char',
};

// Desktop: four agents, ~20 s.
const DESKTOP: Step[] = [
  { t: 300, a: 0, do: 'move', sel: S.kicker, text: 'reading the brief' },
  { t: 1300, a: 0, do: 'box', sel: S.kicker },
  { t: 1200, a: 1, do: 'move', sel: S.strip(1), text: 'grid: 4 strips' },
  { t: 2200, a: 0, do: 'move', sel: S.h1, text: 'plan: hero first' },
  { t: 2400, a: 1, do: 'box', sel: S.strip(1) },
  { t: 2900, a: 1, do: 'move', sel: S.strip(2) },
  { t: 3500, a: 1, do: 'box', sel: S.strip(2) },
  { t: 3900, a: 1, do: 'move', sel: S.strip(4) },
  { t: 4400, a: 1, do: 'box', sel: S.strip(3) },
  { t: 4900, a: 1, do: 'box', sel: S.strip(4) },
  { t: 3600, a: 2, do: 'move', sel: S.narrator, text: 'drafting the line' },
  { t: 4700, a: 2, do: 'box', sel: S.narrator },
  { t: 5200, a: 0, do: 'move', sel: S.asks, text: 'plan: the ask' },
  { t: 6200, a: 0, do: 'box', sel: S.asks },
  { t: 6000, a: 2, do: 'move', sel: S.pitch, text: 'copy: pitch, v3' },
  { t: 7200, a: 2, do: 'box', sel: S.pitch },
  { t: 6400, a: 1, do: 'move', sel: S.char, text: 'layout: figure' },
  { t: 7600, a: 1, do: 'box', sel: S.char },
  { t: 8200, a: 1, do: 'move', sel: S.actions, text: 'layout: buttons' },
  { t: 9200, a: 1, do: 'box', sel: S.actions },
  { t: 8000, a: 3, do: 'move', sel: S.strip(4), text: 'polish: contrast' },
  { t: 9300, a: 3, do: 'tick', sel: S.strip(4) },
  { t: 9800, a: 3, do: 'move', sel: S.pitch, text: 'polish: line length' },
  { t: 11000, a: 3, do: 'tick', sel: S.pitch },
  { t: 9800, a: 0, do: 'move', sel: S.char, text: 'plan: review' },
  { t: 10200, a: 2, do: 'move', sel: S.asks, text: 'copy: dates checked' },
  { t: 11600, a: 2, do: 'tick', sel: S.asks },
  { t: 11600, a: 3, do: 'move', sel: S.actions, text: 'polish: focus rings' },
  { t: 12800, a: 3, do: 'tick', sel: S.actions },
  { t: 12000, a: 1, do: 'move', sel: S.kicker, text: 'layout: mobile pass' },
  { t: 13200, a: 1, do: 'tick', sel: S.kicker },
  { t: 13400, a: 0, do: 'say', text: 'plan: ship it' },
  { t: 14600, a: 0, do: 'tick', sel: S.char },
  { t: 16000, a: -1, do: 'outro' },
];

// Phone: two agents, ~15 s, only on what the first screen shows.
const MOBILE: Step[] = [
  { t: 300, a: 0, do: 'move', sel: S.strip(1), text: 'plan: hero first' },
  { t: 1400, a: 0, do: 'box', sel: S.strip(1) },
  { t: 1000, a: 1, do: 'move', sel: S.strip(2), text: 'copy: headline' },
  { t: 2200, a: 1, do: 'box', sel: S.strip(2) },
  { t: 2400, a: 0, do: 'move', sel: S.strip(4), text: 'layout: strips' },
  { t: 3400, a: 0, do: 'box', sel: S.strip(3) },
  { t: 3800, a: 0, do: 'box', sel: S.strip(4) },
  { t: 3600, a: 1, do: 'move', sel: S.narrator, text: 'copy: the line' },
  { t: 4800, a: 1, do: 'box', sel: S.narrator },
  { t: 5000, a: 0, do: 'move', sel: S.asks, text: 'plan: the ask' },
  { t: 6100, a: 0, do: 'box', sel: S.asks },
  { t: 6400, a: 1, do: 'move', sel: S.actions, text: 'copy: buttons' },
  { t: 7600, a: 1, do: 'box', sel: S.actions },
  { t: 8200, a: 0, do: 'move', sel: S.strip(4), text: 'polish: contrast' },
  { t: 9300, a: 0, do: 'tick', sel: S.strip(4) },
  { t: 9600, a: 1, do: 'move', sel: S.asks, text: 'check: dates' },
  { t: 10700, a: 1, do: 'tick', sel: S.asks },
  { t: 11000, a: 0, do: 'say', text: 'ship it' },
  { t: 12000, a: -1, do: 'outro' },
];
const OUTRO_MS = 2600;

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const pop = (k: number) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);

const arrow = (fill: string) =>
  `<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z" fill="${fill}" stroke="#10231d" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

export function initAgentsBuild(): void {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero || document.documentElement.lang !== 'en') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  hero.classList.add('ab-host');
  const layer = document.createElement('div');
  layer.className = 'ab-layer';
  layer.setAttribute('aria-hidden', 'true');
  const dock = document.createElement('div');
  dock.className = 'ab-dock';
  dock.innerHTML =
    '<span class="ab-note" hidden><span class="ab-long">Illustration · scripted agents, not a live build</span><span class="ab-short">illustration</span></span>' +
    '<button type="button" class="ab-skip" hidden>Skip</button>' +
    '<button type="button" class="ab-replay" hidden>↻ Replay the build</button>';
  hero.append(layer, dock);
  const note = dock.querySelector<HTMLElement>('.ab-note')!;
  const skipBtn = dock.querySelector<HTMLButtonElement>('.ab-skip')!;
  const replayBtn = dock.querySelector<HTMLButtonElement>('.ab-replay')!;

  let raf = 0;
  let running = false;

  const seen = () => {
    try {
      return localStorage.getItem(KEY) === '1';
    } catch {
      return true;
    }
  };
  const markSeen = () => {
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* private mode: fine */
    }
  };

  const showIdle = () => {
    note.hidden = true;
    skipBtn.hidden = true;
    replayBtn.hidden = false;
  };

  const interrupt = () => stop();
  const EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'] as const;
  const listen = (on: boolean) =>
    EVENTS.forEach((e) =>
      on ? window.addEventListener(e, interrupt, { passive: true, capture: true }) : window.removeEventListener(e, interrupt, true),
    );

  function stop() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    listen(false);
    layer.classList.remove('is-on');
    window.setTimeout(() => {
      if (!running) layer.replaceChildren();
    }, 450);
    showIdle();
  }

  function play() {
    if (running || reduce.matches) return;
    running = true;
    markSeen();
    layer.replaceChildren();
    const phone = window.innerWidth < 760;
    const script = (phone ? MOBILE : DESKTOP).slice().sort((x, y) => x.t - y.t);
    const used = phone ? [AGENTS[0], AGENTS[2]] : AGENTS;
    const box = layer.getBoundingClientRect();
    const W = box.width;
    const H = Math.min(box.height, window.innerHeight - Math.max(0, box.top));

    // Target rect in layer coordinates, or null if hidden or below the first screen.
    const rectOf = (sel: string) => {
      const el = hero.querySelector<HTMLElement>(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      const x = r.left - box.left;
      const y = r.top - box.top;
      if (y > H - 20) return null;
      return { x, y, w: r.width, h: r.height };
    };

    // Cursors come in from the top-right corner, where the dock sits.
    const cursors = used.map((ag, i) => {
      const el = document.createElement('div');
      el.className = 'ab-cursor';
      el.innerHTML = `${arrow(ag.bg)}<span class="ab-chip" style="background:${ag.bg};color:${ag.fg}">${ag.name}</span>`;
      layer.append(el);
      const c = { el, chip: el.querySelector<HTMLElement>('.ab-chip')!, ag, x: W - 60 - i * 34, y: -30, o: 1 };
      el.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
      return c;
    });

    const tweens: Tween[] = [];
    const add = (t0: number, d: number, fn: Tween['fn'], done?: () => void) => tweens.push({ t0, d, fn, done });

    const say = (c: (typeof cursors)[number], text: string, t0: number) => {
      const full = `${c.ag.name} · ${text.replace(/^\w+: /, '')}`;
      add(t0, Math.min(700, full.length * 28), (k) => {
        c.chip.textContent = full.slice(0, Math.max(c.ag.name.length, Math.round(full.length * k)));
      });
    };
    const moveTo = (c: (typeof cursors)[number], tx: number, ty: number, t0: number, d = 950) => {
      const fx = c.x;
      const fy = c.y;
      const lift = Math.min(60, Math.hypot(tx - fx, ty - fy) * 0.15);
      add(t0, d, (k) => {
        const e = ease(k);
        c.x = fx + (tx - fx) * e;
        c.y = fy + (ty - fy) * e - Math.sin(Math.PI * k) * lift;
        c.el.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
      });
    };

    const fire = (s: Step, now: number) => {
      if (s.do === 'outro') {
        cursors.forEach((c, i) => {
          say(c, 'done', now + i * 120);
          moveTo(c, W - 60 - i * 34, -40, now + 500 + i * 150, 1100);
        });
        layer.querySelectorAll<HTMLElement>('.ab-box, .ab-tick').forEach((el) => {
          add(now + 700, 900, (k) => (el.style.opacity = String(1 - k)));
        });
        return;
      }
      const c = cursors[s.a];
      if (!c) return;
      if (s.do === 'say') return say(c, s.text, now);
      const r = rectOf(s.sel);
      if (!r) return;
      if (s.do === 'move') {
        moveTo(c, Math.min(W - 140, r.x + r.w * 0.55), r.y + Math.min(r.h * 0.5, 40), now);
        if (s.text) say(c, s.text, now + 300);
        return;
      }
      if (s.do === 'box') {
        const el = document.createElement('div');
        el.className = 'ab-box';
        const pad = 5;
        el.style.cssText = `width:${r.w + pad * 2}px;height:${r.h + pad * 2}px;color:${c.ag.bg}`;
        const bx = r.x - pad;
        const by = r.y - pad;
        layer.append(el);
        add(now, 520, (k) => {
          const e = ease(k);
          el.style.opacity = String(Math.min(1, k * 3) * 0.9);
          el.style.transform = `translate3d(${bx}px,${by}px,0) scale(${Math.min(1, e * 1.6)},${Math.max(0.04, e)})`;
        });
        return;
      }
      // tick
      const el = document.createElement('div');
      el.className = 'ab-tick';
      el.textContent = '✓';
      const tx = Math.min(W - 30, r.x + r.w - 10);
      const ty = Math.max(0, r.y - 12);
      layer.append(el);
      add(now, 420, (k) => {
        el.style.opacity = String(Math.min(1, k * 2));
        el.style.transform = `translate3d(${tx}px,${ty}px,0) rotate(-6deg) scale(${pop(k)})`;
      });
    };

    const end = script[script.length - 1].t + OUTRO_MS;
    let i = 0;
    let start = -1;
    const tick = (now: number) => {
      if (!running) return;
      if (start < 0) start = now;
      const t = now - start;
      while (i < script.length && script[i].t <= t) fire(script[i++], now);
      for (let j = tweens.length - 1; j >= 0; j--) {
        const tw = tweens[j];
        if (now < tw.t0) continue;
        const k = Math.min(1, (now - tw.t0) / tw.d);
        tw.fn(k);
        if (k >= 1) {
          tweens.splice(j, 1);
          tw.done?.();
        }
      }
      if (t >= end) return stop();
      raf = requestAnimationFrame(tick);
    };

    note.hidden = false;
    skipBtn.hidden = false;
    replayBtn.hidden = true;
    layer.classList.add('is-on');
    // Listen once the current event is done, so the click that started a replay does not stop it.
    window.setTimeout(() => running && listen(true), 0);
    raf = requestAnimationFrame(tick);
  }

  skipBtn.addEventListener('click', stop);
  replayBtn.addEventListener('click', () => play());
  reduce.addEventListener?.('change', () => reduce.matches && stop());

  // Autoplay only on a fresh first visit at the top of the page.
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const fresh = !seen() && !location.hash && window.scrollY < 10 && nav?.type !== 'back_forward';
  if (fresh) window.setTimeout(() => (window.scrollY < 10 ? play() : showIdle()), 700);
  else showIdle();
}
