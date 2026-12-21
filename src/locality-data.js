// Area-level parent landing pages for Lucknow. One entry per locality served on the Google listing.
// Copy is deliberately specific about how to describe a requirement in that area, and never claims
// a tutor is available, a fee, or a school in the area.
export const LOCALITIES = [
  {
    slug: 'home-tuition-gomti-nagar-lucknow',
    area: 'Gomti Nagar',
    title: 'Home Tuition in Gomti Nagar, Lucknow | Tutor49',
    description: 'Looking for a home tutor in Gomti Nagar, Lucknow? Post your class, subjects, sector, schedule and monthly budget free for Tutor49 team review.',
    intro: 'Gomti Nagar is one of the largest parts of east Lucknow, and a tutor travelling there has to cross sectors to reach you. Posting what your child needs is free. Our team reviews the requirement before it is shared with tutors, and a match still depends on subjects, travel time and the hours a tutor can actually keep.',
    local: 'Name your sector, the nearest crossing or a public landmark rather than just "Gomti Nagar". Two addresses in the same area can be twenty minutes apart in the evening, and that difference decides whether a tutor can take the slot at all.',
    extra: ['Does Tutor49 cover all of Gomti Nagar?', 'Gomti Nagar is one of the areas on the Tutor49 listing, and a requirement from any of its sectors can be posted. A match still depends on the subject and on how far a tutor has to travel, so name the sector in the requirement.'],
  },
  {
    slug: 'home-tuition-indira-nagar-lucknow',
    area: 'Indira Nagar',
    title: 'Home Tuition in Indira Nagar, Lucknow | Tutor49',
    description: 'Looking for a home tutor in Indira Nagar, Lucknow? Post your class, subjects, block, schedule and monthly budget free for Tutor49 team review.',
    intro: 'Indira Nagar is a block-by-block area, and the block you are in changes the travel time a tutor faces in the evening. Posting a parent requirement is free. The Tutor49 team reviews it before sharing it with tutors, and a match depends on the subject, the distance and the timing you can offer.',
    local: 'Give your block or the nearest landmark, not only "Indira Nagar". If lessons would happen after 6 pm, say so in the requirement, because that is the slot where travel time decides the answer.',
    extra: ['Can I ask for a tutor who already teaches near my block?', 'Say the block in the requirement. Tutors who already teach in the same block usually have the evening free, and the team can see the locality you gave when it reviews the post.'],
  },
  {
    slug: 'home-tuition-aliganj-lucknow',
    area: 'Aliganj',
    title: 'Home Tuition in Aliganj, Lucknow | Tutor49',
    description: 'Looking for a home tutor in Aliganj, Lucknow? Post your class, subjects, locality, schedule and monthly budget free for Tutor49 team review.',
    intro: 'Aliganj stretches from the Kapoorthala side across to Sitapur Road, so the exact locality matters more than the area name. Posting what your child needs is free. Our team reviews the requirement before tutors see it, and a match depends on the subject, the distance and the hours.',
    local: 'Say which end of Aliganj you are on, or the nearest crossing. A requirement near Kapoorthala and one near Sitapur Road are different journeys for a tutor, even though both say Aliganj.',
    extra: ['Is Aliganj covered even near Sitapur Road?', 'Aliganj is one of the areas on the Tutor49 listing, including the end towards Sitapur Road. Put the nearest crossing in the requirement so a tutor can judge the journey before unlocking the contact.'],
  },
  {
    slug: 'home-tuition-hazratganj-lucknow',
    area: 'Hazratganj',
    title: 'Home Tuition in Hazratganj, Lucknow | Tutor49',
    description: 'Looking for a home tutor in Hazratganj, Lucknow? Post your class, subjects, locality, schedule and monthly budget free for Tutor49 team review.',
    intro: 'Hazratganj is the central business area, and most families there want lessons in the evening after school. Posting a parent requirement is free. The Tutor49 team reviews it before it goes to tutors, and a match depends on the subject, travel time and the days you can keep.',
    local: 'State the days and the time window you can actually hold, plus the nearest landmark. Evening parking and traffic in the central area make a fixed slot more useful to a tutor than a wide "any time after school".',
    extra: ['Can lessons be scheduled around office hours?', 'Yes, put the time window you can keep in the requirement. Central Lucknow gets busy in the evening, so a fixed slot is easier for a tutor to accept than an open one.'],
  },
];

export const localityBySlug = (slug) => LOCALITIES.find((l) => l.slug === slug);
