// ROOTED collections: memories gathered around a theme.
// A memory can be in more than one collection. spaceId says which family space it belongs to.

export const seedCollections = [
  // ---------------- Syed Family ----------------
  {
    id: 'c-thanksgiving',
    spaceId: 'syed',
    name: 'Thanksgiving Traditions',
    description:
      'Matching pajamas, family photos, and PowerPoint nights: the traditions that bring everyone together every November.',
    memoryIds: ['m-thanksgiving-pajamas', 'm-pajama-photos', 'm-powerpoint-nights'],
    ownerId: null,
  },
  {
    id: 'c-syed-trips',
    spaceId: 'syed',
    name: 'Trips Together',
    description:
      'Day trips and hotel stays, from a crowded 8-seater headed to Chicago to a D.C. hotel where the cousins ran around.',
    memoryIds: ['m-dc-trip', 'm-zombie-parade'],
    ownerId: null,
  },
  {
    id: 'c-growing-up',
    spaceId: 'syed',
    name: 'Growing Up Together',
    description:
      'Core memories from when we were all kids: a limo ride, a hotel full of cousins, and the day the zombies took over Chicago.',
    memoryIds: ['m-limo-wedding', 'm-dc-trip', 'm-zombie-parade'],
    ownerId: null,
  },

  // ---------------- Khan/Asif Family ----------------
  {
    id: 'c-mamu-mami',
    spaceId: 'khan',
    name: 'Time with Mamu and Mami',
    description:
      'Kayaking, a drive-in that turned into an all-nighter, and all the fun things Mamu and Mami found for us to do.',
    memoryIds: ['m-kayak-outings', 'm-drive-in'],
    ownerId: null,
  },
  {
    id: 'c-weddings',
    spaceId: 'khan',
    name: 'Around the Weddings',
    description:
      'The trips and mornings after that grew up around weddings, from Pakistan to the Grand Canyon to a Waffle House run.',
    memoryIds: ['m-pakistan-wedding', 'm-grand-canyon', 'm-waffle-morning'],
    ownerId: null,
  },
  {
    id: 'c-khan-trips',
    spaceId: 'khan',
    name: 'Trips Together',
    description:
      'Getting out of the house together: a first trip abroad, a sunrise at the Grand Canyon, and kayaks at the park.',
    memoryIds: ['m-pakistan-wedding', 'm-grand-canyon', 'm-kayak-outings'],
    ownerId: null,
  },
]