import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'ink' | 'outline' | 'ghost' | 'glass'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE =
  'group relative inline-flex items-center justify-center gap-2.5 font-display font-semibold ' +
  'tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] ' +
  'duration-200 ease-[var(--ease-out-expo)] active:translate-y-px ' +
  'disabled:pointer-events-none disabled:opacity-55'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-solid)] text-white shadow-[0_1px_2px_rgba(10,22,51,0.12),0_12px_28px_-12px_rgba(200,16,46,0.6)] ' +
    'hover:bg-[var(--brand-solid-hover)] hover:shadow-[0_1px_2px_rgba(10,22,51,0.12),0_16px_36px_-12px_rgba(200,16,46,0.7)]',
  ink: 'bg-[var(--color-navy-900)] text-white hover:bg-[var(--color-navy-800)] ' +
    'shadow-[0_12px_28px_-14px_rgba(10,22,51,0.7)]',
  outline:
    'border border-[var(--hairline-strong)] bg-transparent text-[var(--text-strong)] ' +
    'hover:border-[var(--brand)] hover:text-[var(--brand)]',
  ghost:
    'bg-transparent text-[var(--text-body)] hover:bg-[var(--surface-sunken)] hover:text-[var(--text-strong)]',
  glass:
    'glass-ink text-[var(--text-on-ink)] hover:border-[rgba(255,255,255,0.28)] ' +
    'hover:bg-[rgba(255,255,255,0.10)]',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 rounded-[var(--radius-sm)] px-3.5 text-xs',
  md: 'h-11 rounded-[var(--radius-sm)] px-5 text-sm',
  lg: 'h-13 rounded-[var(--radius-md)] px-6 text-[0.9375rem] sm:h-14 sm:px-7',
}

type SharedProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: Omit<SharedProps, 'children'>): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className)
}

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    >
      {children}
    </button>
  )
}

type ButtonLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>

/** For real anchors — `tel:`, `https:`, `mailto:`. Use `Link` for internal routes. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </a>
  )
}
