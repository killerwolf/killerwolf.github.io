// "This page is built by agents": a scripted, optional illustration on the English home.
// A wireframe sketches the page; invented agents (cursors) come and build each piece: paper strips
// cut in and their text typed, buttons dropped, the portrait painted. On the automatic first visit
// the headline stays visible from the first paint (LCP) and is only marked (frame + underline);
// on a Replay it is built like the rest.
// Nothing runs for real: no model, no network call, no data except one localStorage flag.
// One requestAnimationFrame loop; elements only change through opacity / scale / clip-path,
// so their boxes never move (no layout shift). Any visitor action shows the finished page.

// Styles ride with the script (inlined as text) so pages without the overlay carry none of them.
import css from '../styles/agents-build.css?inline';
import { AGENTS, PHONE_AGENTS, PIECES, PORTRAIT, selectorsOf, type Kind, type Piece } from './agents-build-pieces';

const KEY = 'h4md1.agentsBuild.seen';
const PHONE_MAX = 760;

type Tween = { t0: number; d: number; fn: (k: number) => void; res: () => void; rej: (e: unknown) => void };
type Agent = { el: HTMLElement; chip: HTMLElement; name: string; bg: string; x: number; y: number };
type TextRun = { node: Text; spans: HTMLElement[] };
type Built = { el: HTMLElement; def: Piece; kind: Kind; ph?: HTMLElement; texts?: TextRun[] };

