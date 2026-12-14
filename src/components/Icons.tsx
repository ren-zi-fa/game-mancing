interface IconProps {
  className?: string
}

export function BobberIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="10" y="1" width="2" height="6" fill="currentColor" opacity="0.7" />
      <path d="M12 5c4 0 7 3.2 7 7.2S16 20 12 20s-7-3.8-7-7.8S8 5 12 5Z" fill="currentColor" />
      <path d="M5.4 13.2h13.2c-.3 3.8-3.2 6.8-6.6 6.8s-6.3-3-6.6-6.8Z" fill="#fff4d6" />
      <rect x="18" y="10" width="4" height="2" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

export function CoinIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="6" width="16" height="12" fill="currentColor" />
      <rect x="2" y="8" width="20" height="8" fill="currentColor" opacity="0.55" />
      <rect x="7" y="9" width="10" height="6" fill="#0b2b33" opacity="0.35" />
      <rect x="9" y="10" width="6" height="4" fill="currentColor" />
    </svg>
  )
}

export function TrophyIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4h10v2h3v4a6 6 0 0 1-5 5.9V19h3v2H6v-2h3v-3.1A6 6 0 0 1 4 10V6h3V4Zm10 4v2a4 4 0 0 0 1-2.8V8h-1Zm-10 0H6v1.2A4 4 0 0 0 7 12V8Z" fill="currentColor" />
      <rect x="9" y="6" width="6" height="5" fill="#0b2b33" opacity="0.25" />
    </svg>
  )
}

export function FishIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12c3-4 7-6 11-6 2.4 0 4.6.8 6.4 2L23 5v14l-2.6-3c-1.8 1.2-4 2-6.4 2-4 0-8-2-11-6Z" fill="currentColor" />
      <circle cx="8" cy="11" r="1.5" fill="#0b2b33" opacity="0.6" />
      <path d="M12 8v8" stroke="#0b2b33" strokeWidth="1" opacity="0.25" />
    </svg>
  )
}

export function SoundOnIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4V9Z" fill="currentColor" />
      <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function SoundOffIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4V9Z" fill="currentColor" />
      <path d="M16 9l6 6m0-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4h6.5c1 0 1.5.5 1.5 1.5V20c-.6-.7-1.3-1-2.2-1H4V4Zm16 0h-6.5C12.5 4 12 4.5 12 5.5V20c.6-.7 1.3-1 2.2-1H20V4Z" fill="currentColor" />
      <path d="M6 7h3M6 10h3M15 7h3M15 10h3" stroke="#0b2b33" strokeWidth="1.2" opacity="0.35" />
    </svg>
  )
}

export function QuestionIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm.1 4.5c2.2 0 3.7 1.3 3.7 3.2 0 1.5-.8 2.3-2 3.1-.9.6-1.2 1-1.2 1.9v.4h-2.2v-.6c0-1.5.6-2.4 1.8-3.2.9-.6 1.2-.9 1.2-1.6 0-.7-.6-1.2-1.4-1.2-.8 0-1.4.4-2 1.1l-1.7-1.3c.9-1.3 2.2-1.8 3.8-1.8ZM12 16.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z" fill="currentColor" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 2.8 6.2 6.7.7-5 4.5 1.4 6.6-5.9-3.3-5.9 3.3 1.4-6.6-5-4.5 6.7-.7L12 2Z" fill="currentColor" />
    </svg>
  )
}

export function HookIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 3v9a5 5 0 0 1-10 0v-2" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M1 8l2 3 2-3" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11" y="1" width="4" height="4" fill="currentColor" />
    </svg>
  )
}

export function SparkIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1l2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8Z" fill="currentColor" />
    </svg>
  )
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
