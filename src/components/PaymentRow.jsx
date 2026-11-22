import { currency, formatDate } from '../utils.js'
import { IconReceipt } from './Icons.jsx'

export default function PaymentRow({ payment: p, onReceipt }) {
  const d = formatDate(p.date)
  const paid = p.status === 'paid'
  return (
    <div className="payment-row">
      <div className="date-tile"><span className="date-day">{d.day}</span><span className="date-month">{d.month}</span></div>
      <div className="payment-desc">
        <div className="payment-type">{p.type}</div>
        <div className="payment-date">{d.full}</div>
      </div>
      <div className="payment-meta">
        <div className="payment-amount">{currency(p.amountXof)} <small>FCFA</small></div>
        <div className={'payment-status' + (paid ? '' : ' pending')}>{paid ? 'Payée' : 'À régler'}</div>
      </div>
      <button type="button" className={'receipt-btn' + (p.receiptId ? '' : ' no-receipt')} disabled={!p.receiptId}
        title={p.receiptId ? 'Voir le reçu' : 'Aucun reçu disponible'}
        aria-label={p.receiptId ? `Ouvrir le reçu du ${d.full}` : 'Reçu indisponible'}
        onClick={() => onReceipt(p)}>
        <IconReceipt />
      </button>
    </div>
  )
}
