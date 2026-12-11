// Small easter eggs for the curious, English home only. No network call, no data.

/** A styled note in the console, for people who open DevTools. Points to the mascot. */
export function initConsoleNote(): void {
  const title = 'font: 700 15px/1.6 "Dela Gothic One", Impact, sans-serif; color: #10231d; background: #ffd23f; padding: 4px 10px;';
  const body = 'font: 400 12px/1.7 "DM Mono", ui-monospace, monospace; color: #1f5a4a;';
  const hint = 'font: 500 12px/1.7 "DM Mono", ui-monospace, monospace; color: #f7f4ec; background: #2f5cf5; padding: 2px 8px;';
  console.log(
    '%cOnce a web developer, always a web developer.%c\nI couldn’t resist hiding a message here.\n\n%cThe mascot has a story: click it, or Tab to it and press Enter.%c\nAnd if you remember the 80s: ↑ ↑ ↓ ↓ ← → ← → B A',
    title,
    body,
    hint,
    body,
  );
}

/**
 * Mascot → cinema mode. A click on the mascot (or Enter / Space once it has focus) closes two
 * curtains and plays the 55-second story video, the same file as the Video section. The clip is
 * only requested at that moment (preload="none" until then). Escape, a click outside the video
 * or the Close button end it; focus stays inside while it is open and returns to the mascot.
 */
