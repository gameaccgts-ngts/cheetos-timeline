interface IconProps {
  className?: string
}

export function ExternalLinkIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg 
      className={className} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
      />
    </svg>
  )
}

export function CheetosIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Simplified Cheetos puff shape */}
      <path 
        d="M20 50 Q30 20, 50 25 Q70 20, 80 50 Q70 80, 50 75 Q30 80, 20 50 Z" 
        fill="#FF8C00"
        opacity="0.9"
      />
      <path 
        d="M25 45 Q35 25, 55 30 Q75 25, 75 55 Q65 75, 45 70 Q25 75, 25 45 Z" 
        fill="#FFD700"
        opacity="0.7"
      />
    </svg>
  )
}