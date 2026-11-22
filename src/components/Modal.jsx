import { useEffect, useRef } from 'react'
import { IconClose } from './Icons.jsx'

export default function Modal({ title, onClose, closeLabel = 'Fermer', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [onClose])

  return (
    <div className="modal-backdrop show" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabIndex={-1} ref={ref}>
        <div className="modal-top">
          <h3 id="modalTitle">{title}</h3>
          <button className="close" type="button" aria-label="Fermer" onClick={onClose}><IconClose /></button>
        </div>
        {children}
        <button className="btn btn-outline" type="button" onClick={onClose}>{closeLabel}</button>
      </div>
    </div>
  )
}
