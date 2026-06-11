'use client';

export const Button = ({
  children,
  style,
  onClick,
  className = ''
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
  className?: string;
}) => (
  <button
    onClick={onClick}
    className={className}
    style={{
      cursor: 'pointer',
      border: 'none',
      transition: 'all 0.2s ease',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      ...style
    }}
    onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)'; }}
  >
    {children}
  </button>
);
