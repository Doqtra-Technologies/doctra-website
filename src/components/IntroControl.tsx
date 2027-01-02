'use client';

import { useEffect } from 'react';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* A short minimum so a fast visit does not flash, and a limit so a slow one is never held up for long. */
const SHORTEST = 900;
const LONGEST = 5000;

async function hillsMoving(hills: HTMLElement) {
  while (hills.isConnected && hills.dataset.live === undefined && hills.dataset.still === undefined) await wait(50);
}

/** Fetches the pictures further down once the page is open, so they are there before anyone scrolls to them. */
function warmPictures() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
}

/** Fills the bar as the first view really loads, then opens the page. */
export function IntroControl() {
  useEffect(() => {
    const intro = document.getElementById('intro');
    if (!intro || intro.dataset.done) return;
    let open = true;

    /* Only grass in the banner: the footer's does not start until someone scrolls near it. */
    const hills = document.querySelector<HTMLElement>('[data-hills="banner"]');
    const jobs: Promise<unknown>[] = [document.fonts.ready];
    if (hills) {
      hills.querySelectorAll('img').forEach((img) => jobs.push(img.decode().catch(() => {})));
      jobs.push(hillsMoving(hills));
    }

    let finished = 0;
    const fill = () => intro.style.setProperty('--loaded', String(0.15 + (0.85 * finished) / jobs.length));
    fill();
    jobs.forEach((job) => job.then(() => { finished += 1; if (open) fill(); }));

    Promise.race([Promise.all([...jobs, wait(SHORTEST)]), wait(LONGEST)]).then(async () => {
      if (!open) return;
      intro.style.setProperty('--loaded', '1');
      await wait(300);
      if (!open) return;
      intro.dataset.done = 'open';
      setTimeout(warmPictures, 1500);
    });
    return () => { open = false; };
  }, []);
  return null;
}
