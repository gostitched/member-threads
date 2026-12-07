import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Inspiration from '@/components/inspiration/Inspiration';
import { getLookbook } from '@/lib/catalog/api';
import type { LookbookSet } from '@/lib/catalog/types';
import page from '@/components/catalog/page.module.css';

export const metadata: Metadata = {
  title: 'Get Inspired: Bar and Bat Mitzvah Collection Ideas | The Mitzvah Studio',
  description: 'Concept sets for Bar, Bat and B’nai Mitzvah collections: hoodies, sweatpants, jerseys, baby tees and more, by theme. Yours gets designed and made from scratch.',
  alternates: { canonical: '/inspiration' },
};

export const revalidate = 60;

/** A deploy that can't reach the dashboard ships the empty state; at runtime the error stands, so the last good page stays. */
async function loadSets(): Promise<LookbookSet[]> {
  try {
    return await getLookbook();
  } catch (error) {
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      console.error(error);
      return [];
    }
    throw error;
  }
}

const d = (sec: number) => ({ '--d': `${sec}s` }) as CSSProperties;

/** Get Inspired: the dashboard's concept sets as one browsable wall. */
export default async function Page() {
  const sets = await loadSets();
  return (
    <div className={page.page}>
      <header className={page.head}>
        <h1 className={page.title}>
          <span className="mask"><span className="hero-rise" style={d(0.3)}>Get Inspired</span></span>
        </h1>
        <p className={page.lede}>See something you love? Steal it, remix it or ignore it. These are ideas to build off of, not templates. We make anything from scratch, designed around the kid.</p>
      </header>
      {sets.length > 0 ? (
        <Inspiration sets={sets} />
      ) : (
        <p className={page.empty}>New concepts are on the way. Tell us about the kid and we&rsquo;ll design something just for them.</p>
      )}
    </div>
  );
}
