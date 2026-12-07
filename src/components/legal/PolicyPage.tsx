import type { Metadata } from 'next';
import { formatDate, getPolicy } from '@/lib/legal';
import s from './Policy.module.css';
import { pageMeta } from '@/lib/seo';

export function policyMetadata(slug: string): Metadata {
  const p = getPolicy(slug);
  return pageMeta(`/${slug}`, `${p.title} | Member Threads`, p.description);
}

/** A policy, laid out like a blog post: title and date on the left, the text on the right. */
export default function PolicyPage({ slug }: { slug: string }) {
  const p = getPolicy(slug);
  return (
    <article className={s.rail}>
      <aside className={s.railSide}>
        <h1 className={s.railTitle}>{p.title}</h1>
        <p className={s.meta}>Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></p>
      </aside>
      <div className={s.railBody}>
        <p className={s.railLede}>{p.lede}</p>
        <div className={s.body}>
          {p.blocks.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              <div>{b.p.map((t) => <p key={t}>{t}</p>)}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
