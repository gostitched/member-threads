'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import Button from '@/components/Button';
import OrderButton from '@/components/order-button/OrderButton';
import { APP_URL, REQUEST_FORM_URL } from '@/lib/content';
import s from './Order.module.css';

/**
 * The order panel. SOHub's stepped contact panel, holding the real intake form.
 *
 * Step 1 is a prompt with three pills. They are navigation only: each one opens
 * the form and records nothing, because the form itself is where the order is
 * described. Step 2 frames the dashboard's intake form (embed contract v1, the
 * same document gostitched.com frames), so submissions land straight in the
 * order pipeline. Step 3 is the confirmation the form reports on success.
 *
 * Motion is SOHub's: steps crossfade over 0.3s; on each step the prompt's words
 * rise 4rem with a 0.02s stagger (0.4s, power3.out), then the prompt settles
 * up from its -10rem pull while the body rises into place 0.2s later.
 */

type Step = 'start' | 'form' | 'sent';

/** What the form reports on success: the consultation, when one was booked. */
type SentRequest = {
  booking?: { startsAt: string; endsAt?: string; timezone: string; joinUrl?: string } | null;
  bookingPending?: boolean;
};

const PROMPTS: Record<Step, string> = {
  start: 'A sketch, a photo or a sentence is enough.',
  form: 'Tell us what you want made, your sizes and your deadline.',
  sent: 'Request received.',
};
const STARTS = ['Start with a sketch', 'Start with a photo', 'Start with a sentence'];

// Embed contract v1 (stitched-dashboard/src/modules/embed/contract.ts).
const MIN_HEIGHT = 560;
const MAX_HEIGHT = 25000;
const DEFAULT_HEIGHT = 760;
const PING_INTERVAL_MS = 2000;
const PING_TIMEOUT_MS = 30000;
/** No height from the form by now: the frame was refused or failed to load. */
const FALLBACK_MS = 6000;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function OrderPanel() {
  const [step, setStep] = useState<Step>('start');
  const [sent, setSent] = useState<SentRequest | null>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);
  const moved = useRef(false);

  const go = (next: Step) => {
    const el = stepRef.current;
    if (leaving.current) return;
    moved.current = true;
    if (!el || reducedMotion()) {
      setStep(next);
      return;
    }
    leaving.current = true;
    gsap.to(el, {
      opacity: 0,
      duration: 0.3,
      ease: 'none',
      onComplete: () => {
        leaving.current = false;
        setStep(next);
      },
    });
  };

  useStepEntrance(promptRef, bodyRef, step);

  // Keyboard and screen-reader users land on the new step's prompt.
  useEffect(() => {
    if (moved.current) promptRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => () => {
    if (stepRef.current) gsap.killTweensOf(stepRef.current);
  }, []);

  const onSent = (data: SentRequest) => {
    setSent(data);
    go('sent');
  };

  const words = PROMPTS[step].split(' ');

  return (
    <div className={s.panel}>
      <div key={step} ref={stepRef} className={s.step}>
        {step === 'sent' && (
          <span className={s.check} aria-hidden>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
          </span>
        )}
        <h2 ref={promptRef} className={s.prompt} tabIndex={-1} aria-live={step === 'sent' ? 'polite' : undefined}>
          {words.map((w, i) => (
            <span key={i}>
              <span data-word className={s.word}>{w}</span>
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h2>

        <div ref={bodyRef} className={s.body}>
          {step === 'start' && (
            <div className={s.pills}>
              {STARTS.map((label) => (
                <button key={label} type="button" className={s.pill} onClick={() => go('form')}>
                  {label}
                </button>
              ))}
            </div>
          )}
          {step === 'form' && <OrderFrame onSent={onSent} />}
          {step === 'sent' && <Confirmation sent={sent ?? {}} />}
        </div>
      </div>

      {step === 'form' && (
        <div className={s.navLeft}>
          <button type="button" className={s.navBtn} onClick={() => go('start')}>
            <span className={s.navCircle} aria-hidden>
              <span className={`${s.icon} ${s.iconNormal}`}><BackArrow /></span>
              <span className={`${s.icon} ${s.iconHover}`}><BackArrow /></span>
            </span>
            <span className={s.navLabel}>Go back</span>
          </button>
        </div>
      )}
    </div>
  );
}

/** SOHub's sv(): word rise, then the prompt settles and the body rises in. */
function useStepEntrance(promptRef: RefObject<HTMLElement | null>, bodyRef: RefObject<HTMLElement | null>, step: Step) {
  useEffect(() => {
    const prompt = promptRef.current;
    const body = bodyRef.current;
    if (!prompt || reducedMotion()) return;
    const words = prompt.querySelectorAll('[data-word]');
    const tl = gsap.timeline();
    tl.fromTo(words, { y: '4rem', opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, duration: 0.4, ease: 'power3.out' });
    if (body) {
      tl.addLabel('start');
      tl.to(prompt, { marginBottom: '0rem', duration: 0.4, ease: 'power3.out' }, 'start');
      tl.fromTo(body, { y: '3rem', opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, 'start+=0.2');
    }
    return () => {
      tl.kill();
    };
  }, [promptRef, bodyRef, step]);
}

/**
 * The dashboard's intake form in a frame, with the parent half of embed
 * contract v1, as gostitched.com's RequestForm does it: ping until the form
 * answers, size the frame to the height it reports and ack every height (the
 * form keeps its own scrollbars until it hears one), and show the confirmation
 * when it reports success. If no height arrives within 6s the frame was refused
 * (the dashboard only allows framing from listed origins) or failed, and a link
 * to the form on app.gostitched.com takes its place.
 */
function OrderFrame({ onSent }: { onSent: (data: SentRequest) => void }) {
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

  if (failed) {
    return (
      <div className={s.fallback} role="status">
        <p className={s.fallbackLine}>The order form opens on app.gostitched.com.</p>
        <div className={s.fallbackBtn}><OrderButton label="Open the order form" /></div>
      </div>
    );
  }

  return (
    <div className={s.frameWrap}>
      {!ready && <p className={s.loading} role="status">Loading the order form.</p>}
      <iframe
        ref={frameRef}
        src={REQUEST_FORM_URL}
        title="Stitched order form"
        className={s.frame}
        data-ready={ready}
        style={{ height, minHeight: MIN_HEIGHT }}
      />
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
    'PRODID:-//Stitched//Call//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-${Math.random().toString(36).slice(2)}@stitched`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    'SUMMARY:Call with Stitched',
    ...(b.joinUrl ? [`LOCATION:${b.joinUrl}`, `URL:${b.joinUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}

/** gostitched.com's Submitted copy: the call when one was booked, else how we follow up. */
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
        <a href={icsHref(b)} download="Stitched call.ics" className={s.textLink}>Add to calendar</a>
      </div>
    </div>
  );
}

/** SOHub's back arrow, drawn in currentColor. */
function BackArrow() {
  return (
    <svg viewBox="0 0 16 14" fill="none" aria-hidden>
      <path d="M7.7523 12.5078L2 6.75353L7.7523 0.99921M15.9699 6.75353L2.41088 6.75351" stroke="currentColor" strokeWidth="1.64351" />
    </svg>
  );
}
