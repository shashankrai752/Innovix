import { ArrowUpRight } from 'lucide-react';
import { EMAIL_HREF } from '../utils/billing';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="innovix-grad-a" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="innovix-grad-b" x1="28" y1="6" x2="8" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path
          d="M16 2.5L28 9.4V17.6L16 10.7L4 17.6V9.4L16 2.5Z"
          fill="url(#innovix-grad-a)"
        />
        <path
          d="M16 14.3L28 21.2V22.6L16 29.5L4 22.6V21.2L16 14.3Z"
          fill="url(#innovix-grad-b)"
          fillOpacity="0.9"
        />
        <path
          d="M16 10.7L22.2 14.3L16 17.9L9.8 14.3L16 10.7Z"
          fill="#06070B"
          fillOpacity="0.85"
        />
        <path
          d="M16 11.9L20.1 14.3L16 16.7L11.9 14.3L16 11.9Z"
          fill="#22D3EE"
        />
      </svg>
      <span
        className={`font-semibold tracking-[0.16em] text-white ${
          compact ? 'text-[15px]' : 'text-base'
        }`}
      >
        INNOVIX
      </span>
    </span>
  );
}

interface EmailLinkProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showArrow?: boolean;
}

export function EmailLink({
  variant = 'primary',
  size = 'md',
  className = '',
  showArrow = false,
}: EmailLinkProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#6366F1] via-[#7562F5] to-[#8B5CF6] text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.65)] hover:brightness-110 active:scale-[0.99] border border-white/15',
    secondary:
      'bg-[#111623] text-slate-100 border border-white/12 hover:border-indigo-400/50 hover:bg-[#161D2E]',
    ghost:
      'bg-transparent text-indigo-300 hover:text-white border border-indigo-400/30 hover:border-indigo-300/60',
  }[variant];

  return (
    <a
      href={EMAIL_HREF}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070B] ${sizeClasses} ${variantClasses} ${className}`}
    >
      <span>Email Us</span>
      {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
