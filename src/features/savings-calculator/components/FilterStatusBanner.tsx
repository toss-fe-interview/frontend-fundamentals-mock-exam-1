interface FilterStatusBannerProps {
  visible: boolean;
  mode?: 'info' | 'warning';
  message: string;
}

export function FilterStatusBanner({ visible, mode = 'info', message }: FilterStatusBannerProps) {
  if (!visible) {
    return null;
  }

  const stylesByMode: Record<'info' | 'warning', React.CSSProperties> = {
    info: {
      backgroundColor: '#EFF6FF', // light blue
      border: '1px solid #BFDBFE',
      color: '#1D4ED8',
    },
    warning: {
      backgroundColor: '#FEF2F2', // light red
      border: '1px solid #FECACA',
      color: '#B91C1C',
    },
  };

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        ...stylesByMode[mode],
        margin: '16px 20px',
        padding: '12px 16px',
        borderRadius: 8,
        fontSize: 13,
      }}
    >
      {message}
    </div>
  );
}
