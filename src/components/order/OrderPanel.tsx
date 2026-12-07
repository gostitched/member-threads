'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import Button from '@/components/Button';
import OrderButton from '@/components/order-button/OrderButton';
import { useCollection } from '@/components/catalog/useCollection';
import { APP_URL, EMAIL, HAS_EMBED_KEY, REQUEST_FORM_URL } from '@/lib/content';
import s from './Order.module.css';

/**
 * The order page: the dashboard's intake form, opened straight away, with the
 * styles the visitor picked already added to it.
 *
 * Picks come from `?items=` (the catalog's "Get a quote", a style page's
 * "Start Order") and from the session collection (the header's "Start Order"
 * after adding styles), merged and de-duplicated. They are read once, when the
 * form loads: the frame's address carries them, so changing it later would
 * throw away what the visitor has typed.
 *
 * Layout: a sticky column (headline, picks, what happens next) beside the form.
 * On a phone the form follows the picks, and what happens next comes after it.
 */

export type Pick = { slug: string; name: string; thumb: string | null };

/** What the form reports on success: the consultation, when one was booked. */
type SentRequest = {
  booking?: { startsAt: string; endsAt?: string; timezone: string; joinUrl?: string } | null;
  bookingPending?: boolean;
};

const LEDE = 'Tell us what you have in mind and when you need it. We’ll call you to work out the details.';

/** After the form: only what the site already promises elsewhere. */
const NEXT = [
  { title: 'We get on a call', line: 'We go over your order with you and walk you through how it all works.' },
  { title: 'A designer draws it up', line: 'Send changes until it’s right. Revisions are included.' },
  { title: 'We make it', line: 'Once you approve the design and pay, we start production.' },
];

// Embed contract v1 (stitched-dashboard/src/modules/embed/contract.ts).
const MIN_HEIGHT = 560;
const MAX_HEIGHT = 25000;
const DEFAULT_HEIGHT = 760;
const PING_INTERVAL_MS = 2000;
const PING_TIMEOUT_MS = 30000;
/** No height from the form by now: the frame was refused or failed to load. */
const FALLBACK_MS = 6000;

