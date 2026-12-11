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
