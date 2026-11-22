import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import MemberCard from '../components/MemberCard.jsx'
import PaymentRow from '../components/PaymentRow.jsx'
import ReceiptModal from '../components/ReceiptModal.jsx'
import PayModal from '../components/PayModal.jsx'
import LateNote from '../components/LateNote.jsx'
import { IconChevron, IconCard } from '../components/Icons.jsx'
import { currency, isLate } from '../utils.js'

export default function Accueil() {
  const { member, payments, toast } = useOutletContext()
  const navigate = useNavigate()
  const [receipt, setReceipt] = useState(null)
  const [paying, setPaying] = useState(false)

  const late = isLate(member, payments)
  const due = payments.filter((p) => p.status === 'pending').reduce((s, p) => s + p.amountXof, 0)
  const recent = payments.slice(0, 4)

  return (
    <>
      <MemberCard member={member} late={late} />
      <main className="content">
        <section aria-labelledby="recent-title">
          <div className="intro">
            <div>
              <p className="section-overline">MON SUIVI</p>
              <h2 id="recent-title">Dernières cotisations</h2>
            </div>
            {recent.length > 0 && <div className="intro-note">{recent.length} mouvements récents</div>}
          </div>
          <div className="panel payments-panel">
            {late && <LateNote />}
            <div className="payments-list">
              {recent.length === 0
                ? <p className="contribution-empty">Aucune cotisation pour le moment. Choisissez une cotisation dans l’onglet Cotisations.</p>
                : recent.map((p) => <PaymentRow key={p.id} payment={p} onReceipt={setReceipt} />)}
            </div>
            <div className={'payment-actions' + (late ? ' has-debt' : '')}>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/cotisations')}>
                Voir l’historique <IconChevron />
              </button>
              {late && <button type="button" className="btn btn-gold" onClick={() => setPaying(true)}>Payer <IconCard /></button>}
            </div>
            {late && <div className="due-subtext show">Montant en attente : <strong>{currency(due)} FCFA</strong></div>}
          </div>
        </section>
      </main>

      {receipt && <ReceiptModal payment={receipt} onClose={() => setReceipt(null)} />}
      {paying && (
        <PayModal title="Régler mes cotisations" amountXof={due} onClose={() => setPaying(false)}
          onConfirm={() => { setPaying(false); toast('Parcours de paiement à connecter. Aucun débit effectué.') }} />
      )}
    </>
  )
}
