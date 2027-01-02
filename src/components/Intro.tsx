import { IntroControl } from './IntroControl';
import { Logo } from './Logo';

/*
 * Runs before anything is painted. Moving between pages of the site (for example to switch language) skips
 * the opening, and a page whose scripts never arrive still opens by itself.
 */
const guard = `(function(){var i=document.getElementById('intro'),n=performance.getEntriesByType('navigation')[0],t=n&&n.type;
if(t==='back_forward'||(t==='navigate'&&document.referrer.indexOf(location.origin+'/')===0))i.dataset.done='skip';
setTimeout(function(){i.dataset.done=i.dataset.done||'late'},8000)})()`;

/** Opening screen: the wordmark and a thin bar, shown until the first view is ready to move. */
export function Intro() {
  return (
    <>
      <div id="intro" aria-hidden="true" suppressHydrationWarning className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-9 bg-blush text-ink">
        <Logo className="w-40 sm:w-48" />
        <div className="h-1 w-36 overflow-hidden rounded-full bg-ink/10">
          <div className="intro-bar h-full w-full origin-left rounded-full bg-fern" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: guard }} />
      <noscript><style>{'#intro{display:none}.stagger-in>*,.window-in{animation-play-state:running!important}'}</style></noscript>
      <IntroControl />
    </>
  );
}
