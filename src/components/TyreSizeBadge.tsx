'use client';

export const TyreSizeBadge = ({
  label,
  selected,
  onClick
}: {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}) => (
  <div
    onClick={onClick}
    style={{
      width: '87.5px',
      height: '17.6px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: selected ? 'rgba(254, 82, 3, 1)' : 'rgba(36, 36, 36, 1)',
      borderColor: selected ? 'rgba(254, 82, 3, 1)' : 'rgba(51, 51, 51, 1)',
      borderStyle: 'solid',
      borderWidth: '0.43px',
      boxSizing: 'border-box',
      borderRadius: '5.16px',
      cursor: 'pointer',
      transition: 'transform 0.1s ease, background-color 0.2s ease'
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
  >
    <span
      style={{
        color: 'rgba(255, 255, 255, 1)',
        fontSize: '12px',
        fontFamily: '"Montserrat", sans-serif',
        fontWeight: 600,
        lineHeight: '8.6px',
        textAlign: 'center',
        pointerEvents: 'none'
      }}
    >
      {label}
    </span>
  </div>
);
