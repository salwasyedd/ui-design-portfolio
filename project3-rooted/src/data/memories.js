// ROOTED memories.
// REAL memories come from the family survey (lightly edited for punctuation only).
// To add one: copy an entry, give it a new id, and set image to a file in public/images (or leave null).
//
// type: 'story' | 'photo' | 'voice'   (matches the capture types in the Add flow)
// image: null shows a typographic card; otherwise a path like '/images/pajamas.jpg'

export const categories = [
  { id: 'stories', label: 'Stories & Journeys' },
  { id: 'traditions', label: 'Traditions & Culture' },
  { id: 'moments', label: 'Moments & Keepsakes' },
]

export const categoryById = (id) => categories.find((c) => c.id === id)

export const seedMemories = [
  {
    id: 'm-zombie-parade',
    title: 'The Day of the Zombie Parade',
    type: 'story',
    categories: ['stories', 'moments'],
    story:
      "When I was around 13, my mom and my aunt took me and a bunch of my cousins on a day trip to downtown Chicago. It started with 10 of us crammed into an 8-seater on a hot summer day.\n\nWe got to the city only to find that a zombie parade was going on, and everyone was really freaked out. Everywhere we went, there were zombies. To this day we all laugh about it.",
    dateLabel: 'When Nuha was around 13',
    year: null,
    location: 'Downtown Chicago',
    peopleIds: ['nuha', 'afreen'],
    spaceId: 'syed',
    contributorId: 'nuha',
    visibility: 'shared',
    image: null,
    relatedIds: [],
    addedAt: '2026-11-29',
  },
  {
    id: 'm-thanksgiving-pajamas',
    title: 'Thanksgiving in Matching Pajamas',
    type: 'story',
    categories: ['traditions'],
    story:
      "Every Thanksgiving with my dad's side, we all wear matching pajamas and play competitive board games.\n\nIt's nice to know that at least once a year, me and my cousins, parents, aunts, and uncles get to be in this really fun bubble where it's just us. We get to have fun, laugh together, and catch up.",
    dateLabel: 'Every Thanksgiving',
    year: null,
    location: null,
    peopleIds: ['nuha'],
    spaceId: 'syed',
    contributorId: 'nuha',
    visibility: 'shared',
    image: null,
    relatedIds: ['m-pajama-photos'],
    addedAt: '2026-11-29',
  },
  {
    id: 'm-pajama-photos',
    title: 'Matching Pajamas and Family Photos',
    type: 'story',
    categories: ['traditions', 'moments'],
    story:
      'Every Thanksgiving we all meet up and wear matching pajamas and take family photos.',
    dateLabel: 'Every Thanksgiving',
    year: null,
    location: null,
    peopleIds: ['fatima'],
    spaceId: 'syed',
    contributorId: 'fatima',
    visibility: 'shared',
    image: null,
    quickCapture: true,
    relatedIds: ['m-thanksgiving-pajamas'],
    addedAt: '2026-11-30',
  },
]
