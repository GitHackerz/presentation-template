interface LogoProps {
  height?: number
  /** 'color' = brand logo (default), 'white' = inverted for dark backgrounds */
  variant?: 'color' | 'white'
}

export default function Logo({ height = 32, variant = 'color' }: LogoProps) {
  // TODO: Replace with your own logo file in /public/
  // This is a placeholder. Update the src path and alt text.
  return (
    <img
      src="/logo.png"
      alt="Logo"
      height={height}
      style={{
        height,
        width: 'auto',
        flexShrink: 0,
        display: 'block',
        filter: variant === 'white' ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  )
}
