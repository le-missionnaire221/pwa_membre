import { Logo } from './Icons.jsx'

export default function AppHeader() {
  return (
    <header className="app-header" aria-label="Barre d’application">
      <div className="app-header-inner">
        <div className="brand">
          <div className="brand-mark"><Logo /></div>
          <div>
            <div className="brand-name">GESABAR</div>
            <div className="brand-sub">Daara Hisnoul Abrar</div>
          </div>
        </div>
        <span className="header-label">Espace membre</span>
      </div>
    </header>
  )
}
