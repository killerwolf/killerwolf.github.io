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
