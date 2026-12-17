export function ArrowIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  )
}

export function BrandLogo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-[10px] ${className}`}>
      <svg className="size-[30px] shrink-0" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" />
        <path d="M10.5 17h15v5.5c0 4.4-3.3 7.5-7.5 7.5s-7.5-3.1-7.5-7.5V17Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M25.5 19.5h2.2c2.2 0 3.8 1.5 3.8 3.5s-1.6 3.5-3.8 3.5h-2.4" stroke="currentColor" strokeWidth="1.4" />
        <path d="M15 13c-1.3-1.7-.2-3.1.9-4.3M20 13c-1.3-1.7-.2-3.1.9-4.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span>SEREIN</span>
    </span>
  )
}
