import { useState } from 'react'
import { useAuth } from '../auth.jsx'
import { Logo } from '../components/Icons.jsx'

const fields = [
  ['fullName', 'Nom complet', 'text', 'name'],
  ['phone', 'Téléphone', 'tel', 'tel'],
  ['email', 'E-mail (facultatif)', 'email', 'email'],
  ['password', 'Mot de passe', 'password', 'new-password'],
  ['confirm', 'Confirmer le mot de passe', 'password', 'new-password'],
]

const validate = (f) => {
  const e = {}
  if (f.fullName.trim().length < 3) e.fullName = 'Entrez votre nom complet.'
  if (f.phone.replace(/\D/g, '').length < 9) e.phone = 'Entrez un numéro valide (9 chiffres minimum).'
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Cette adresse e-mail n’est pas valide.'
  if (f.password.length < 6) e.password = 'Le mot de passe doit avoir au moins 6 caractères.'
  if (f.confirm !== f.password) e.confirm = 'Les deux mots de passe ne sont pas identiques.'
  return e
}

export default function Register({ onSwitch }) {
  const { register } = useAuth()
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    // Prototype : à remplacer par POST /api/auth/register.
    register({ fullName: form.fullName.trim(), phone: form.phone.trim(), email: form.email.trim() })
  }

  return (
    <main className="login">
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="brand">
          <div className="brand-mark"><Logo /></div>
          <div><div className="brand-name">GESABAR</div><div className="brand-sub">Daara Hisnoul Abrar</div></div>
        </div>
        <div>
          <h1 className="login-title">Créer un compte</h1>
          <p className="form-help">Votre numéro de membre, votre commission et votre catégorie de cotisation seront attribués par l’administration.</p>
        </div>
        {fields.map(([key, label, type, ac]) => (
          <label className="field" key={key}>
            <span className="field-label">{label}</span>
            <input className="input" type={type} autoComplete={ac} value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} aria-invalid={!!errors[key]} />
            {errors[key] && <span className="field-error" role="alert">{errors[key]}</span>}
          </label>
        ))}
        <button type="submit" className="btn btn-gold full">Créer mon compte</button>
        <p className="auth-switch">Déjà un compte ? <button type="button" className="link-btn" onClick={onSwitch}>Se connecter</button></p>
        <p className="form-help">Prototype : le compte est gardé uniquement dans ce navigateur.</p>
      </form>
    </main>
  )
}
