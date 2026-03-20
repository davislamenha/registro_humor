interface SaveIndicatorProps {
  visible: boolean;
}

export function SaveIndicator({ visible }: SaveIndicatorProps) {
  return (
    <div
      className={`save-indicator${visible ? ' save-indicator--visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {visible ? 'Salvo automaticamente ✓' : ''}
    </div>
  );
}
