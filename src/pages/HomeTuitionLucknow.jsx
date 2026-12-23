import React from 'react';
import { Link } from 'react-router-dom';
import { AREAS, OTHER_AREAS } from '../locality-data.js';

const faqs = [
  ['Is posting a parent requirement free?', 'Yes. Parents submit a requirement for free. Tutor registration and contact-unlock charges are separate, and for a requirement posted online the parent and tutor agree the tuition fee directly.'],
  ['Will I get a tutor in my area?', 'Posting does not guarantee a tutor. A match depends on the class, the subject, the travel distance and the hours a tutor can keep where you live, so the more precisely you describe the address, the easier it is to answer.'],
  ['What should I write in the requirement?', 'The class and board, the subjects, your exact locality or nearest landmark, the days and time window you can hold, and a monthly budget. Keep a child\'s full address and other private details out of the public description and share them privately later.'],
  ['Which parts of Lucknow does Tutor49 cover?', 'The areas on this page, plus Alambagh, Krishna Nagar, Vibhuti Khand and Singar Nagar. If you are elsewhere in Lucknow, post the requirement with the nearest landmark; the team can tell you whether it can be reviewed for that distance.'],
  ['How is the fee decided?', 'The parent and the tutor agree the fee directly. It depends on the class, subjects, how often lessons happen, travel and the tutor. This page does not quote a local market price.'],
];

export default function HomeTuitionLucknow() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pt-12 pb-28 pl-4 pr-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-8">
          <Link to="/" className="hover:text-indigo-600 underline">Home</Link> <span aria-hidden="true">/</span> Home tuition in Lucknow
        </nav>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Home tuition in Lucknow, area by area</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-4">
          Tutor49 takes parent requirements from across Lucknow. What decides whether a tutor can take a requirement is rarely the subject; it is the journey and the hours. This page goes area by area and says how to describe an address so a tutor can judge that before anything else.
        </p>
        <p className="text-slate-700 leading-relaxed mb-8">
          Posting a requirement is free. The team reviews it before it is shared with tutors, and a match still depends on the subject, the distance and the time you can offer.
        </p>
        <Link to="/parent" className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700 mb-12">Post a requirement free</Link>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Areas and how to describe them</h2>
          <div className="space-y-8">
            {AREAS.map((a) => (
              <div key={a.key} id={a.key}>
                <h3 className="text-xl font-bold mb-2">{a.area}</h3>
                <p className="text-slate-700 leading-relaxed mb-2">{a.intro}</p>
                <p className="text-slate-700 leading-relaxed">{a.local}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Other areas in Lucknow</h2>
          <p className="text-slate-700 leading-relaxed mb-3">
            {OTHER_AREAS.join(', ')} are also on the Tutor49 listing. The same rule applies there: name the nearest landmark, the class, the subjects, the days and the time window, and a monthly budget.
          </p>
          <p className="text-slate-700 leading-relaxed">
            There is a separate page for <Link to="/home-tuition-mawaiyya-lucknow" className="text-indigo-600 underline">Mawaiyya</Link>, where the Tutor49 office is.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">What a parent can ask for</h2>
          <p className="text-slate-700 leading-relaxed">
            School tuition from class 1 to 12, a particular board, single subjects or a full set, and exam preparation. Put the details in the requirement and the team will review them. Tutor49 does not promise that a teacher is available for every class or subject in every area.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">How an online parent requirement works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 leading-relaxed">
            <li>Post the class, subjects, locality, schedule and monthly budget through the free parent form.</li>
            <li>Tutor49 reviews the submission before it appears for tutors.</li>
            <li>Interested tutors may choose to unlock the contact after payment verification, then discuss the requirement directly.</li>
            <li>Parent and tutor agree the teaching plan and final tuition fee themselves.</li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Before you agree to tuition</h2>
          <p className="text-slate-700 leading-relaxed">
            Ask about the tutor's qualifications and experience, how lessons will be planned, travel and timing, and the final fee. Ask about any demo terms before booking one. Tutor49 admin approval is not a guarantee of teaching ability or suitability for a particular child.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Questions parents ask</h2>
          <div className="space-y-5">
            {faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-lg">{q}</h3>
                <p className="text-slate-700 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <Link to="/parent" className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Post a requirement free</Link>
      </div>
    </main>
  );
}
