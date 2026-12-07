import type { Metadata } from 'next';
import OrderPanel from '@/components/order/OrderPanel';
import { CLOSING } from '@/lib/content';
import s from '@/components/order/Order.module.css';

export const metadata: Metadata = {
  title: 'Start an order | Stitched',
  description: 'Tell us what you want made, your sizes and your deadline. A sketch, a photo or a sentence is enough.',
};

/** Start an order: the closing line as the headline, then the order panel. */
export default function Page() {
  const lines = CLOSING.line.split(/(?<=\.)\s+/);
  return (
    <section className={s.page} aria-labelledby="order-title">
      <h1 id="order-title" className={s.title}>
        {lines.map((line, i) => (
          <span key={line} className="mask">
            <span className="hero-rise" style={{ ['--d' as string]: `${0.1 + i * 0.08}s` }}>{line}</span>
          </span>
        ))}
      </h1>
      <OrderPanel />
    </section>
  );
}
