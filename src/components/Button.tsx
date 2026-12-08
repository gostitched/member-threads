import type { ReactNode } from 'react';

/**
 * The contact button: a blue tab with a white square that turns into a circle
 * on hover. Sidejob's yellow "talk to us" button, in Stitched blue.
 */
export default function Button({ href, children, size = 'small', className = '' }: { href: string; children: ReactNode; size?: 'small' | 'medium'; className?: string }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn ${size} ${className}`}
    >
      <span className="btn-icon" aria-hidden />
      <span>{children}</span>
    </a>
  );
}
