import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Avatar from '../components/Avatar.jsx'
import Modal from '../components/Modal.jsx'
import { fileToAvatar } from '../utils.js'

const validate = (f) => {
  const errors = {}
  if (f.fullName.trim().length < 3) errors.fullName = 'Entrez votre nom complet.'
  if (f.phone.replace(/\D/g, '').length < 9) errors.phone = 'Entrez un numéro valide (9 chiffres minimum).'
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) errors.email = 'Cette adresse e-mail n’est pas valide.'
  return errors
}

export default function Profil() {
  const { member, updateMember, logout, toast } = useOutletContext()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(member)
  const [errors, setErrors] = useState({})
  const [confirmLogout, setConfirmLogout] = useState(false)
  const fileRef = useRef(null)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const startEdit = () => { setForm(member); setErrors({}); setEditing(true) }

  const onPhoto = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) { toast('Choisissez un fichier image.'); return }
    try { const url = await fileToAvatar(file); setForm((f) => ({ ...f, photoUrl: url })) }
    catch { toast('Cette image n’a pas pu être lue.') }
  }

  const save = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    updateMember({ fullName: form.fullName.trim(), phone: form.phone.trim(), email: form.email.trim(), photoUrl: form.photoUrl })
    setEditing(false)
    toast('Profil mis à jour.')
  }

  const fixed = [
    ['N° de membre', member.id], ['Commission', member.commission],
    ['Sous-commission', member.subcommission], ['Rôle', member.role],
  ]

  if (editing) {
    return (
      <main className="content page">
        <form className="panel form-panel" onSubmit={save} noValidate>
          <div className="avatar-edit">
            <Avatar url={form.photoUrl} />
            <div className="avatar-edit-actions">
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPhoto} />
              <button type="button" className="btn btn-outline" onClick={() => fileRef.current.click()}>Changer la photo</button>
              {form.photoUrl && <button type="button" className="link-btn" onClick={() => setForm((f) => ({ ...f, photoUrl: null }))}>Retirer la photo</button>}
            </div>
          </div>

          {[['fullName', 'Nom complet', 'text', 'name'], ['phone', 'Téléphone', 'tel', 'tel'], ['email', 'E-mail (facultatif)', 'email', 'email']].map(([key, label, type, ac]) => (
            <label className="field" key={key}>
              <span className="field-label">{label}</span>
              <input className="input" type={type} autoComplete={ac} value={form[key] || ''} onChange={set(key)} aria-invalid={!!errors[key]} />
              {errors[key] && <span className="field-error" role="alert">{errors[key]}</span>}
            </label>
          ))}

          <p className="form-help">Le numéro de membre, la commission, le rôle et la catégorie sont gérés par l’administration.</p>
          <div className="profile-actions">
            <button type="submit" className="btn btn-gold">Enregistrer</button>
            <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>Annuler</button>
          </div>
        </form>
      </main>
    )
  }

  const rows = [...fixed.slice(0, 1), ['Téléphone', member.phone], ['E-mail', member.email || 'Non renseigné'], ...fixed.slice(1)]
  return (
    <main className="content page">
      <div className="profile-head">
        <Avatar url={member.photoUrl} />
        <div>
          <h2>{member.fullName}</h2>
          <span className="identity-value category">{member.isNew ? 'Catégorie à définir' : `Catégorie ${member.contributionCategory}`}</span>
        </div>
      </div>

      <div className="panel identity">
        <div className="identity-grid">
          {rows.map(([label, value]) => (
            <div className="identity-item" key={label}>
              <p className="identity-label">{label}</p>
              <div className="identity-value">{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="profile-actions">
        <button type="button" className="btn btn-outline" onClick={startEdit}>Modifier mes informations</button>
        <button type="button" className="btn btn-outline danger" onClick={() => setConfirmLogout(true)}>Se déconnecter</button>
      </div>

      {confirmLogout && (
        <Modal title="Se déconnecter ?" closeLabel="Rester connecté" onClose={() => setConfirmLogout(false)}>
          <p>Vous devrez saisir à nouveau votre numéro de membre et votre mot de passe.</p>
          <button type="button" className="btn btn-gold" onClick={logout}>Se déconnecter</button>
        </Modal>
      )}
    </main>
  )
}
