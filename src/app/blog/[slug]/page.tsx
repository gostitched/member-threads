import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PostList from '@/components/blog/PostList';
import { POSTS, formatDate, getPost, readTime, type Block, type Post } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';
import s from '@/components/blog/Blog.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | Stitched`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', title: post.title, description: post.description, publishedTime: post.date },
  };
}

const anchor = (h: string) => h.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <section key={i} id={b.h ? anchor(b.h) : undefined}>
          {b.h && <h2>{b.h}</h2>}
          <div>
            {b.p?.filter(Boolean).map((t) => <p key={t}>{t}</p>)}
            {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
          </div>
        </section>
      ))}
    </>
  );
}

const Meta = ({ post }: { post: Post }) => (
  <p className={s.meta}><time dateTime={post.date}>{formatDate(post.date)}</time> · {readTime(post)} min read</p>
);
const CatalogNote = () => (
  <p className={s.note}>Every style in the <a href="/catalog">catalog</a> lists its price per piece, minimum and lead time.</p>
);

/**
 * One post, as a rail: back link, title, date and the post's sections in a sticky
 * left column; the summary and text in a reading column on the right.
 */
export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = POSTS.filter((p) => p.slug !== post.slug);
  const headings = post.blocks.filter((b) => b.h).map((b) => b.h!);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: 'Stitched' },
    publisher: { '@type': 'Organization', name: 'Stitched' },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <article className={s.rail}>
        <aside className={s.railSide}>
          <a href="/blog" className={s.back}>Blog</a>
          <h1 className={s.railTitle}>{post.title}</h1>
          <Meta post={post} />
          {headings.length > 1 && (
            <nav className={s.toc} aria-label="In this post">
              <p>In this post</p>
              <ol>{headings.map((h) => <li key={h}><a href={`#${anchor(h)}`}>{h.replace(/^\d+\.\s*/, '')}</a></li>)}</ol>
            </nav>
          )}
        </aside>
        <div className={s.railBody}>
          <p className={s.railLede}>{post.description}</p>
          <div className={s.body}><Blocks blocks={post.blocks} /></div>
          <CatalogNote />
        </div>
      </article>

      {more.length > 0 && (
        <section className={s.more} aria-labelledby="more-title">
          <h2 id="more-title" className={s.moreTitle}>More from the blog</h2>
          <PostList posts={more} />
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
