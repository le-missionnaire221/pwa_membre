import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import Avatar from './Avatar.jsx'
import { IconFlip } from './Icons.jsx'

const Brand = ({ kind }) => (
  <div className="card-top">
    <div className="card-brand">
      <span className="card-emblem">✳</span>
      <div><strong>GESABAR</strong><small>DAARA HISNOUL ABRAR</small></div>
    </div>
    <span className="card-kind">{kind}</span>
  </div>
)

export default function MemberCard({ member, late }) {
  const [flipped, setFlipped] = useState(false)
  const toggle = () => setFlipped((f) => !f)
  // Pour l'instant le QR n'ouvre aucune page : il encode seulement le numéro de membre.
  const qrValue = `GESABAR:${member.id}`

  return (
    <section className="card-section" aria-label="Carte de membre recto verso">
      <div className="card-heading">
        <span>MA CARTE DE MEMBRE</span>
        <span className="card-index">{flipped ? '02 / 02' : '01 / 02'}</span>
      </div>

      <div className={'flip-card' + (flipped ? ' flipped' : '')} role="button" tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? 'Retourner la carte, afficher le recto' : 'Retourner la carte, afficher le verso'}
        onClick={toggle}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }}>
        <div className="flip-inner">
          <div className="card-face card-front" aria-hidden={flipped}>
            <Brand kind="CARTE MEMBRE" />
            <div className="card-person">
              <Avatar url={member.photoUrl} />
              <div className="card-person-text">
                <div className="card-field-label">NOM DU MEMBRE</div>
                <h1>{member.fullName}</h1>
                <div className="card-role">{member.role}</div>
              </div>
            </div>
            <div className="card-footer">
              <div>
                <div className="card-field-label">N° DE MEMBRE</div>
                <div className="member-id">{member.id}</div>
              </div>
              <div className={'status-badge ' + (late ? 'late' : 'paid')} role="status">
                <span className="dot" /><span>{late ? 'En retard' : 'Cotisation à jour'}</span>
              </div>
            </div>
          </div>

          <div className="card-face card-back" aria-hidden={!flipped}>
            <Brand kind="IDENTITÉ" />
            <div className="back-content">
              <div className="back-fields">
                <div><small>COMMISSION</small><strong>{member.commission}</strong></div>
                <div><small>SOUS-COMMISSION</small><strong>{member.subcommission}</strong></div>
                <div className="back-pair">
                  <div><small>RÔLE</small><strong>{member.role}</strong></div>
                  <div><small>CATÉGORIE</small><strong>{member.contributionCategory}</strong></div>
                </div>
              </div>
              <div className="qr-preview">
                <QRCodeSVG value={qrValue} level="M" marginSize={0} bgColor="#ffffff" fgColor="#0D3B13" />
                <span>QR MEMBRE</span>
              </div>
            </div>
            <div className="back-footer"><span>{member.id}</span><span>Carte numérique</span></div>
          </div>
        </div>
      </div>

      <p className="flip-hint"><IconFlip /><span>{flipped ? 'Touchez la carte pour revenir au recto' : 'Touchez la carte pour voir le verso'}</span></p>
    </section>
  )
}
