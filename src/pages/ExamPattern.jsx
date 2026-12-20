import React from 'react';
import { Link } from 'react-router-dom';
import { EXAM_PATTERNS, patternBySlug } from '../exam-patterns.js';
import { guideFor } from '../exam-guides.js';
import { CUTOFF_PAGES } from '../cutoff-pages.js';

// Exam pattern pages. Only facts that the official notice states, plus a link to the practice sets
// that already exist for that exam. Dates are included only where the advertisement is known.
export default function ExamPattern({ slug }) {
  const data = patternBySlug(slug);
  if (!data) return null;
  const others = EXAM_PATTERNS.filter((e) => e.slug !== slug);
  const cut = CUTOFF_PAGES.find((c) => c.exam === data.exam);
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pt-12 pb-28 pl-4 pr-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-8">
          <Link to="/" className="hover:text-indigo-600 underline">Home</Link> <span aria-hidden="true">/</span> <Link to="/learn" className="hover:text-indigo-600 underline">Learn</Link> <span aria-hidden="true">/</span> {data.exam} exam pattern
        </nav>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">{data.h1}</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-4">{data.intro}</p>
        <p className="text-slate-700 leading-relaxed mb-8">{data.note}</p>
        <div className="flex flex-wrap gap-3 mb-12">
          <Link to={'/learn/' + data.slug.replace('-exam-pattern', '')} className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Open the free practice sets</Link>
          <a href={data.source[0]} target="_blank" rel="noopener noreferrer" className="inline-block rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-indigo-500">{data.source[1]}</a>
          {cut && <Link to={'/' + cut.slug} className="inline-block rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-indigo-500">{data.exam} cut-off marks</Link>}
        </div>

        {data.papers.map((paper) => (
          <section className="mb-10" key={paper.name}>
            <h2 className="text-2xl font-bold mb-3">{paper.name}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-slate-700">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th scope="col" className="py-2 pr-4 font-bold text-slate-900">Section</th>
                    <th scope="col" className="py-2 font-bold text-slate-900">Questions</th>
                  </tr>
                </thead>
                <tbody>
                  {paper.rows.map(([name, count]) => (
                    <tr key={name} className="border-b border-slate-200">
                      <td className="py-2 pr-4">{name}</td>
                      <td className="py-2">{count}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2 pr-4 font-bold text-slate-900">Total</td>
                    <td className="py-2 font-bold text-slate-900">{paper.rows.reduce((n, r) => n + r[1], 0)} questions</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {(() => {
          const guide = guideFor(data.exam);
          const sections = Object.entries(guide?.sections || {});
          if (!sections.length) return null;
          return (
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-3">What each section covers</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                The syllabus each section prints, and how it is best spent inside the paper. The practice sets linked below are organised the same way, so a section here matches a section there.
              </p>
              {sections.map(([name, sec]) => (
                <div className="mb-6" key={name}>
                  <h3 className="text-xl font-bold mb-2">{name}</h3>
                  <p className="text-slate-700 leading-relaxed mb-2">{sec.inPaper}</p>
                  <ul className="list-disc pl-6 space-y-1 text-slate-700 leading-relaxed mb-2">
                    {sec.covers.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                  <p className="text-slate-700 leading-relaxed">{sec.approach}</p>
                </div>
              ))}
            </section>
          );
        })()}

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Practise in the exam shape</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The free sets on Tutor49 are timed, and answers with explanations appear after you submit. You need a free account to open a set, and your attempts are saved to it. Sectional sets use a shorter custom timer than the real paper, so treat them as practice on the section, not a full rehearsal.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 leading-relaxed">
            {data.practice.map(([href, label]) => (
              <li key={href}><Link to={href} className="text-indigo-600 underline">{label}</Link></li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Questions candidates ask</h2>
          <div className="space-y-5">
            {data.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-lg">{q}</h3>
                <p className="text-slate-700 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-slate-500 leading-relaxed mb-8">
          Tutor49 is not affiliated with CBSE, SSC or any government body. The pattern above follows the official scheme; the official notice is the only authority for dates, fees and eligibility.
        </p>
        <nav aria-label="Other exam patterns" className="mb-10">
          <h2 className="text-xl font-bold mb-3">Other exam patterns</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {others.map((e) => (
              <li key={e.slug}><Link to={'/' + e.slug} className="text-indigo-600 underline">{e.exam} exam pattern</Link></li>
            ))}
            <li><Link to="/uptet-exam-pattern" className="text-indigo-600 underline">UPTET exam pattern and dates</Link></li>
          </ul>
        </nav>
        <Link to={'/learn/' + data.slug.replace('-exam-pattern', '')} className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Start a free practice set</Link>
      </div>
    </main>
  );
}
