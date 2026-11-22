import { useState } from 'react'
import { useAuth } from '../auth.jsx'
import { Logo } from '../components/Icons.jsx'

export default function Login({ onSwitch }) {
  const { login } = useAuth()
  const [id, setId] = useState('')
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!id.trim() || !pwd) { setError('Renseignez votre numéro de membre et votre mot de passe.'); return }
    login() // Prototype : à remplacer par l'appel à l'API d'authentification.
  }

  return (
    <main className="login">
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="brand">
          <div className="brand-mark"><Logo /></div>
          <div><div className="brand-name">GESABAR</div><div className="brand-sub">Daara Hisnoul Abrar</div></div>
        </div>
        <div>
          <h1 className="login-title">Connexion</h1>
          <p className="form-help">Accédez à votre carte et à vos cotisations.</p>
        </div>
        <label className="field">
          <span className="field-label">Numéro de membre</span>
          <input className="input" value={id} onChange={(e) => setId(e.target.value)} placeholder="GES-026-0148" autoComplete="username" />
        </label>
        <label className="field">
          <span className="field-label">Mot de passe</span>
          <input className="input" type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} autoComplete="current-password" />
        </label>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-gold full">Se connecter</button>
        <p className="auth-switch">Pas encore de compte ? <button type="button" className="link-btn" onClick={onSwitch}>Créer un compte</button></p>
        <p className="form-help">Prototype : tout identifiant non vide est accepté.</p>
      </form>
    </main>
  )
}
