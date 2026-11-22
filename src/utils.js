const months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
export const currency = (n) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n).replace(/[\u202f\u00a0]/g, ' ')
export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  const day = String(d).padStart(2, '0')
  return { day, month: months[m - 1], year: y, full: `${day} ${months[m - 1]} ${y}` }
}
export const isLate = (member, payments) =>
  member.contributionStatus === 'overdue' || payments.some((p) => p.status === 'pending')

// Recadre la photo en carré 256 px pour qu'elle reste légère.
export const fileToAvatar = (file, size = 256) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const s = Math.min(img.width, img.height)
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = size
      canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image illisible')) }
    img.src = url
  })
