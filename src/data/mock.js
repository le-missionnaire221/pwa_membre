// Données fictives : à remplacer par les réponses du backend
// (GET /api/members/me, GET /api/cotisations, GET /api/contributions).
export const member = {
  id: 'GES-026-0148',
  fullName: 'Awa Ndiaye',
  photoUrl: null,
  phone: '+221 77 000 00 00',
  email: 'awa.ndiaye@example.com',
  commission: 'Organisation',
  subcommission: 'Accueil & orientation',
  role: 'Membre',
  contributionCategory: 'C3',
  contributionStatus: 'up_to_date', // ou 'overdue'
}

export const payments = [
  { id: 'c-101', date: '2026-11-13', type: 'Vendredi', amountXof: 1000, status: 'paid', receiptId: 'R-2026-101' },
  { id: 'c-102', date: '2026-11-06', type: 'Vendredi', amountXof: 1000, status: 'paid', receiptId: 'R-2026-102' },
  { id: 'c-103', date: '2026-11-01', type: 'Mensuelle', amountXof: 5000, status: 'paid', receiptId: 'R-2026-103' },
  { id: 'c-104', date: '2026-10-30', type: 'Vendredi', amountXof: 1000, status: 'paid', receiptId: 'R-2026-104' },
  { id: 'c-105', date: '2026-10-23', type: 'Vendredi', amountXof: 1000, status: 'paid', receiptId: 'R-2026-105' },
  { id: 'c-106', date: '2026-10-01', type: 'Mensuelle', amountXof: 5000, status: 'paid', receiptId: 'R-2026-106' },
  { id: 'c-107', date: '2026-09-25', type: 'Vendredi', amountXof: 1000, status: 'paid', receiptId: 'R-2026-107' },
]

export const contributions = [
  { id: 'vendredi', title: 'Cotisation du vendredi', amountXof: 1000, kind: 'friday', active: true },
  { id: 'mensuelle', title: 'Cotisation mensuelle', amountXof: 5000, kind: 'monthly', active: true },
  { id: 'autre', title: 'Autre cotisation', amountXof: 10000, kind: 'other', active: true },
]

export const providers = ['Wave', 'Orange Money']
