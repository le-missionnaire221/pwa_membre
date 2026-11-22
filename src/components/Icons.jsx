const base = {
  viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9,
  strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
}
export const IconHome = () => (<svg {...base}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M9 21v-8h6v8" /></svg>)
export const IconList = () => (<svg {...base}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>)
export const IconHeart = () => (<svg {...base}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.6 8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></svg>)
export const IconUser = () => (<svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>)
export const IconChevron = ({ size = 16 }) => (<svg {...base} width={size} height={size} strokeWidth={2}><path d="m9 5 7 7-7 7" /></svg>)
export const IconReceipt = () => (<svg {...base} width="16" height="16" strokeWidth={1.8}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" /></svg>)
export const IconFlip = () => (<svg {...base} width="17" height="17" strokeWidth={1.7}><path d="M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5M4 14a8 8 0 0 0 14 4l3-3m0 5v-5h-5" /></svg>)
export const IconCard = () => (<svg {...base} width="16" height="16"><path d="M3 7h18v10H3zM3 10h18M7 14h4" /></svg>)
export const IconAlert = () => (<svg {...base} width="17" height="17" strokeWidth={1.8}><circle cx="12" cy="12" r="10" /><path d="M12 6v7m0 4h.01" /></svg>)
export const IconClose = () => (<svg {...base} width="19" height="19" strokeWidth={2}><path d="m5 5 14 14M19 5 5 19" /></svg>)
export const Logo = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" fill="none">
    <path d="M14 2.5 17.1 9.1 24.4 7.5 20.6 14 24.4 20.5 17.1 18.9 14 25.5 10.9 18.9 3.6 20.5 7.4 14 3.6 7.5 10.9 9.1Z" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="14" cy="14" r="4.7" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="14" cy="14" r="1.3" fill="currentColor" />
  </svg>
)
export const contributionIcons = {
  friday: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v5m10-5v5M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2" /></>,
  monthly: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v5m10-5v5M3 10h18M9 15h6m-2-2 2 2-2 2" /></>,
  other: <><ellipse cx="15" cy="6" rx="6" ry="3" /><path d="M9 6v4c0 1.7 2.7 3 6 3s6-1.3 6-3V6m-5 7v4c2.9-.2 5-1.5 5-3v-4" /><ellipse cx="9" cy="14" rx="6" ry="3" /><path d="M3 14v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4" /></>,
}
