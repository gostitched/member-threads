'use client';

import { useMemo, useState } from 'react';
import type { LookbookSet } from '@/lib/catalog/types';
import { PIECE_GROUPS, groupOf, pieceName, setName, type PieceGroup } from '@/lib/inspiration';
import s from './Inspiration.module.css';

/**
 * Get Inspired, after Floema's product listing (Details 28bcfef3): a results line
 * with the piece filters, then a wall of soft cards in three even columns (most sets
 * are pairs). Hovering (or tapping "See back") turns the set round. Browse only:
 * nothing to click through to.
 */
export default function Inspiration({ sets }: { sets: LookbookSet[] }) {
  const [group, setGroup] = useState<PieceGroup | null>(null);

  const groupsPresent = useMemo(
    () => PIECE_GROUPS.filter((g) => sets.some((x) => x.pieces.some((p) => groupOf(p) === g.id))),
    [sets],
  );
  const shown = sets.filter(
    (x) => !group || x.pieces.some((p) => groupOf(p) === group),
  );

  return (
    <>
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
          {shown.map((x) => <SetCard key={x.id} set={x} />)}
        </ul>
      ) : (
        <p className={s.none}>
          No sets with that piece yet.{' '}
          <button type="button" onClick={() => setGroup(null)}>Show all sets</button>
        </p>
      )}
    </>
  );
}

function SetCard({ set }: { set: LookbookSet }) {
  const [back, setBack] = useState(false);
  const hasBack = set.pieces.some((p) => p.back);
  const wide = set.pieces.length > 1;
  const name = setName(set);
  return (
    <li className={s.card} data-wide={wide || undefined} data-back={back || undefined}>
      <p className={s.cardTitle}><span className="sr-only">Concept set: </span>{set.theme} · {name}</p>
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