export function initStoryCinema(css: string): void {
  const sectionVideo = document.querySelector<HTMLVideoElement>('#story-video');
  const src = sectionVideo?.querySelector<HTMLSourceElement>('source[data-src]')?.dataset.src;
  if (!sectionVideo || !src) return;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const LABEL = 'Play Hamdi’s 55-second story (video)';
  const mascot = document.querySelector<HTMLElement>('.mascot');
  const triggers = ['.mascot__body', '.hero__char']
    .map((s) => document.querySelector<HTMLElement>(s))
    .filter((el): el is HTMLElement => !!el);

  // The mascot's images are decorative (alt=""); its body becomes the button, so the wrapper
  // must not hide it from assistive tech.
  mascot?.removeAttribute('aria-hidden');
  let overlay: HTMLElement | null = null;
  let opener: HTMLElement | null = null;

  const open = (from: HTMLElement) => {
    if (overlay) return;
    opener = from;
    hint.done();
    const o = document.createElement('div');
    overlay = o;
    o.className = 'cin';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-label', 'Hamdi’s 55-second story');
    o.innerHTML =
      '<div class="cin__curtain cin__curtain--l"></div><div class="cin__curtain cin__curtain--r"></div>' +
      '<div class="cin__stage"><video class="cin__video" controls playsinline preload="none" width="1080" height="1350"></video></div>' +
      '<button type="button" class="cin__close" aria-label="Close the video">✕ Close</button>';
    const video = o.querySelector<HTMLVideoElement>('video')!;
    const closeBtn = o.querySelector<HTMLButtonElement>('.cin__close')!;
    video.poster = sectionVideo.poster;
    document.body.append(o);
    root.classList.add('cin-open');
    sectionVideo.pause();

    void o.offsetWidth; // start the curtain transition from its open state
    o.classList.add('is-closed');
    window.setTimeout(
      () => {
        if (overlay !== o) return;
        o.classList.add('is-playing');
        video.src = src;
        video.muted = false;
        // Sound on when the browser allows it; otherwise start muted, controls stay available.
        video.play().catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
        closeBtn.focus();
      },
      reduce.matches ? 300 : 650,
    );
    closeBtn.focus();

    const close = () => {
      if (overlay !== o) return;
      overlay = null;
      video.pause();
      video.removeAttribute('src');
      video.load(); // stop the download
      o.classList.remove('is-playing');
      o.classList.remove('is-closed');
      document.removeEventListener('keydown', onKey, true);
      window.setTimeout(() => {
        o.remove();
        root.classList.remove('cin-open');
      }, reduce.matches ? 300 : 650);
      opener?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Tab') {
        // Keep focus inside: the video controls and the Close button.
        const stops = [video, closeBtn];
        const i = stops.indexOf(document.activeElement as HTMLVideoElement & HTMLButtonElement);
        e.preventDefault();
        stops[(i + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    closeBtn.addEventListener('click', close);
    o.addEventListener('click', (e) => {
      if (e.target !== video && e.target !== closeBtn) close();
    });
  };

  const hint = initStoryHint(triggers);

  for (const el of triggers) {
    el.classList.add('cin-trigger');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', LABEL);
    el.addEventListener('click', () => open(el));
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open(el);
    });
  }

  // While the mascot steps away (near the Video section), take it out of the tab order.
  const body = mascot?.querySelector<HTMLElement>('.mascot__body');
  if (mascot && body) {
    const sync = () => body.setAttribute('tabindex', mascot.classList.contains('is-away') ? '-1' : '0');
    new MutationObserver(sync).observe(mascot, { attributes: true, attributeFilter: ['class'] });
    sync();
  }
}

/**
 * A hint that the mascot can be clicked. Mouse: on hover (or keyboard focus) the figure lifts and
 * gets a yellow paper outline, and a small "▶ my story" tag follows it. Touch screens (no hover): a
 * "▶ tap me" badge appears once, a few seconds after the page is built, and goes at the first touch.
 * Only transform / opacity / filter on fixed or absolute elements: no layout shift.
 */
const HINT_KEY = 'h4md1.storyHint.seen';
function initStoryHint(triggers: HTMLElement[]): { done: () => void } {
  const tag = document.createElement('span');
  tag.className = 'cin-tag';
  tag.setAttribute('aria-hidden', 'true');
  document.body.append(tag);
  let target: HTMLElement | null = null;
  let raf = 0;

  // The mascot moves with the scroll, so the tag follows it frame by frame while shown.
  const follow = () => {
    if (!target) return;
    const r = target.getBoundingClientRect();
    const away = target.closest('.mascot')?.classList.contains('is-away');
    tag.classList.toggle('is-on', !!r.width && !away);
    // Just above the cap, kept inside the window.
    const x = Math.min(Math.max(8, r.left + r.width * 0.5 - tag.offsetWidth / 2), window.innerWidth - tag.offsetWidth - 8);
    const y = Math.min(Math.max(8, r.top - tag.offsetHeight - 6), window.innerHeight - tag.offsetHeight - 8);
    tag.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    raf = requestAnimationFrame(follow);
  };
  const show = (el: HTMLElement, text: string, badge = false) => {
    tag.textContent = text;
    tag.classList.toggle('cin-tag--badge', badge);
    target = el;
    cancelAnimationFrame(raf);
    follow();
  };
  const hide = () => {
    target = null;
    cancelAnimationFrame(raf);
    tag.classList.remove('is-on', 'cin-tag--badge');
  };
  const seen = () => {
    try {
      return localStorage.getItem(HINT_KEY) === '1';
    } catch {
      return true;
    }
  };
  const done = () => {
    hide();
    try {
      localStorage.setItem(HINT_KEY, '1');
    } catch {
      /* private mode */
    }
  };

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  for (const el of triggers) {
    el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(el, '▶ my story'));
    el.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && target === el && hide());
    el.addEventListener('focus', () => el.matches(':focus-visible') && show(el, '▶ my story'));
    el.addEventListener('blur', () => target === el && hide());
  }

  // Touch screens: one badge, once, after the page is built (the agents overlay is gone).
  if (!canHover.matches && !seen()) {
    const visible = () => triggers.find((el) => {
      const r = el.getBoundingClientRect();
      return (
        r.width > 0 && r.bottom > 0 && r.top < window.innerHeight - 140 && r.right > 40 && r.left < window.innerWidth - 40 &&
        getComputedStyle(el).visibility !== 'hidden' && !el.closest('.mascot')?.classList.contains('is-away')
      );
    });
    let tries = 0;
    const tryShow = () => {
      if (seen() || target) return;
      const el = visible();
      if (el && !document.querySelector('.ab-layer') && !document.querySelector('.cin')) {
        show(el, '▶ tap me', true);
        el.classList.add('cin-nudge');
        const stop = () => {
          el.classList.remove('cin-nudge');
          done();
        };
        window.addEventListener('pointerdown', stop, { once: true, capture: true });
      } else if (++tries < 60) window.setTimeout(tryShow, 1500); // e.g. the mascot is still off screen
    };
    window.setTimeout(tryShow, 4000);
  }
  return { done };
}
