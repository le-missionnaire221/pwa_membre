import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { member as mockMember } from './data/mock.js'

const Ctx = createContext(null)
const read = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* stockage indisponible */ }
}

// Profil fictif gardé dans le navigateur.
// À remplacer par GET /api/members/me et PATCH /api/members/me.
export function AuthProvider({ children }) {
  const [member, setMember] = useState(() => ({ ...mockMember, ...read('gesabar.member', {}) }))

  const updateMember = useCallback((patch) => {
    setMember((m) => {
      const next = { ...m, ...patch }
      write('gesabar.member', next)
      return next
    })
  }, [])

  const value = useMemo(() => ({ member, updateMember }), [member, updateMember])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
