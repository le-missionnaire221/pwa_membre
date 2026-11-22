import Modal from './Modal.jsx'
import { currency } from '../utils.js'

// title + amountXof : cotisation choisie, don ou règlement des impayés.
export default function PayModal({ title, amountXof, onClose, onConfirm }) {
  return (
    <Modal title={title} onClose={onClose}>
      <div className="summary">Montant : <strong>{currency(amountXof)} FCFA</strong></div>
      <p>Vérifiez le montant avant de poursuivre.</p>
      <p className="caution">Prototype : aucun paiement réel ne sera effectué.</p>
      <button type="button" className="btn btn-gold" onClick={onConfirm}>Continuer vers le paiement</button>
    </Modal>
  )
}
