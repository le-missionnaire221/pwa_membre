import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PayModal from '../components/PayModal.jsx'
import { providers } from '../data/mock.js'

const presets = [1000, 2000, 5000, 10000]

export default function Don() {
  const { toast } = useOutletContext()
  const [amount, setAmount] = useState(5000)
  const [custom, setCustom] = useState('')
  const [provider, setProvider] = useState(providers[0])
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(false)

  const value = custom !== '' ? Number(custom) : amount
  const valid = Number.isFinite(value) && value >= 500

  return (
    <main className="content page">
      <div className="intro"><div><p className="section-overline">DON</p><h2>Faire un don</h2></div></div>
      <div className="panel form-panel">
        <p className="form-help">Votre don soutient les activités du Daara. Choisissez un montant et un moyen de paiement.</p>

        <fieldset className="field">
          <legend>Montant (FCFA)</legend>
          <div className="chips">
            {presets.map((p) => (
              <button key={p} type="button" className={'chip' + (custom === '' && amount === p ? ' active' : '')}
                aria-pressed={custom === '' && amount === p} onClick={() => { setAmount(p); setCustom('') }}>
                {new Intl.NumberFormat('fr-FR').format(p).replace(/[\u202f\u00a0]/g, ' ')}
              </button>
            ))}
          </div>
          <input className="input" type="number" inputMode="numeric" min="500" step="500" placeholder="Autre montant"
            aria-label="Autre montant en FCFA" value={custom} onChange={(e) => setCustom(e.target.value)} />
          {!valid && <p className="field-error">Le montant minimum est de 500 FCFA.</p>}
        </fieldset>

        <fieldset className="field">
          <legend>Moyen de paiement</legend>
          <div className="chips">
            {providers.map((p) => (
              <button key={p} type="button" className={'chip' + (provider === p ? ' active' : '')}
                aria-pressed={provider === p} onClick={() => setProvider(p)}>{p}</button>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span className="field-label">Message (facultatif)</span>
          <textarea className="input" rows="3" maxLength="200" value={message} onChange={(e) => setMessage(e.target.value)}
            placeholder="Une intention, un mot pour le Daara…" />
        </label>

        <button type="button" className="btn btn-gold full" disabled={!valid} onClick={() => setOpen(true)}>Donner</button>
      </div>

      {open && (
        <PayModal title={`Don via ${provider}`} amountXof={value} onClose={() => setOpen(false)}
          onConfirm={() => { setOpen(false); toast('Parcours de paiement à connecter. Aucun débit effectué.') }} />
      )}
    </main>
  )
}
