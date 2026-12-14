import { useEffect, useState } from 'react';
import { useT } from '../hooks/useLang';

type Status = 'idle' | 'copied' | 'failed';

const LABELS: Record<Status, [string, string]> = {
  idle: ['Copy', 'Copiar'],
  copied: ['Copied', 'Copiado'],
  failed: ['Copy failed', 'Falha ao copiar'],
};

interface CopyFieldProps {
  /** What is being copied, for screen readers. */
  name: string;
  value: string;
}

export default function CopyField({ name, value }: CopyFieldProps) {
  const [status, setStatus] = useState<Status>('idle');
  const t = useT();

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="mt-2 flex items-baseline justify-between gap-5">
      <code className="min-w-0 font-mono text-sm break-words">{value}</code>
      <button type="button" onClick={copy} className="link shrink-0 text-sm">
        <span aria-live="polite">{t(...LABELS[status])}</span>
        <span className="sr-only"> {name}</span>
      </button>
    </div>
  );
}
