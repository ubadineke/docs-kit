import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  Palette, Blocks, Rocket, Sparkles, Search, ArrowRight, FileText,
  Zap, Book, Landmark, Calendar, CreditCard, FlaskConical, Globe, Hand,
  KeyRound, SquareTerminal, RotateCw, Shield, Star, Webhook, type LucideIcon,
} from 'lucide-react';

// Maps both simple names and Mintlify/FontAwesome icon names to Lucide icons.
const ICONS: Record<string, LucideIcon> = {
  palette: Palette,
  blocks: Blocks,
  rocket: Rocket,
  sparkles: Sparkles,
  search: Search,
  file: FileText,
  // FontAwesome names used by the migrated Plinth docs:
  bolt: Zap,
  book: Book,
  'building-columns': Landmark,
  calendar: Calendar,
  'credit-card': CreditCard,
  flask: FlaskConical,
  globe: Globe,
  hand: Hand,
  key: KeyRound,
  'rectangle-terminal': SquareTerminal,
  rotate: RotateCw,
  shield: Shield,
  star: Star,
  webhook: Webhook,
};

export function Card({
  title,
  icon,
  href,
  children,
}: {
  title: string;
  icon?: string;
  href?: string;
  children: ReactNode;
}) {
  const Icon = icon ? ICONS[icon] ?? FileText : null;
  const inner = (
    <div className="group relative my-4 rounded-[var(--radius)] border bg-surface px-5 py-4 transition-colors hover:border-brand">
      <div className="flex items-center gap-2.5">
        {Icon && (
          <span
            className="flex size-8 items-center justify-center rounded-md"
            style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}
          >
            <Icon size={17} />
          </span>
        )}
        <h3 className="text-[0.98rem] font-semibold text-fg">{title}</h3>
        {href && <ArrowRight size={15} className="ml-auto text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />}
      </div>
      <div className="mt-2 text-[0.9rem] leading-relaxed text-muted [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </div>
  );

  return href ? <Link href={href} className="no-underline">{inner}</Link> : inner;
}
