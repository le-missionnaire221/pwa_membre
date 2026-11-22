import { useCallback, useRef, useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import AppHeader from './components/AppHeader.jsx'
import BottomNav from './components/BottomNav.jsx'
import Accueil from './pages/Accueil.jsx'
import Cotisations from './pages/Cotisations.jsx'
import Don from './pages/Don.jsx'
import Profil from './pages/Profil.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { useAuth } from './auth.jsx'
import { payments, contributions } from './data/mock.js'

function Layout() {
  const { member, updateMember, logout } = useAuth()
  const [toastText, setToastText] = useState('')
  const timer = useRef(null)
  const toast = useCallback((text) => {
    setToastText(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastText(''), 3000)
  }, [])

  // payments et contributions : à remplacer par vos appels API.
  const ctx = { member, updateMember, logout, payments: member.isNew ? [] : payments, contributions, toast }

  return (
    <div className="screen">
      <AppHeader />
      <Outlet context={ctx} />
      <BottomNav />
      <div className={'toast' + (toastText ? ' show' : '')} role="status" aria-live="polite">{toastText}</div>
    </div>
  )
}

export default function App() {
  const { authed } = useAuth()
  const [mode, setMode] = useState('login')
  if (!authed) {
    return mode === 'register'
      ? <Register onSwitch={() => setMode('login')} />
      : <Login onSwitch={() => setMode('register')} />
  }
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="cotisations" element={<Cotisations />} />
        <Route path="don" element={<Don />} />
        <Route path="profil" element={<Profil />} />
        <Route path="*" element={<Accueil />} />
      </Route>
    </Routes>
  )
}
