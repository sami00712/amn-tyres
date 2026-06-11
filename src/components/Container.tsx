import { BaseComponentProps } from './BaseComponentProps';

export const Container = ({
  className = '',
  style = {},
  children
}: BaseComponentProps) => (
  <div
    className={`container ${className}`.trim()}
    style={{
      width: '235.71px',
      height: '15px',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      position: 'relative',
      ...style
    }}
  >
    {children}
  </div>
);
