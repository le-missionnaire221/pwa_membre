import { IconAlert } from './Icons.jsx'

export default function LateNote() {
  return (
    <div className="late-note show" role="note">
      <IconAlert />
      <span><strong>Cotisations à régulariser.</strong> Vous pouvez consulter le détail et procéder au règlement.</span>
    </div>
  )
}