export default function OrderView({ urlItems, catalog, headline }: { urlItems: string[]; catalog: Pick[]; headline: string }) {
  const { picked } = useCollection();
  const [mounted, setMounted] = useState(false);
  const [sent, setSent] = useState<SentRequest | null>(null);
  const formTop = useRef<HTMLDivElement>(null);
  useEffect(() => setMounted(true), []);

  const bySlug = useMemo(() => new Map(catalog.map((p) => [p.slug, p])), [catalog]);
  const slugs = useMemo(() => {
    const all = [...new Set([...urlItems, ...(mounted ? picked : [])])];
    // Unknown slugs are dropped when the catalog is known; without it, the form does its own matching.
    return bySlug.size ? all.filter((slug) => bySlug.has(slug)) : all;
  }, [urlItems, picked, mounted, bySlug]);
  const picks = slugs.map((slug) => bySlug.get(slug)).filter((p): p is Pick => !!p);

  const onSent = (data: SentRequest) => {
    setSent(data);
    formTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const form = (
    <div ref={formTop} className={s.formSlot}>
      {!mounted ? (
        <p className={s.loading} role="status">Loading the order form.</p>
      ) : sent ? (
        <Sent sent={sent} />
      ) : (
        <OrderFrame items={slugs} onSent={onSent} />
      )}
    </div>
  );

  return (
    <section className={`${s.page} ${s.split}`} aria-labelledby="order-title">
      <aside className={s.side}>
        <div className={s.sideInner}>
          <Headline text={headline} className={s.titleSmall} />
          <p className={s.lede}>{LEDE}</p>
          {picks.length > 0 && <PickList picks={picks} />}
          <div className={s.after}>
            <Steps />
            <EmailLine />
          </div>
        </div>
      </aside>
      <div className={`${s.panel} ${s.panelSplit}`}>{form}</div>
    </section>
  );
}

/** The closing line as the page's headline, one masked line per sentence. */
function Headline({ text, className }: { text: string; className: string }) {
  const lines = text.split(/(?<=\.)\s+/);
  return (
    <h1 id="order-title" className={className}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <span className="sr-only">{' '}</span>}
          <span className="mask">
            <span className="hero-rise" style={{ ['--d' as string]: `${0.1 + i * 0.08}s` }}>{line}</span>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

function Thumb({ p }: { p: Pick }) {
  return (
    <span className={s.thumb} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.thumb && <img src={p.thumb} alt="" />}
    </span>
  );
}

/** The picks as a ruled list, beside the form. */
function PickList({ picks }: { picks: Pick[] }) {
  return (
    <div className={s.pickList}>
      <p className={s.pickLabel}>Starting with <span className={s.count}>{picks.length}</span></p>
      <ul>
        {picks.map((p) => (
          <li key={p.slug} className={s.pickItem}><Thumb p={p} />{p.name}</li>
        ))}
      </ul>
      <a href="/catalog" className={s.textLink}>Add more styles</a>
    </div>
  );
}

function Steps() {
  return (
    <section className={s.stepsList} aria-labelledby="order-next">
      <h2 id="order-next" className={s.stepsTitle}>What happens next</h2>
      <ol>
        {NEXT.map((n, i) => (
          <li key={n.title} className={s.stepItem}>
            <span className={s.stepNum}>{String(i + 1).padStart(2, '0')}</span>
            <span className={s.stepName}>{n.title}</span>
            <span className={s.stepLine}>{n.line}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EmailLine() {
  return (
    <p className={s.email}>
      Rather email? <a href={`mailto:${EMAIL}`} className={s.textLink}>{EMAIL}</a>
    </p>
  );
}

/**
 * The dashboard's intake form in a frame, with the parent half of embed
 * contract v1: ping until the form answers, size the frame to the height it
 * reports and ack every height (the form keeps its own scrollbars until it hears
 * one), and report success. If no height arrives within 6s the frame was refused
 * (the dashboard only allows framing from listed origins) or failed, and a link
 * to the form on app.gostitched.com takes its place, carrying the same picks.
 */
function OrderFrame({ items, onSent }: { items: string[]; onSent: (data: SentRequest) => void }) {
  // Fixed at first render: a new address would reload the form and lose what was typed.
  const [query] = useState(() => (items.length ? `items=${encodeURIComponent(items.join(','))}` : ''));
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(DEFAULT_HEIGHT);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const gotHeight = useRef(false);
  const onSentRef = useRef(onSent);

  useEffect(() => {
    onSentRef.current = onSent;
  });

  useEffect(() => {
    const origin = new URL(APP_URL).origin;

    function onMessage(event: MessageEvent) {
      const frame = frameRef.current;
      // Only our own frame, from the app's origin, may drive anything here.
      if (!frame || event.source !== frame.contentWindow) return;
      if (event.origin !== origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'stitched-form-resize' && typeof data.height === 'number') {
        if (!gotHeight.current) {
          gotHeight.current = true;
          setReady(true);
        }
        const next = Math.min(Math.max(Math.ceil(data.height), MIN_HEIGHT), MAX_HEIGHT);
        setHeight((prev) => (Math.abs(next - prev) > 5 ? next : prev));
        try {
          (event.source as Window).postMessage(
            { type: 'stitched-form-height-ack', height: next, clamped: data.height > MAX_HEIGHT },
            origin
          );
        } catch {
          // A failed ack only costs the frame's own scrollbars.
        }
      }

      if (data.type === 'stitched-form-success') {
        onSentRef.current({ booking: data.booking ?? null, bookingPending: data.bookingPending === true });
      }
    }

    window.addEventListener('message', onMessage);

    // Re-ask for a height until the form answers; some loads miss the first post.
    const started = Date.now();
    const ping = window.setInterval(() => {
      if (gotHeight.current || Date.now() - started > PING_TIMEOUT_MS) {
        window.clearInterval(ping);
        return;
      }
      try {
        frameRef.current?.contentWindow?.postMessage({ type: 'stitched-form-ping' }, origin);
      } catch {
        // Cross-origin frames still accept postMessage; ignore anything else.
      }
    }, PING_INTERVAL_MS);

    const fallback = window.setTimeout(() => {
      if (gotHeight.current) return;
      window.clearInterval(ping);
      setFailed(true);
    }, FALLBACK_MS);

    return () => {
      window.removeEventListener('message', onMessage);
      window.clearInterval(ping);
      window.clearTimeout(fallback);
    };
  }, []);

  if (!HAS_EMBED_KEY) {
    // No Member Threads key yet: framing the form would file the request under
    // another brand, so send people to email instead.
    return (
      <div className={s.fallback} role="status">
        <p className={s.fallbackLine}>Email us what you have in mind and we’ll get back to you.</p>
        <OrderButton label="Email us" href={`mailto:${EMAIL}${items.length ? `?subject=${encodeURIComponent('New collection')}&body=${encodeURIComponent(`Pieces: ${items.join(', ')}`)}` : ''}`} />
      </div>
    );
  }

  if (failed) {
    return (
      <div className={s.fallback} role="status">
        <p className={s.fallbackLine}>The order form opens on app.gostitched.com.</p>
        <OrderButton label="Open the order form" href={`${APP_URL}/request${query ? `?${query}` : ''}`} />
      </div>
    );
  }

  return (
    <div className={s.frameWrap}>
      {!ready && <p className={s.loading} role="status">Loading the order form.</p>}
      <iframe
        ref={frameRef}
        src={query ? `${REQUEST_FORM_URL}&${query}` : REQUEST_FORM_URL}
        title="Member Threads order form"
        className={s.frame}
        data-ready={ready}
        style={{ height, minHeight: MIN_HEIGHT }}
      />
    </div>
  );
}

/** The confirmation the form reports on success. */
function Sent({ sent }: { sent: SentRequest }) {
  return (
    <div className={s.sent} aria-live="polite">
      <span className={s.check} aria-hidden>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      </span>
      <h2 className={s.prompt}>Request received.</h2>
      <Confirmation sent={sent} />
    </div>
  );
}

/** The call's date and time, read in the timezone it was booked in. */
function callParts(b: NonNullable<SentRequest['booking']>) {
  const start = new Date(b.startsAt);
  const end = b.endsAt ? new Date(b.endsAt) : null;
  const f = (d: Date, o: Intl.DateTimeFormatOptions) => {
    try {
      return d.toLocaleString('en-US', { timeZone: b.timezone, ...o });
    } catch {
      return d.toLocaleString('en-US', o);
    }
  };
  const t = { hour: 'numeric', minute: '2-digit' } as const;
  return {
    date: f(start, { weekday: 'long', month: 'long', day: 'numeric' }),
    time: end ? `${f(start, t)} – ${f(end, { ...t, timeZoneName: 'short' })}` : f(start, { ...t, timeZoneName: 'short' }),
  };
}

/** A one-event calendar file for "Add to calendar". */
function icsHref(b: NonNullable<SentRequest['booking']>): string {
  const start = new Date(b.startsAt);
  const end = b.endsAt ? new Date(b.endsAt) : new Date(start.getTime() + 30 * 60_000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Member Threads//Call//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-${Math.random().toString(36).slice(2)}@stitched`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    'SUMMARY:Call with Member Threads',
    ...(b.joinUrl ? [`LOCATION:${b.joinUrl}`, `URL:${b.joinUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}

/** The call when one was booked, else how we follow up. */
function Confirmation({ sent }: { sent: SentRequest }) {
  const b = sent.booking;
  if (!b) {
    return (
      <p className={s.sentLine}>
        {sent.bookingPending ? 'We’ll email you to pick a call time.' : 'We’ll email you to set up a call.'}
      </p>
    );
  }
  const call = callParts(b);
  return (
    <div className={s.call}>
      <p>Call confirmed</p>
      <p>{call.date}</p>
      <p className={s.callTime}>
        {call.time}
        {b.joinUrl ? ' · Google Meet' : ''}
      </p>
      <div className={s.callActions}>
        {b.joinUrl && <Button href={b.joinUrl} className={s.fallbackBtn}>Join on Google Meet</Button>}
        <a href={icsHref(b)} download="Member Threads call.ics" className={s.textLink}>Add to calendar</a>
      </div>
    </div>
  );
}