class Abort extends Error {}

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const back = (k: number) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
const arrow = (fill: string) =>
  `<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z" fill="${fill}" stroke="#10231d" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

export function initAgentsBuild(): void {
  const root = document.documentElement;
  const hero = document.querySelector<HTMLElement>('.hero');
  (window as unknown as { __abRun?: boolean }).__abRun = true;
  if (!hero || root.lang !== 'en') return void root.classList.remove('ab-pre');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  hero.classList.add('ab-host');
  const dock = document.createElement('div');
  dock.className = 'ab-dock';
  dock.innerHTML =
    '<span class="ab-note" hidden><span class="ab-long">Illustration · scripted agents, not a live build</span><span class="ab-short">illustration</span></span>' +
    '<button type="button" class="ab-skip" hidden>Skip</button>' +
    '<button type="button" class="ab-replay" hidden>↻ Replay the build</button>';
  hero.append(dock);
  const note = dock.querySelector<HTMLElement>('.ab-note')!;
  const skipBtn = dock.querySelector<HTMLButtonElement>('.ab-skip')!;
  const replayBtn = dock.querySelector<HTMLButtonElement>('.ab-replay')!;

  let abort: (() => void) | null = null;

  const markSeen = () => {
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* private mode */
    }
  };
  const showIdle = () => {
    dock.classList.remove('is-playing');
    note.hidden = true;
    skipBtn.hidden = true;
    replayBtn.hidden = reduce.matches;
  };

  // auto = the automatic first visit (headline kept visible); false = Replay / Konami (all rebuilt).
  function play(auto = false) {
    if (abort || reduce.matches) return;
    markSeen();
    const phone = window.innerWidth < PHONE_MAX;
    const pace = phone ? 1.3 : 1;

    // ---------- clock: one rAF drives every tween; abort rejects them all ----------
    const tweens: Tween[] = [];
    let dead = false;
    let raf = 0;
    const tween = (d: number, fn: (k: number) => void = () => {}) =>
      new Promise<void>((res, rej) => {
        if (dead) return rej(new Abort());
        tweens.push({ t0: -1, d: d * pace, fn, res, rej });
      });
    const wait = (d: number) => tween(d);
    const frame = (now: number) => {
      for (const tw of tweens.slice()) {
        if (tw.t0 < 0) tw.t0 = now;
        const k = Math.min(1, (now - tw.t0) / tw.d);
        tw.fn(k);
        if (k >= 1) {
          tweens.splice(tweens.indexOf(tw), 1);
          tw.res();
        }
      }
      if (!dead) raf = requestAnimationFrame(frame);
    };

    // ---------- pieces ----------
    const portrait = PORTRAIT.find((s) => {
      const el = document.querySelector<HTMLElement>(s);
      return !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    });
    const agentOf = (p: Piece) => (phone ? p.phoneAgent : p.agent);
    const pieces: Built[] = [];
    const guarded: HTMLElement[] = [];
    for (const def of PIECES) {
      selectorsOf(def).forEach((s) => document.querySelectorAll<HTMLElement>(s).forEach((el) => guarded.push(el)));
      const sel = def.sel === '@portrait' ? portrait : def.sel;
      if (!sel || agentOf(def) === undefined) continue;
      const kind: Kind = auto && def.keep ? 'mark' : def.kind;
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (el.getClientRects().length) pieces.push({ el, def, kind });
      });
    }
    pieces.forEach((p) => p.kind !== 'mark' && p.el.classList.add('ab-hide'));
    root.classList.remove('ab-pre');

    // Unhide: also drop the site's own pop-in class, so it does not replay over the build.
    const unhide = (el: HTMLElement) => {
      el.classList.remove('ab-hide', 'hm-pop');
      if (el.hasAttribute('data-reveal')) el.classList.add('is-in');
    };
    const restoreText = (p: Built) => {
      p.texts?.forEach(({ node, spans }) => {
        spans[0]?.before(node);
        spans.forEach((s) => s.remove());
      });
      p.texts = undefined;
    };
    const show = (p: Built) => {
      p.ph?.remove();
      if (p.kind === 'mark') return; // never touched
      restoreText(p);
      unhide(p.el);
      p.el.style.removeProperty('clip-path');
      p.el.style.removeProperty('scale');
      p.el.style.removeProperty('opacity');
    };

    // ---------- overlay: wireframe blocks and cursors, in page coordinates ----------
    const layer = document.createElement('div');
    layer.className = 'ab-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
    // Layout box in page coordinates. Offsets ignore transforms, so the site's own pop-in
    // (a scale animation) cannot shrink a piece while it is measured. The fixed mascot is
    // positioned by transform, so it is measured as painted.
    const docRect = (el: HTMLElement) => {
      if (el.closest('.mascot')) {
        const r = el.getBoundingClientRect();
        return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
      }
      let x = 0;
      let y = 0;
      for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };
    const inView = (el: HTMLElement) => {
      const r = docRect(el);
      const top = r.y - window.scrollY;
      return top + r.h > 0 && top < window.innerHeight - 8;
    };

    const place = (c: Agent, x: number, y: number) => {
      c.x = x;
      c.y = y;
      c.el.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const crew: Agent[] = (phone ? PHONE_AGENTS.map((i) => AGENTS[i]) : AGENTS).map((a, i) => {
      const el = document.createElement('div');
      el.className = 'ab-cursor';
      el.innerHTML = `${arrow(a.bg)}<span class="ab-chip" style="background:${a.bg};color:${a.fg}">${a.name}</span>`;
      layer.append(el);
      const c: Agent = { el, chip: el.querySelector<HTMLElement>('.ab-chip')!, name: a.name, bg: a.bg, x: 0, y: 0 };
      place(c, window.innerWidth - 80 - i * 40, window.scrollY - 40);
      return c;
    });
    const moveTo = (c: Agent, x: number, y: number, d = 620) => {
      const fx = c.x;
      const fy = c.y;
      const lift = Math.min(50, Math.hypot(x - fx, y - fy) * 0.12);
      return tween(d, (k) => place(c, fx + (x - fx) * ease(k), fy + (y - fy) * ease(k) - Math.sin(Math.PI * k) * lift));
    };
    const say = (c: Agent, text: string) => {
      const full = `${c.name} · ${text}`;
      tween(Math.min(500, full.length * 18), (k) => {
        c.chip.textContent = full.slice(0, Math.max(c.name.length, Math.round(full.length * k)));
      }).catch(() => {});
    };

    // Wireframe: a grey dashed block where each piece will go.
    const sketch = async (list: Built[], by: Agent) => {
      list.forEach((p) => {
        const r = docRect(p.el);
        const ph = document.createElement('div');
        ph.className = p.kind === 'mark' ? 'ab-ph ab-ph--line' : 'ab-ph';
        ph.style.cssText = `width:${r.w}px;height:${r.h}px;transform:translate3d(${r.x}px,${r.y}px,0);opacity:0`;
        layer.append(ph);
        p.ph = ph;
      });
      say(by, 'sketching wireframe');
      // A fast cascade (~0.5 s); the agents start building meanwhile, so a block already being
      // built is left alone.
      const step = Math.min(30, 350 / Math.max(1, list.length));
      const total = (list.length - 1) * step + 150;
      await tween(total, (k) =>
        list.forEach((p, i) => {
          if (p.ph && !p.ph.classList.contains('is-active')) {
            p.ph.style.opacity = String(Math.min(1, Math.max(0, (k * total - i * step) / 150)));
          }
        }),
      );
    };

    // Text: every character (or word, for long copy) wrapped so it can be typed in place.
    const splitText = (p: Built) => {
      const walker = document.createTreeWalker(p.el, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);
      const total = nodes.reduce((n, t) => n + t.data.length, 0);
      const byWord = total > 170;
      p.texts = [];
      for (const node of nodes) {
        if (!node.data.trim()) continue;
        const parts = byWord ? node.data.split(/(\s+)/).filter(Boolean) : Array.from(node.data);
        const spans = parts.map((s) => {
          const span = document.createElement('span');
          span.className = 'ab-ch';
          span.textContent = s;
          return span;
        });
        node.before(...spans);
        node.remove();
        p.texts.push({ node, spans });
      }
      return p.texts.flatMap((t) => t.spans);
    };
    const typeIn = async (p: Built, c: Agent, units: HTMLElement[]) => {
      const d = Math.min(1500, Math.max(500, units.length * (units.length > 60 ? 22 : 40)));
      let shown = 0;
      await tween(d, (k) => {
        const n = Math.round(units.length * k);
        for (; shown < n; shown++) units[shown].classList.add('on');
        const last = units[Math.max(0, n - 1)]?.getBoundingClientRect();
        if (last) place(c, last.right + window.scrollX - 2, last.top + window.scrollY + last.height * 0.6);
      });
      restoreText(p);
    };

    // Marks drawn over visible text, kept until the outro.
    const box = (cls: string, r: { x: number; y: number; w: number; h: number }, color: string) => {
      const el = document.createElement('div');
      el.className = cls;
      el.style.cssText = `width:${r.w}px;height:${r.h}px;--ab-c:${color}`;
      layer.append(el);
      return el;
    };

    const build = async (p: Built, c: Agent) => {
      const r = docRect(p.el);
      await moveTo(c, r.x + Math.min(r.w * 0.2, 40), r.y + Math.min(r.h * 0.5, 30));
      say(c, p.def.label);
      if (p.ph) {
        p.ph.style.setProperty('--ab-c', c.bg);
        p.ph.classList.add('is-active');
        p.ph.style.opacity = '1';
      }
      const el = p.el;
      const fadePh = () => {
        const ph = p.ph;
        if (ph) tween(300, (k) => (ph.style.opacity = String(1 - k))).then(() => ph.remove(), () => {});
      };
      if (p.kind === 'strip' || p.kind === 'type') {
        const units = splitText(p);
        unhide(el);
        if (p.kind === 'strip') {
          // The paper is cut in from the left, then the words are typed on it.
          await tween(420, (k) => {
            el.style.clipPath = `inset(-12px ${((1 - ease(k)) * 100).toFixed(2)}% -12px -12px)`;
            place(c, r.x + r.w * ease(k), c.y);
          });
          el.style.removeProperty('clip-path');
        }
        fadePh();
        await typeIn(p, c, units);
      } else if (p.kind === 'mark') {
        // The text is already there: frame it, then fill a highlight and an underline across it.
        const pad = 4;
        const fr = { x: r.x - pad, y: r.y - pad, w: r.w + pad * 2, h: r.h + pad * 2 };
        const frame = box('ab-frame', fr, c.bg);
        const glow = box('ab-glow', fr, c.bg);
        const line = box('ab-line', { x: fr.x, y: fr.y + fr.h + 3, w: fr.w, h: 4 }, c.bg);
        const at = (el2: HTMLElement, x: number, y: number, sx: number, sy = 1) =>
          (el2.style.transform = `translate3d(${x}px,${y}px,0) scale(${sx},${sy})`);
        at(glow, fr.x, fr.y, 0);
        at(line, fr.x, fr.y + fr.h + 3, 0);
        fadePh();
        await tween(300, (k) => {
          const e = ease(k);
          at(frame, fr.x, fr.y, Math.max(0.02, e), Math.max(0.08, Math.min(1, e * 1.6)));
          frame.style.opacity = String(Math.min(1, k * 3));
        });
        const d = Math.min(1300, Math.max(550, r.w * 1.4));
        await tween(d, (k) => {
          const e = ease(k);
          at(glow, fr.x, fr.y, e);
          at(line, fr.x, fr.y + fr.h + 3, e);
          place(c, fr.x + fr.w * e, fr.y + fr.h - 6);
        });
        tween(400, (k) => {
          frame.style.opacity = String(1 - k);
          glow.style.opacity = String(0.28 * (1 - k));
        }).then(() => (frame.remove(), glow.remove()), () => {});
      } else if (p.kind === 'pop') {
        el.style.opacity = '0';
        unhide(el);
        fadePh();
        await tween(420, (k) => {
          el.style.opacity = String(Math.min(1, k * 3));
          el.style.scale = String(0.5 + 0.5 * back(k));
        });
      } else {
        // paint: revealed bottom-up, the cursor sweeping along the wet edge.
        el.style.clipPath = 'inset(100% 0 0 0)';
        unhide(el);
        fadePh();
        await tween(1600, (k) => {
          const e = ease(k);
          el.style.clipPath = `inset(${((1 - e) * 100).toFixed(2)}% 0 0 0)`;
          const sweep = (Math.sin(k * Math.PI * 7) + 1) / 2;
          place(c, r.x + r.w * (0.15 + 0.7 * sweep), r.y + r.h * (1 - e));
        });
      }
      show(p);
    };

    const runCrew = (list: Built[]) =>
      Promise.all(
        crew.map(async (c, i) => {
          await wait(i * 120);
          for (const p of list.filter((q) => agentOf(q.def) === i)) await build(p, c);
        }),
      );

    const scrollTo = (y: number, d: number) => {
      const from = window.scrollY;
      return tween(d, (k) => window.scrollTo({ top: from + (y - from) * ease(k), behavior: 'instant' }));
    };

    const script = async () => {
      const phase1 = pieces.filter((p) => p.def.phase === 1);
      phase1.filter((p) => !inView(p.el)).forEach(show);
      const now1 = phase1.filter((p) => inView(p.el));
      sketch(now1, crew[0]).catch(() => {});
      await runCrew(now1);

      const story = document.querySelector<HTMLElement>('#story');
      const phase2 = pieces.filter((p) => p.def.phase === 2);
      if (!phone && story && phase2.length) {
        await wait(300);
        crew.forEach((c) => say(c, 'next section'));
        const navH = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 70;
        await scrollTo(docRect(story).y - navH, 1300);
        phase2.filter((p) => !inView(p.el)).forEach(show);
        const now2 = phase2.filter((p) => inView(p.el));
        sketch(now2, crew[0]).catch(() => {});
        await runCrew(now2);
        await wait(700);
        crew.forEach((c) => say(c, 'back to the top'));
        await scrollTo(0, 1300);
      } else {
        phase2.forEach(show);
      }

      const lines = [...layer.querySelectorAll<HTMLElement>('.ab-line')];
      tween(700, (k) => lines.forEach((l) => (l.style.opacity = String(1 - k)))).catch(() => {});
      crew.forEach((c, i) => {
        say(c, 'done');
        moveTo(c, window.innerWidth - 80 - i * 40, window.scrollY - 60, 1000).catch(() => {});
      });
      await wait(1100);
    };

    // ---------- start / stop ----------
    const EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    const interrupt = () => stopRun();
    const listen = (on: boolean) =>
      EVENTS.forEach((e) =>
        on
          ? window.addEventListener(e, interrupt, { passive: true, capture: true })
          : window.removeEventListener(e, interrupt, true),
      );

    const stopRun = () => {
      if (dead) return;
      dead = true;
      cancelAnimationFrame(raf);
      tweens.splice(0).forEach((t) => t.rej(new Abort()));
      listen(false);
      pieces.forEach(show);
      guarded.forEach((el) => el.classList.remove('ab-hide'));
      root.classList.remove('ab-pre');
      layer.classList.remove('is-on');
      window.setTimeout(() => layer.remove(), 400);
      if (abort === stopRun) abort = null;
      showIdle();
    };
    abort = stopRun;

    const navBottom = document.querySelector<HTMLElement>('.nav')?.getBoundingClientRect().bottom ?? 70;
    dock.style.setProperty('--ab-top', `${Math.max(8, navBottom + 8)}px`);
    dock.classList.add('is-playing');
    note.hidden = false;
    skipBtn.hidden = false;
    replayBtn.hidden = true;
    layer.classList.add('is-on');
    // Listen once the current event is done, so the click that started a replay does not stop it.
    window.setTimeout(() => !dead && listen(true), 0);
    raf = requestAnimationFrame(frame);
    script().then(
      () => stopRun(),
      (e) => {
        if (!(e instanceof Abort)) console.error(e);
        stopRun();
      },
    );
    // Hard ceiling: whatever happens, the finished page is back within a minute.
    window.setTimeout(stopRun, 60000);
  }

  skipBtn.addEventListener('click', () => abort?.());
  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    play();
  });
  reduce.addEventListener?.('change', () => reduce.matches && abort?.());

  // Konami code (↑ ↑ ↓ ↓ ← → ← → B A) replays the build, like the Replay button.
  const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  let typed: string[] = [];
  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    if (t?.closest('input, textarea, select, [contenteditable]')) return;
    typed = [...typed, e.key.toLowerCase()].slice(-KONAMI.length);
    if (abort || typed.join() !== KONAMI.join()) return;
    typed = [];
    // The arrow keys may still be smooth-scrolling the page: let that settle, back to the top, then
    // start (later than this keydown, so it does not count as interrupting the replay).
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      play();
    }, 350);
  });

  // Autoplay only when the first-paint guard decided so (first visit, top of page, no reduced motion).
  // Fonts change the layout, so wait for them (at most 0.8 s, the pieces stay hidden meanwhile).
  if (root.dataset.abAuto === '1' && !reduce.matches) {
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fonts, new Promise((r) => window.setTimeout(r, 800))]).then(() => {
      if (window.scrollY < 10 && !reduce.matches) play(true);
      else {
        root.classList.remove('ab-pre');
        showIdle();
      }
    });
  } else {
    root.classList.remove('ab-pre');
    showIdle();
  }
}
