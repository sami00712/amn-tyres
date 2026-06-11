'use client';
import Link from 'next/link';

export const NavLink = ({
  children,
  active,
  href = '#'
}: {
  children: React.ReactNode;
  active?: boolean;
  href?: string;
}) => (
  <Link
    href={href}
    style={{
      textDecoration: 'none',
      color: active ? 'rgba(255, 255, 255, 1)' : 'rgba(156, 163, 175, 1)',
      fontSize: '16px',
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 700,
      lineHeight: '20px',
      letterSpacing: '1.4px',
      textTransform: 'uppercase',
      transition: 'color 0.2s ease'
    }}
    onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'; }}
    onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'rgba(156, 163, 175, 1)'; }}
  >
    {children}
  </Link>
);
