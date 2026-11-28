import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Modal from '../components/Modal.jsx'
import logo from '../assets/daara.jpg'
import { providers } from '../data/mock.js'
import { currency } from '../utils.js'

const presets = [1000, 2000, 5000, 10000]

export default function Don() {
  const { toast } = useOutletContext()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('form') // 'form' puis 'confirm'
  const [amount, setAmount] = useState(5000)
  const [custom, setCustom] = useState('')
  const [provider, setProvider] = useState(providers[0])
  const [message, setMessage] = useState('')

  const value = custom !== '' ? Number(custom) : amount
  const valid = Number.isFinite(value) && value >= 500

  const openModal = () => { setStep('form'); setOpen(true) }
  const close = () => setOpen(false)
  const confirm = () => {
    close()
    setCustom(''); setAmount(5000); setMessage('')
    toast('Parcours de paiement à connecter. Aucun débit effectué.')
  }

  return (
    <main style={{ padding: '18px 20px 0' }}>
      <section aria-labelledby="don-title" style={{ maxWidth: 520, margin: '0 auto', display: 'grid', gap: 12 }}>
        {/* Logo remonté en haut de la page : le cadre recadre les marges blanches de l'image */}
        <div style={{ width: '100%', maxWidth: 440, margin: '0 auto', aspectRatio: '1 / 0.7', overflow: 'hidden' }}>
          <img src={logo} alt="Logo du Daara Hisnoul Abrar"
            style={{ display: 'block', width: '100%', marginTop: '-10%', mixBlendMode: 'multiply', filter: 'brightness(1.04) contrast(1.06)' }} />
        </div>
        <p className="section-overline" style={{ margin: 0 }}>DON</p>
        <h2 id="don-title" style={{ fontSize: 28, margin: 0 }}>Soutenez le Daara</h2>
        <p className="form-help" style={{ fontSize: 14 }}>
          Votre don aide les activités du Daara Hisnoul Abrar. Choisissez le montant et le moyen de paiement qui vous conviennent.
        </p>
        <button type="button" className="btn btn-gold full" onClick={openModal}>Faire un don</button>
      </section>

      {open && step === 'form' && (
        <Modal title="Faire un don" closeLabel="Annuler" onClose={close}>
          <div className="modal-form">
            <fieldset className="field">
              <legend>Montant (FCFA)</legend>
              <div className="chips">
                {presets.map((p) => (
                  <button key={p} type="button" className={'chip' + (custom === '' && amount === p ? ' active' : '')}
                    aria-pressed={custom === '' && amount === p} onClick={() => { setAmount(p); setCustom('') }}>
                    {currency(p)}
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

            <button type="button" className="btn btn-gold" disabled={!valid} onClick={() => setStep('confirm')}>Continuer</button>
          </div>
        </Modal>
      )}

      {open && step === 'confirm' && (
        <Modal title="Confirmer le don" closeLabel="Modifier" onClose={() => setStep('form')}>
          <div className="summary">
            <div>Montant : <strong>{currency(value)} FCFA</strong></div>
            <div>Paiement : {provider}</div>
            {message.trim() && <div>Message : {message.trim()}</div>}
          </div>
          <p className="caution">Prototype : aucun paiement réel ne sera effectué.</p>
          <button type="button" className="btn btn-gold" onClick={confirm}>Continuer vers le paiement</button>
        </Modal>
      )}
    </main>
  )
}