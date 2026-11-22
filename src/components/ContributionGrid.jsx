import { currency } from '../utils.js'
import { IconChevron, contributionIcons } from './Icons.jsx'

export default function ContributionGrid({ items, onSelect }) {
  const active = items.filter((c) => c.active)
  if (!active.length) return <p className="contribution-empty">Aucune cotisation disponible pour le moment.</p>
  return (
    <div className="contribution-grid">
      {active.map((c) => (
        <button key={c.id} type="button" className={'contribution-card' + (c.kind === 'monthly' ? ' gold' : '')}
          aria-label={`Cotiser : ${c.title}, ${currency(c.amountXof)} FCFA`} onClick={() => onSelect(c)}>
          <span className="contribution-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {contributionIcons[c.kind] || contributionIcons.other}
            </svg>
          </span>
          <span className="contribution-name">{c.title}</span>
          <span className="contribution-cta"><span className="cta-label">Cotiser maintenant</span><IconChevron size={13} /></span>
        </button>
      ))}
    </div>
  )
}
