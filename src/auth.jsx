import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { member as mockMember } from './data/mock.js'

const Ctx = createContext(null)
const read = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* stockage indisponible */ }
}

// Session et profil fictifs, gardés dans le navigateur.
// À remplacer par POST /api/auth/login, POST /api/auth/logout et PATCH /api/members/me.
export function AuthProvider({ children }) {
  const [authed, setAuthed] = useState(() => read('gesabar.session', false))
  const [member, setMember] = useState(() => ({ ...mockMember, ...read('gesabar.member', {}) }))

  const login = useCallback(() => { setAuthed(true); write('gesabar.session', true) }, [])
  const logout = useCallback(() => { setAuthed(false); write('gesabar.session', false) }, [])
  // Crée un compte (prototype). Le n° de membre, la commission et la catégorie seront attribués par l'administration.
  const register = useCallback(({ fullName, phone, email }) => {
    const next = {
      id: 'GES-026-' + String(Math.floor(1000 + Math.random() * 9000)),
      fullName, phone, email, photoUrl: null,
      commission: 'À attribuer', subcommission: 'À attribuer', role: 'Membre',
      contributionCategory: 'À définir', contributionStatus: 'up_to_date', isNew: true,
    }
    setMember(next); write('gesabar.member', next)
    setAuthed(true); write('gesabar.session', true)
  }, [])
  const updateMember = useCallback((patch) => {
    setMember((m) => {
      const next = { ...m, ...patch }
      write('gesabar.member', next)
      return next
    })
  }, [])

  const value = useMemo(() => ({ authed, member, login, logout, register, updateMember }), [authed, member, login, logout, register, updateMember])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
