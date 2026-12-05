// ROOTED family data. Everyone below is a member; only some will be active contributors.
// generation: 1 = grandparents, 2 = parents / aunts & uncles (and their spouses), 3 = cousins & siblings (and their spouses)
// Relations are written from Salwa's point of view (the current user).

export const CURRENT_USER_ID = 'salwa'

const p = (id, name, relation, generation, extra = {}) => ({
  id,
  name,
  relation,
  generation,
  ...extra,
})

export const spaces = [
  {
    id: 'archive',
    name: 'My Archive',
    kind: 'private',
    tagline: 'Just for you',
    description: 'Your private collection. Nothing here is shared unless you choose to move it to a family space.',
  },
  {
    id: 'syed',
    name: 'Syed Family',
    kind: 'family',
    tagline: "Dad's side",
    cover: '/images/syedfam.jpg',
    description: 'The children, grandchildren, and families that grew from Suraiya Sultana and Syed Mohib Ali Arshad.',
  },
  {
    id: 'khan',
    name: 'Khan/Asif Family',
    kind: 'family',
    tagline: "Mom's side",
    cover: '/images/khanfam.jpg',
    description: 'The family of Asif Khan and Aneesa Asif, and everyone who gathers around them.',
  },
]

const householdDefs = [
  {
    id: 'home',
    name: 'Your family',
    spaces: ['syed', 'khan'],
    members: [
      p('munam', 'Munam Syed', 'Dad', 2),
      p('afreen', 'Afreen Asif', 'Mom', 2),
      p('nuha', 'Nuha Syed', 'Sister', 3),
      p('salwa', 'Salwa Syed', 'You', 3),
    ],
  },

  // ---------- Syed Family (Dad's side) ----------
  {
    id: 'syed-elders',
    name: 'Our grandparents',
    spaces: ['syed'],
    members: [
      p('suraiya-sultana', 'Suraiya Sultana', "Dad's mother", 1, { late: true }),
      p('mohib-ali-arshad', 'Syed Mohib Ali Arshad', "Dad's father", 1, { late: true }),
    ],
  },
  {
    id: 'moqeeth',
    name: "Moqeeth & Maleha's family",
    spaces: ['syed'],
    members: [
      p('moqeeth', 'Moqeeth Syed', "Dad's brother", 2),
      p('maleha', 'Maleha Moqeeth', "Dad's brother's wife", 2),
      p('sufyaan', 'Sufyaan Syed', 'Cousin', 3),
      p('bushra', 'Bushra Amiwala', "Cousin's wife", 3),
      p('zaid-syed', 'Zaid Syed', 'Cousin', 3),
      p('zaynab', 'Zaynab Syed', 'Cousin', 3),
    ],
  },
  {
    id: 'moqeem',
    name: "Moqeem & Zonash's family",
    spaces: ['syed'],
    members: [
      p('moqeem', 'Moqeem Syed', "Dad's brother", 2),
      p('zonash', 'Zonash Ansari', "Dad's brother's wife", 2),
      p('suha', 'Suha Syed', 'Cousin', 3),
      p('samihah', 'Samihah Syed', 'Cousin', 3),
      p('zaid-malik', 'Zaid Malik', "Cousin's husband", 3),
      p('safa', 'Safa Syed', 'Cousin', 3),
      p('saniyah', 'Saniyah Syed', 'Cousin', 3),
    ],
  },
  {
    id: 'mannan',
    name: "Mannan & Anjum's family",
    spaces: ['syed'],
    members: [
      p('mannan', 'Mannan Syed', "Dad's brother", 2),
      p('anjum', 'Anjum Khan', "Dad's brother's wife", 2),
      p('abu-bakr', 'Abu-bakr Syed', 'Cousin', 3),
      p('mohib-ali', 'Mohib Ali Syed', 'Cousin', 3),
      p('usman', 'Usman Syed', 'Cousin', 3),
    ],
  },
  {
    id: 'muqsid',
    name: "Muqsid & Salma's family",
    spaces: ['syed'],
    members: [
      p('muqsid', 'Muqsid Syed', "Dad's brother", 2),
      p('salma', 'Salma Mumtaz', "Dad's brother's wife", 2),
      p('omar', 'Omar Syed', 'Cousin', 3),
      p('fatima', 'Fatima Syed', 'Cousin', 3),
      p('ammaar', 'Ammaar Syed', 'Cousin', 3),
      p('talhah', 'Talhah Syed', 'Cousin', 3),
    ],
  },
  {
    id: 'mateen',
    name: "Mateen & Shazia's family",
    spaces: ['syed'],
    members: [
      p('mateen', 'Mateen Syed', "Dad's brother", 2),
      p('shazia', 'Shazia Hussain', "Dad's brother's wife", 2),
      p('sumaiya', 'Sumaiya Syed', 'Cousin', 3),
      p('bilal', 'Bilal Syed', 'Cousin', 3),
      p('hamza', 'Hamza Syed', 'Cousin', 3),
    ],
  },
  {
    id: 'mujeeb',
    name: "Mujeeb & Juwairiya's family",
    spaces: ['syed'],
    members: [
      p('mujeeb', 'Mujeeb Syed', "Dad's brother", 2),
      p('juwairiya', 'Juwairiya Syed', "Dad's brother's wife", 2),
      p('suraiya-syed', 'Suraiya Syed', 'Cousin', 3),
      p('ammara', 'Ammara Syed', 'Cousin', 3),
      p('humna', 'Humna Syed', 'Cousin', 3),
      p('rahma', 'Rahma Syed', 'Cousin', 3),
    ],
  },

  // ---------- Khan/Asif Family (Mom's side) ----------
  {
    id: 'khan-elders',
    name: 'Our grandparents',
    spaces: ['khan'],
    members: [
      p('asif-khan', 'Asif Khan', "Mom's father", 1),
      p('aneesa-asif', 'Aneesa Asif', "Mom's mother", 1),
    ],
  },
  {
    id: 'meena',
    name: "Meena & Saeed's family",
    spaces: ['khan'],
    members: [
      p('meena', 'Meena Baig', "Mom's older sister", 2),
      p('saeed', 'Saeed Baig', "Mom's sister's husband", 2),
      p('humza-baig', 'Humza Baig', 'Cousin', 3),
      p('arooba', 'Arooba Khalique', "Cousin's wife", 3),
      p('eisha', 'Eisha Baig', 'Cousin', 3),
      p('simra', 'Simra Baig', 'Cousin', 3),
      p('musa', 'Musa Baig', 'Cousin', 3),
    ],
  },
  {
    id: 'ahmer',
    name: "Ahmer & Amnah's family",
    spaces: ['khan'],
    members: [
      p('ahmer', 'Ahmer Khan', "Mom's younger brother", 2),
      p('amnah', 'Amnah Saeed', "Mom's brother's wife", 2),
      p('noorah', 'Noorah Khan', 'Cousin', 3),
      p('sophia', 'Sophia Khan', 'Cousin', 3),
    ],
  },
]

export const households = householdDefs.map((h) => ({
  ...h,
  members: h.members.map((m) => ({ ...m, householdId: h.id })),
}))

// Flat, de-duplicated list of every person
export const members = Array.from(
  new Map(households.flatMap((h) => h.members).map((m) => [m.id, m])).values()
)

export const getMember = (id) => members.find((m) => m.id === id)
export const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
