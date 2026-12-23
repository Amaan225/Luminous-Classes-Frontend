// Areas served in Lucknow, used by the single area-by-area page.
// Copy is deliberately about how to describe a requirement in that area, and never claims a tutor
// is available, a fee, or a school in the area.
export const AREAS = [
  {
    key: 'gomti-nagar',
    area: 'Gomti Nagar',
    intro: 'One of the largest parts of east Lucknow, and a tutor travelling there has to cross sectors to reach you.',
    local: 'Name your sector, the nearest crossing or a public landmark rather than just "Gomti Nagar". Two addresses in the same area can be twenty minutes apart in the evening, and that difference decides whether a tutor can take the slot at all.',
  },
  {
    key: 'indira-nagar',
    area: 'Indira Nagar',
    intro: 'A block-by-block area, where the block you are in changes the travel time a tutor faces in the evening.',
    local: 'Give your block or the nearest landmark, not only "Indira Nagar". If lessons would happen after 6 pm, say so in the requirement, because that is the slot where travel time decides the answer.',
  },
  {
    key: 'aliganj',
    area: 'Aliganj',
    intro: 'Stretches from the Kapoorthala side across to Sitapur Road, so the exact locality matters more than the area name.',
    local: 'Say which end of Aliganj you are on, or the nearest crossing. A requirement near Kapoorthala and one near Sitapur Road are different journeys for a tutor, even though both say Aliganj.',
  },
  {
    key: 'hazratganj',
    area: 'Hazratganj',
    intro: 'The central business area, where most families want lessons in the evening after school.',
    local: 'State the days and the time window you can actually hold, plus the nearest landmark. Evening parking and traffic in the central area make a fixed slot more useful to a tutor than a wide "any time after school".',
  },
];

export const OTHER_AREAS = ['Alambagh', 'Krishna Nagar', 'Vibhuti Khand', 'Singar Nagar'];

// Compatibility for the prerender breadcrumb helper: the old per-area paths no longer exist, but the
// helper still asks for a label by slug. Kept so the shared build script does not need editing.
export const LOCALITIES = AREAS.map((a) => ({ slug: 'home-tuition-' + a.key + '-lucknow', area: a.area }));
