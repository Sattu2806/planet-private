export const IceIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8L40 20L32 32L24 20L32 8Z" fill="url(#iceGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <path d="M32 32L40 44L32 56L24 44L32 32Z" fill="url(#iceGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <defs>
      <linearGradient id="iceGradient" x1="32" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#4169e1" stopOpacity="0.6"/>
      </linearGradient>
    </defs>
  </svg>
)

export const WindIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 32C8 32 16 28 24 32C32 36 40 32 48 32" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M8 24C8 24 16 20 24 24C32 28 40 24 48 24" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7"/>
    <path d="M8 40C8 40 16 36 24 40C32 44 40 40 48 40" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7"/>
    <circle cx="52" cy="32" r="4" fill="#00d4ff" opacity="0.8"/>
  </svg>
)

export const BluePlanetIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="24" fill="url(#bluePlanetGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <circle cx="24" cy="28" r="3" fill="#4169e1" opacity="0.6"/>
    <circle cx="40" cy="36" r="2" fill="#8b00ff" opacity="0.5"/>
    <defs>
      <radialGradient id="bluePlanetGradient" cx="32" cy="32" r="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#4169e1" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="#8b00ff" stopOpacity="0.4"/>
      </radialGradient>
    </defs>
  </svg>
)

export const RocketIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8L28 20L32 24L36 20L32 8Z" fill="#00d4ff" stroke="#4169e1" strokeWidth="2"/>
    <rect x="28" y="24" width="8" height="20" fill="#4169e1" stroke="#00d4ff" strokeWidth="2"/>
    <path d="M24 44L28 48L36 48L40 44L32 56L24 44Z" fill="#8b00ff" stroke="#00d4ff" strokeWidth="2"/>
    <circle cx="30" cy="30" r="2" fill="#00d4ff"/>
    <circle cx="34" cy="30" r="2" fill="#00d4ff"/>
  </svg>
)

export const PlanetIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="20" fill="url(#planetGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <ellipse cx="28" cy="28" rx="3" ry="5" fill="#4169e1" opacity="0.6" transform="rotate(-20 28 28)"/>
    <ellipse cx="38" cy="30" rx="2" ry="4" fill="#8b00ff" opacity="0.5" transform="rotate(30 38 30)"/>
    <ellipse cx="32" cy="40" rx="4" ry="2" fill="#00d4ff" opacity="0.4"/>
    <defs>
      <radialGradient id="planetGradient" cx="32" cy="32" r="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4169e1" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#8b00ff" stopOpacity="0.6"/>
      </radialGradient>
    </defs>
  </svg>
)

export const NeptuneIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="22" fill="url(#neptuneGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <path d="M20 28Q32 24 44 28" stroke="#00d4ff" strokeWidth="1.5" fill="none" opacity="0.6"/>
    <path d="M18 36Q32 32 46 36" stroke="#4169e1" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <circle cx="26" cy="30" r="2" fill="#00d4ff" opacity="0.7"/>
    <circle cx="38" cy="34" r="1.5" fill="#4169e1" opacity="0.6"/>
    <defs>
      <radialGradient id="neptuneGradient" cx="32" cy="32" r="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9"/>
        <stop offset="50%" stopColor="#4169e1" stopOpacity="0.7"/>
        <stop offset="100%" stopColor="#8b00ff" stopOpacity="0.5"/>
      </radialGradient>
    </defs>
  </svg>
)

export const EarthIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="22" fill="url(#earthGradient)" stroke="#00d4ff" strokeWidth="2"/>
    <path d="M12 32Q20 28 28 32Q36 36 44 32Q52 28 52 32" stroke="#4169e1" strokeWidth="1.5" fill="none" opacity="0.6"/>
    <path d="M20 20Q32 18 44 20" stroke="#00d4ff" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <path d="M20 44Q32 46 44 44" stroke="#00d4ff" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <ellipse cx="28" cy="28" rx="4" ry="6" fill="#4169e1" opacity="0.4" transform="rotate(-30 28 28)"/>
    <ellipse cx="38" cy="36" rx="3" ry="5" fill="#00d4ff" opacity="0.3" transform="rotate(20 38 36)"/>
    <defs>
      <radialGradient id="earthGradient" cx="32" cy="32" r="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4169e1" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="#4169e1" stopOpacity="0.4"/>
      </radialGradient>
    </defs>
  </svg>
)

export const LightningIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4L16 28H24L20 44L32 20H24L28 4H24Z" fill="url(#lightningGradient)" stroke="#00d4ff" strokeWidth="2" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="lightningGradient" x1="24" y1="4" x2="24" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="1"/>
        <stop offset="100%" stopColor="#4169e1" stopOpacity="0.8"/>
      </linearGradient>
    </defs>
  </svg>
)

