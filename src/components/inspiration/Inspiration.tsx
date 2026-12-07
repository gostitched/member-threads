'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import type { LookbookSet } from '@/lib/catalog/types';
import { GROUP_OF, PIECE_GROUPS, pieceName, setName, themeColors, type PieceGroup } from '@/lib/inspiration';
import s from './Inspiration.module.css';

/**
 * Get Inspired, after Floema's product listing (Details 28bcfef3): a row of
 * picture cards that filter by theme, a results line with the piece filters, then
 * a wall of soft cards in three even columns (most sets are pairs). Each
 * card's theme tag fills with the theme's colour on hover; hovering (or tapping
 * "See back") turns the set round. Browse only: nothing to click through to.
 */
export default function Inspiration({ sets }: { sets: LookbookSet[] }) {
  const colors = useMemo(() => themeColors(sets), [sets]);
  const themes = Object.keys(colors);
  const [theme, setTheme] = useState<string | null>(null);
  const [group, setGroup] = useState<PieceGroup | null>(null);

  const groupsPresent = useMemo(
    () => PIECE_GROUPS.filter((g) => sets.some((x) => x.pieces.some((p) => GROUP_OF[p.kind] === g.id))),
    [sets],
  );
  const shown = sets.filter(
    (x) => (!theme || x.theme === theme) && (!group || x.pieces.some((p) => GROUP_OF[p.kind] === group)),
  );

  return (
    <>
      <section className={s.filters} aria-label="Filter by theme">
        <p className={s.label}>Filter <span>by Theme</span></p>
        <div className={s.themes}>
          {themes.map((t) => {
            const cover = sets.find((x) => x.theme === t)!.pieces[0];
            const on = theme === t;
            return (
              <button
                key={t}
                type="button"
                className={s.theme}
                aria-pressed={on}
                onClick={() => setTheme(on ? null : t)}
                style={{ '--tag': colors[t] } as CSSProperties}
              >
                <span className={s.themeArt}>
                  <img src={cover.front.thumbUrl} alt="" loading="lazy" decoding="async" />
                </span>
                <span className={s.themeName}>{t}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className={s.bar}>
        <p className={s.count} aria-live="polite">
          Showing {shown.length} of {sets.length} sets
        </p>
        <div className={s.pieces} role="group" aria-label="Filter by piece">
          <button type="button" aria-pressed={!group} onClick={() => setGroup(null)}>All pieces</button>
          {groupsPresent.map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(group === g.id ? null : g.id)}>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <ul className={s.wall}>
          {shown.map((x) => <SetCard key={x.id} set={x} color={colors[x.theme]} />)}
        </ul>
      ) : (
        <p className={s.none}>
          No sets match both filters.{' '}
          <button type="button" onClick={() => { setTheme(null); setGroup(null); }}>Show all sets</button>
        </p>
      )}
    </>
  );
}

function SetCard({ set, color }: { set: LookbookSet; color: string }) {
  const [back, setBack] = useState(false);
  const hasBack = set.pieces.some((p) => p.back);
  const wide = set.pieces.length > 1;
  const name = setName(set);
  return (
    <li className={s.card} data-wide={wide || undefined} data-back={back || undefined} style={{ '--tag': color } as CSSProperties}>
      <div className={s.cardHead}>
        <p className={s.cardTitle}><span className="sr-only">Concept set: </span>{name}</p>
        <span className={s.tag}>{set.theme}</span>
      </div>
      <div className={s.art}>
        {set.pieces.map((p) => (
          // Each piece keeps its own shape; a pair shares one height, like a flat lay.
          <div key={p.id} className={s.piece} style={{ flex: `${p.w / p.h} 1 0` }}>
            <img className={s.front} src={p.front.thumbUrl} alt={`${pieceName(p)}, front`} loading="lazy" decoding="async" />
            {p.back && <img className={s.back} src={p.back.thumbUrl} alt={`${pieceName(p)}, back`} loading="lazy" decoding="async" />}
          </div>
        ))}
      </div>
      {hasBack && (
        <button type="button" className={s.flip} aria-pressed={back} onClick={() => setBack((b) => !b)}>
          {back ? 'See front' : 'See back'}<span className="sr-only"> of {name}</span>
        </button>
      )}
    </li>
  );
}
