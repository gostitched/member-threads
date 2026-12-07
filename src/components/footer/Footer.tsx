'use client';

import { usePathname } from 'next/navigation';
import OrderButton from '../order-button/OrderButton';
import { CLOSING, EMAIL, INSTAGRAM, LABELS, NAV } from '@/lib/content';
import s from './Footer.module.css';

/**
 * Site footer, after Aside's (aside.computer, from the owner's saved Details piece),
 * toned to Member Threads: a slim cream band with the closing line left and the
 * order button right, then the wordmark and link columns under small labels,
 * then a hairline with the copyright and policies left and the Stitched Group
 * credit right. One Instagram account: Member Threads' own.
 *
 * The card is left off /order, whose headline is the same line beside the form.
 */
export default function Footer() {
  const path = usePathname();
  const [first, ...rest] = CLOSING.line.split(/(?<=\.)\s+/);
  const handle = INSTAGRAM.replace(/\/+$/, '').split('/').pop();
  // The rest of the Stitched family: never this site itself.
  const family = LABELS.filter((l) => !/memberthreads/i.test(l.url));

  return (
    <footer className={s.footer}>
      {path !== '/order' && (
        <div className={s.card}>
          <p className={s.line}>
            <span>{first}</span> <span>{rest.join(' ')}</span>
          </p>
          <OrderButton />
        </div>
      )}

      <nav className={s.cols} aria-label="Footer">
        <a href="/" className={s.logo} aria-label="Member Threads, home">
          <img src="/mt-logo.svg" alt="" width={352} height={144} />
        </a>
        <div className={s.col}>
          <p className={s.label}>Member Threads</p>
          <ul>
            {NAV.filter((n) => n.label !== 'Process').map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div className={s.col}>
          <p className={s.label}>The Stitched Family</p>
          <ul>
            {family.map((l) => (
              <li key={l.url}><a href={l.url} target="_blank" rel="noopener"><span>{withArrow(l.name)}</span></a></li>
            ))}
          </ul>
        </div>
        <div className={s.col}>
          <p className={s.label}>Contact</p>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li>
              <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label={`@${handle} on Instagram`}>
                <InstagramIcon />@{handle}
              </a>
            </li>
          </ul>
        </div>
      </nav>


      <div className={s.base}>
        <p className={s.legal}>
          <span>© {new Date().getFullYear()} Member Threads</span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/returns">Returns</a>
        </p>
        <a href="https://www.gostitched.com" target="_blank" rel="noopener" className={s.credit}>A Stitched Group company</a>
      </div>
    </footer>
  );
}

/** The Instagram glyph, set before the handle. */
function InstagramIcon() {
  return (
    <svg className={s.ig} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="11.6" cy="4.4" r="0.9" fill="currentColor" />
    </svg>
  );
}

/** A name with the arrow tied to its last word, so a name that wraps never leaves the arrow alone on a line. */
function withArrow(name: string) {
  const i = name.lastIndexOf(' ');
  return (
    <>
      {i > 0 && `${name.slice(0, i)} `}
      <span className={s.nowrap}>{name.slice(i + 1)}<Out /></span>
    </>
  );
}

/** Aside's small north-east arrow after links that leave the site. */
function Out() {
  return (
    <svg className={s.out} viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
      <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
