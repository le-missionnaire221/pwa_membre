import { useState } from 'react'

export default function Avatar({ url }) {
  const [broken, setBroken] = useState(false)
  return (
    <div className="avatar">
      {url && !broken ? (
        <img src={url} alt="Photo de profil" onError={() => setBroken(true)} />
      ) : (
        <svg viewBox="0 0 100 100" role="img" aria-label="Photo de profil non renseignée">
          <defs><linearGradient id="avgr" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d8e8d3" /><stop offset="1" stopColor="#9ab69b" /></linearGradient></defs>
          <rect width="100" height="100" fill="url(#avgr)" />
          <circle cx="50" cy="35" r="17.5" fill="#4d6e50" />
          <path d="M13 101V87c0-19 16-30 37-30s37 11 37 30v14" fill="#4d6e50" />
        </svg>
      )}
    </div>
  )
}
