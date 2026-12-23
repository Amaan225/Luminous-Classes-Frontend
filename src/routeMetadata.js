// Shared by the initial HTML build and client-side navigation.
import { EXAM_PATTERNS } from './exam-patterns.js';
import { NOTE_PAGES } from './notes-pages.js';
export const SITE = 'https://www.tutor49.in';
export const routeMetadata = {
  '/ctet-cutoff': {
    title: 'CTET Qualifying Marks 2026: 60 Per Cent, 90 of 150 | Tutor49',
    description: 'CTET qualifying marks: 60 per cent, which is 90 out of 150, quoted from the CTET September 2026 Information Bulletin. The bulletin publishes no separate reduced pass mark.',
  },
  '/ugc-net-cutoff': {
    title: 'UGC NET Cut Off Marks, June 2026 Cycle | Tutor49',
    description: 'UGC NET June 2026 cut-off marks for Sociology, Commerce and English, category wise, taken from the NTA notice dated 17 September 2026.',
  },
  '/ssc-cgl-cutoff': {
    title: 'SSC CGL Cut Off Marks, 2025 and 2024 Cycles | Tutor49',
    description: 'SSC CGL cut-off marks taken from the Commission result write-ups: the 2025 final write-up dated 14 May 2026 and the 2024 final write-up, each labelled with its cycle.',
  },

  '/': {
    title: 'Tutor49 | Find Home Tutors in Lucknow',
    description: 'Connect with tutors for home tuition in Lucknow. Share the class, subjects, area and monthly budget with Tutor49.',
  },
  '/parent': {
    title: 'Home Tuition in Lucknow - Post Requirement Free | Tutor49',
    description: 'Post your home tuition requirement in Lucknow free. Share the class, subjects, area and budget, and the Tutor49 team reviews it before sharing it with tutors.',
  },
  '/tutor': {
    title: 'Home Tuition Leads in Lucknow - Reviewed Leads | Tutor49',
    description: 'Home tuition leads in Lucknow for tutors: parent requirements are reviewed by the Tutor49 team, and you can see lead details before unlocking a contact.',
  },
  '/register': {
    title: 'Tutor Registration | Tutor49',
    description: 'Register as a home tutor on Tutor49.',
  },
  '/learn': {
    title: 'Learn with Tutor49 | Notes and Timed Practice',
    description: 'Browse learning material published by Tutor49, download watermarked notes and practise with timed quizzes.',
  },
  '/home-tuition-mawaiyya-lucknow': {
    title: 'Home Tuition in Mawaiyya, Lucknow | Tutor49',
    description: 'Looking for home tuition in Mawaiyya, Lucknow? Post your class, subjects, locality, schedule and monthly budget free for Tutor49 team review.',
  },
  '/uptet-exam-pattern': {
    title: 'UPTET 2026-27 Exam Pattern, Dates and Free Practice | Tutor49',
    description: 'UPTET Paper 1 and Paper 2 pattern: 150 questions, 150 marks, 150 minutes, no negative marking. Exam 26 and 27 February 2027 per Advertisement No. 10/2026, plus free practice sets.',
  },
  '/home-tuition-lucknow': {
    title: 'Home Tuition in Lucknow, Area by Area | Tutor49',
    description: 'Home tuition in Lucknow across Gomti Nagar, Indira Nagar, Aliganj, Hazratganj, Alambagh, Krishna Nagar, Vibhuti Khand and Singar Nagar. How to describe your area so a tutor can judge the journey.',
  },
  '/terms': {
    title: 'Terms and Conditions | Tutor49',
    description: 'Terms and conditions for using Tutor49.',
  },
  '/privacy': {
    title: 'Privacy Policy | Tutor49',
    description: 'What personal information Tutor49 collects from parents, tutors and learners, why, where it is stored, and how to have it removed.',
  },
};


// Exam pattern pages that sit beside the practice sets.
for (const paper of EXAM_PATTERNS) {
  routeMetadata['/' + paper.slug] = { title: paper.title, description: paper.description };
}

// Public pages for the exam notes. The PDFs stay behind the login; these carry the structure and the rules.
for (const note of NOTE_PAGES) {
  routeMetadata['/notes/' + note.slug] = { title: note.title, description: note.description };
}
