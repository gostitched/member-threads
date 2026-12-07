import { formatDate, type Post } from '@/lib/blog';
import s from './Blog.module.css';

/** Posts as hairline rows: date | title and summary | arrow. */
export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className={s.list}>
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/blog/${p.slug}`} className={s.item}>
            <time dateTime={p.date} className={s.date}>{formatDate(p.date)}</time>
            <span className={s.itemText}>
              <span className={s.itemTitle}>{p.title}</span>
              <span className={s.itemDesc}>{p.description}</span>
            </span>
            <svg className={s.arrow} viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 6h9M6.5 2.5 10 6 6.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
