import { BaseComponentProps } from './BaseComponentProps';

export const QuoteMark = ({
  children = '"',
  style = {}
}: BaseComponentProps) => (
  <div
    style={{
      width: '360px',
      height: '58.59px',
      display: 'flex',
      flexDirection: 'column',
      paddingBottom: '0.59px',
      boxSizing: 'border-box',
      position: 'relative',
      ...style
    }}
  >
    <span
      style={{
        width: '39.98px',
        height: '58px',
        color: 'rgba(254, 82, 3, 1)',
        boxSizing: 'content-box',
        fontSize: '72px',
        fontFamily: '"Georgia", serif',
        fontWeight: 700,
        lineHeight: '57.6px',
        letterSpacing: '0px',
        textAlign: 'left'
      }}
    >
      {children}
    </span>
  </div>
);
