import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import ContributionGrid from '../components/ContributionGrid.jsx'
import PaymentRow from '../components/PaymentRow.jsx'
import ReceiptModal from '../components/ReceiptModal.jsx'
import PayModal from '../components/PayModal.jsx'
import LateNote from '../components/LateNote.jsx'
import { currency, isLate } from '../utils.js'

const filters = [
  { id: 'all', label: 'Tout' },
  { id: 'paid', label: 'Payées' },
  { id: 'pending', label: 'À régler' },
]

export default function Cotisations() {
  const { member, payments, contributions, toast } = useOutletContext()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [receipt, setReceipt] = useState(null)

  const late = isLate(member, payments)
  const shown = payments.filter((p) => filter === 'all' || p.status === filter)
  const totalPaid = payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amountXof, 0)

  return (
    <main className="content page">
      <section aria-labelledby="choose-title">
        <div className="intro"><div><p className="section-overline">COTISATIONS</p><h2 id="choose-title">Choisir une cotisation</h2></div></div>
        <div className="panel contribution-panel"><ContributionGrid items={contributions} onSelect={setSelected} /></div>
        {late && <LateNote />}
      </section>

      <section aria-labelledby="history-title">
        <div className="intro">
          <div><p className="section-overline">HISTORIQUE</p><h2 id="history-title">Mes versements</h2></div>
          <div className="intro-note">Total payé : {currency(totalPaid)} FCFA</div>
        </div>
        <div className="panel payments-panel">
          <div className="tabs" role="group" aria-label="Filtrer les versements">
            {filters.map((f) => (
              <button key={f.id} type="button" className={filter === f.id ? 'active' : ''} aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
          <div className="payments-list">
            {shown.length === 0
              ? <p className="contribution-empty">Aucun versement dans cette catégorie.</p>
              : shown.map((p) => <PaymentRow key={p.id} payment={p} onReceipt={setReceipt} />)}
          </div>
        </div>
      </section>

      {receipt && <ReceiptModal payment={receipt} onClose={() => setReceipt(null)} />}
      {selected && (
        <PayModal title={selected.title} amountXof={selected.amountXof} onClose={() => setSelected(null)}
          onConfirm={() => { setSelected(null); toast('Parcours de paiement à connecter. Aucun débit effectué.') }} />
      )}
    </main>
  )
}
