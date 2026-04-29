import type { ReactNode } from 'react'

type Variant = 'teal' | 'coral' | 'navy' | 'white'

const variantClass: Record<Variant, string> = {
  teal:  'gradient-text-teal',
  coral: 'gradient-text-coral',
  navy:  'gradient-text-navy',
  white: 'gradient-text-white',
}

export default function GradientText({
  children, variant = 'teal', className = '', as: Tag = 'span',
}: { children: ReactNode; variant?: Variant; className?: string; as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p' }) {
  return <Tag className={`${variantClass[variant]} ${className}`}>{children}</Tag>
}
