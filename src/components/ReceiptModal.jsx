import Modal from './Modal.jsx'
import { currency, formatDate } from '../utils.js'

export default function ReceiptModal({ payment: p, onClose }) {
  return (
    <Modal title="Reçu de cotisation" onClose={onClose}>
      <div className="summary">
        <div>Référence : {p.receiptId}</div>
        <div>Type : {p.type}</div>
        <div>Date : {formatDate(p.date).full}</div>
        <div>Montant : {currency(p.amountXof)} FCFA</div>
        <div>Statut : Payée</div>
      </div>
      <p className="caution">Reçu fictif, non valide comme justificatif officiel.</p>
    </Modal>
  )
}
