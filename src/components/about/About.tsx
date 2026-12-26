'use client';

import Image from 'next/image';
import { ABOUT_STORY as S, FAMILY } from '@/lib/content';
import styles from './About.module.css';

/**
 * The About page, after Oliver Bernotat's About (Details bf66fa8f): a centred
 * heading, then portrait | story | facts in one row.
 *
 * Motion is CSS only, so nothing flashes before scripts load: the title
 * rises out of its mask and the first lines and the photo fade up once.
 */
/** Title concepts: a = inside the story column, b = over the row, left edge, c = centred over a rule. */
export type TitleConcept = 'a' | 'b' | 'c';

/** The story with its named companies linked out (S.links). */
function linked(text: string, at: number) {
  const names = Object.keys(S.links);
  if (!names.length) return text;
  const parts = text.split(new RegExp(`(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`));
  // Only a name's first mention in the story links out.
  const seen = new Set<string>();
  return parts.map((part, i) => {
    if (!S.links[part]) return part;
    const first = !seen.has(part) && S.story.findIndex((p) => p.includes(part)) === at;
    seen.add(part);
    return first ? <a key={i} href={S.links[part]} target="_blank" rel="noopener noreferrer">{part}</a> : part;
  });
}

export default function About({ v = 'a' }: { v?: TitleConcept }) {
  return (
    <article className={styles.page} aria-labelledby="about-title">
      {v !== 'a' && (
        <div className={v === 'b' ? styles.headB : styles.headC}>
          <h1 id="about-title" className={v === 'b' ? styles.titleB : styles.titleC}>
            <span className={styles.rise}><span className="hero-rise" style={{ ['--d' as string]: '0.1s' }}>{S.title}</span></span>
          </h1>
        </div>
      )}

      <div className={styles.row} data-row>
        <div className={styles.side}>
          <figure className={styles.card}>
            <Image className={styles.photo} src={S.photo.src} alt={S.photo.alt} width={800} height={1000} sizes="(max-width: 640px) 58vw, 17vw" priority fetchPriority="high" />
            <figcaption className={styles.sign}>
              <span>{S.sign.name}</span>
              <span>{S.sign.role}</span>
            </figcaption>
          </figure>
          {S.more.map((m, i) => (
            <figure key={m.src} className={`${styles.card} ${styles.more}${i === S.more.length - 1 ? ` ${styles.phoneOnly}` : ''}`} style={{ ['--d' as string]: `${0.3 + i * 0.12}s` }}>
              <Image className={styles.photo} src={m.src} alt={m.alt} width={800} height={1000} sizes="(max-width: 640px) 39vw, 17vw" style={{ objectPosition: m.position }} />
              <figcaption className={styles.sign}>
                <span>{m.sign.name}</span>
                <span>{m.sign.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.story}>
          {v === 'a' && (
            <h1 id="about-title" className={styles.titleA}>
              <span className={styles.rise}><span className="hero-rise" style={{ ['--d' as string]: '0.1s' }}>{S.title}</span></span>
            </h1>
          )}
          {S.story.map((p, i) => (
            <p key={i} className={[i === S.lead ? styles.lead : '', i < 2 ? styles.in : ''].join(' ').trim() || undefined}
              style={i < 2 ? { ['--d' as string]: `${0.2 + i * 0.08}s` } : undefined}>{linked(p, i)}</p>
          ))}
        </div>

        <aside className={styles.facts} aria-label="At a glance">
          {S.facts.map((g) => (
            <section key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </section>
          ))}
          <section className={styles.family}>
            <h2>{S.familyTitle}</h2>
            <ul>
              {FAMILY.map((l) => (
                <li key={l.name}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a>
                </li>
              ))}
            </ul>
          </section>
          {/* The last working photo sits under the facts on desktop, so the photos spread across the page. */}
          {S.more.slice(-1).map((m) => (
            <figure key={m.src} className={`${styles.card} ${styles.more} ${styles.right}`} style={{ ['--d' as string]: '0.5s' }}>
              <Image className={styles.photo} src={m.src} alt={m.alt} width={800} height={1000} sizes="(max-width: 640px) 39vw, 17vw" style={{ objectPosition: m.position }} />
              <figcaption className={styles.sign}>
                <span>{m.sign.name}</span>
                <span>{m.sign.role}</span>
              </figcaption>
            </figure>
          ))}
        </aside>
      </div>
    </article>
  );
}
