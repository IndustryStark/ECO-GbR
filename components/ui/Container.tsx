import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps = {
  as?: ElementType
  size?: 'narrow' | 'default' | 'wide'
  className?: string
  children: ReactNode
}

const SIZES = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-[88rem]',
} as const

export function Container({
  as: Tag = 'div',
  size = 'default',
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full px-5 sm:px-8', SIZES[size], className)}>
      {children}
    </Tag>
  )
}
