import { useEffect } from 'react';

interface ToastProps {
  open: boolean;
  title: string;
  message: string;
  tone?: 'success' | 'danger' | 'info';
  onClose: () => void;
}

export function Toast({
  open,
  title,
  message,
  tone = 'info',
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const timeoutId = window.setTimeout(onClose, 2800);
    return () => window.clearTimeout(timeoutId);
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className={`ui-toast ui-toast--${tone}`} role="status" aria-live="polite">
      <strong>{title}</strong>
      <span>{message}</span>
    </div>
  );
}
