import { BaseComponentProps } from './BaseComponentProps';

export const BackgroundLine = ({
  className = '',
  style = {}
}: BaseComponentProps) => (
  <div
    className={`background ${className}`.trim()}
    style={{
      width: '64px',
      height: '3px',
      backgroundColor: 'rgba(254, 82, 3, 1)',
      boxSizing: 'border-box',
      position: 'relative',
      ...style
    }}
  />
);
