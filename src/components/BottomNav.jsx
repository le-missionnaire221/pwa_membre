import { NavLink } from 'react-router-dom'
import { IconHome, IconList, IconHeart, IconUser } from './Icons.jsx'

const items = [
  { to: '/', label: 'Accueil', icon: <IconHome />, end: true },
  { to: '/cotisations', label: 'Cotisations', icon: <IconList /> },
  { to: '/don', label: 'Don', icon: <IconHeart /> },
  { to: '/profil', label: 'Profil', icon: <IconUser /> },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      <div className="nav-inner">
        {items.map((i) => (
          <NavLink key={i.to} to={i.to} end={i.end}
            className={({ isActive }) => 'nav-link' + (isActive ? ' selected' : '')}>
            {i.icon}<span>{i.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
