export function BrandLogo({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Instagram logo">
          <defs>
            <linearGradient id="ig-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#feda75" />
              <stop offset="30%" stopColor="#fa7e1e" />
              <stop offset="60%" stopColor="#d62976" />
              <stop offset="100%" stopColor="#962fbf" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="84" height="84" rx="24" fill="url(#ig-gradient)" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#fff" strokeWidth="8" opacity="0.9" />
          <circle cx="50" cy="50" r="10" fill="#fff" />
          <circle cx="72" cy="28" r="6" fill="#fff" />
        </svg>
      )
    case "tiktok":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="TikTok logo">
          <path d="M36 24c0 0 18-6 26 10 0 0 4 8 0 14s-10 10-18 10H42v20s0 6 8 6 18-6 18-20V42s6 4 12 4V36s-4 0-6-2c0 0-4-2-4-6V22H44s-8 2-8 8Z" fill="#00F2EA" />
          <path d="M36 24c0 0 18-6 26 10 0 0 4 8 0 14s-10 10-18 10H42v20s0 6 8 6 18-6 18-20V42s6 4 12 4V36s-4 0-6-2c0 0-4-2-4-6V22H44s-8 2-8 8Z" fill="#FE2C55" opacity="0.8" transform="translate(4 4)" />
          <path d="M36 24c0 0 18-6 26 10 0 0 4 8 0 14s-10 10-18 10H42v20s0 6 8 6 18-6 18-20V42s6 4 12 4V36s-4 0-6-2c0 0-4-2-4-6V22H44s-8 2-8 8Z" fill="#fff" opacity="0.95" transform="translate(8 8)" />
        </svg>
      )
    case "youtube":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="YouTube logo">
          <rect x="12" y="24" width="76" height="52" rx="18" fill="#FF0000" />
          <polygon points="42,38 66,50 42,62" fill="#fff" />
        </svg>
      )
    case "facebook":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Facebook logo">
          <rect x="10" y="10" width="80" height="80" rx="18" fill="#1877F2" />
          <path d="M56 30h10v-8H56c-8 0-12 4-12 12v6h-8v12h8v28h14V52h10l2-12H58v-6c0-2 0-4 2-6s4-2 6-2Z" fill="#fff" />
        </svg>
      )
    case "x":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="X logo">
          <rect x="10" y="10" width="80" height="80" rx="18" fill="#000" />
          <path d="M33 28l34 44M67 28L33 72" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
        </svg>
      )
    case "spotify":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Spotify logo">
          <circle cx="50" cy="50" r="40" fill="#1ED760" />
          <path d="M34 42.5c10-5.5 24-5.3 32 0.7" stroke="#000" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.95" />
          <path d="M34 51.5c11-6 26-5.6 34 0.8" stroke="#000" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.95" />
          <path d="M34 60.5c12-6.5 28-6.2 36 1" stroke="#000" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.95" />
        </svg>
      )
    case "apple-music":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Apple Music logo">
          <defs>
            <linearGradient id="am-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FA3E92" />
              <stop offset="100%" stopColor="#9928FF" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="80" height="80" rx="22" fill="url(#am-gradient)" />
          <path d="M46 30v28.5c0 5.5 3.3 9 8.5 9 5.5 0 9.5-3.5 9.5-9V40l9-2.8v-9L56 29v-2.5c0-6.3-4.6-9.9-9.5-9.9-5 0-9.5 3.5-9.5 9.5V30Z" fill="#fff" />
        </svg>
      )
    case "soundcloud":
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="SoundCloud logo">
          <defs>
            <linearGradient id="sc-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF8800" />
              <stop offset="100%" stopColor="#FF4A00" />
            </linearGradient>
          </defs>
          <rect x="10" y="24" width="80" height="50" rx="20" fill="url(#sc-gradient)" />
          <path d="M28 56h6v18h-6zM36 50h6v24h-6zM44 45h6v29h-6zM52 42h6v32h-6zM60 40h6v34h-6zM68 40h6v34h-6z" fill="#fff" />
          <path d="M74 46c6 0 10 4.5 10 10s-4 10-10 10H52v-20h22Z" fill="#fff" />
        </svg>
      )
    default:
      return <span className={className} />
  }
}
