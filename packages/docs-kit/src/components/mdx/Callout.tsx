import { Info, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

type CalloutType = 'info' | 'success' | 'warning' | 'danger';

const STYLES: Record<CalloutType, { icon: typeof Info; border: string; tint: string; fg: string }> = {
  info:    { icon: Info,          border: '#6366f1', tint: 'color-mix(in oklab, #6366f1 8%, transparent)', fg: '#6366f1' },
  success: { icon: CheckCircle2,  border: '#10b981', tint: 'color-mix(in oklab, #10b981 8%, transparent)', fg: '#059669' },
  warning: { icon: AlertTriangle, border: '#f59e0b', tint: 'color-mix(in oklab, #f59e0b 10%, transparent)', fg: '#d97706' },
  danger:  { icon: XCircle,       border: '#ef4444', tint: 'color-mix(in oklab, #ef4444 9%, transparent)', fg: '#dc2626' },
};

export function Callout({ type = 'info', children }: { type?: CalloutType; children: ReactNode }) {
  const s = STYLES[type] ?? STYLES.info;
  const Icon = s.icon;
  return (
    <div
      className="my-5 flex gap-3 rounded-[var(--radius)] border px-4 py-3 text-[0.92rem] leading-relaxed"
      style={{ borderColor: `color-mix(in oklab, ${s.border} 35%, var(--border))`, background: s.tint }}
    >
      <Icon size={18} className="mt-0.5 shrink-0" style={{ color: s.fg }} />
      <div className="min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </div>
  );
}
