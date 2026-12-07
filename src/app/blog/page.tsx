import type { Metadata } from 'next';
import PostList from '@/components/blog/PostList';
import { POSTS } from '@/lib/blog';
import s from '@/components/blog/Blog.module.css';

export const metadata: Metadata = {
  title: 'Blog | Stitched',
  description: 'How custom apparel works at Stitched: what’s included in the price, how an order runs from idea to delivery, and the garments and decoration we make.',
  alternates: { canonical: '/blog' },
};

/** The blog index: a heading, then the posts as hairline rows, newest first. */
export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className={s.page} aria-labelledby="blog-title">
      <header className={s.head}>
        <h1 id="blog-title" className={s.title}>Blog</h1>
        <p className={s.lede}>How custom apparel works at Stitched, from the price to the finished piece.</p>
      </header>
      <PostList posts={posts} />
    </section>
  );
}
