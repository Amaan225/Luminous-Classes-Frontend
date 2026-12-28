import React from 'react';
import { Link } from 'react-router-dom';

const paper1 = [
  ['Child Development and Pedagogy', 30],
  ['Language I (Hindi)', 30],
  ['Language II (English)', 30],
  ['Mathematics', 30],
  ['Environmental Studies', 30],
];

const paper2 = [
  ['Child Development and Pedagogy', 30],
  ['Language I (Hindi)', 30],
  ['Language II (English, Urdu or Sanskrit)', 30],
  ['Mathematics and Science, or Social Studies and Social Science', 60],
];

const faqs = [
  ['How many questions are there in UPTET Paper 1?', 'Paper 1 has 150 questions worth 150 marks: 30 each from Child Development and Pedagogy, Language I, Language II, Mathematics and Environmental Studies. Every question carries 1 mark and there is no negative marking. The paper runs for 150 minutes.'],
  ['Is there negative marking in UPTET?', 'No. The pattern in Advertisement No. 10/2026 carries 1 mark for a correct answer and no deduction for a wrong answer, so it is worth attempting every question you can reason through.'],
  ['What is the UPTET 2027 exam date?', 'Advertisement No. 10/2026 lists 26 and 27 February 2027 as the exam dates, with the application window from 24 November to 23 December 2026. Dates can move, so confirm on the official UPESSC site before you plan around them.'],
  ['Does Tutor49 have UPTET practice sets?', 'Yes. Free timed sets are live for both papers, across seven subjects, including a 150-question full mock for each paper. The sectional sets use 30 questions in 30 minutes with no negative marking, and the full mocks use the real 150 questions in 150 minutes. The complete list is on the UPTET practice page.'],
  ['Is this page official?', 'No. Tutor49 is not connected to UPESSC or the UPTET. This page summarises the published pattern and links to free practice. Always read the official advertisement for eligibility, fees and dates.'],
];

function PatternTable({ title, rows, total }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-3">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-slate-700">
          <thead>
            <tr className="border-b border-slate-300">
              <th scope="col" className="py-2 pr-4 font-bold text-slate-900">Section</th>
              <th scope="col" className="py-2 font-bold text-slate-900">Questions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, count]) => (
              <tr key={name} className="border-b border-slate-200">
                <td className="py-2 pr-4">{name}</td>
                <td className="py-2">{count}</td>
              </tr>
            ))}
            <tr>
              <td className="py-2 pr-4 font-bold text-slate-900">Total</td>
              <td className="py-2 font-bold text-slate-900">{total} questions, {total} marks, 150 minutes</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function UptetExamPattern() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pt-12 pb-28 pl-4 pr-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-8">
          <Link to="/" className="hover:text-indigo-600 underline">Home</Link> <span aria-hidden="true">/</span> <Link to="/learn" className="hover:text-indigo-600 underline">Learn</Link> <span aria-hidden="true">/</span> UPTET exam pattern
        </nav>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">UPTET 2026-27: exam pattern, dates and free practice</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          The Uttar Pradesh Teacher Eligibility Test is conducted by UPESSC, Prayagraj. Advertisement No. 10/2026, dated 24 November 2026, lists the exam on 26 and 27 February 2027, with applications from 24 November to 23 December 2026. There are two papers: Paper 1 for teaching classes 1 to 5, and Paper 2 for classes 6 to 8.
        </p>
        <p className="text-slate-700 leading-relaxed mb-8">
          Both papers carry 150 questions and 150 marks in 150 minutes, with 1 mark per question and no negative marking. The pattern below is what the advertisement describes. Confirm dates, fees and eligibility on the official UPESSC site before you rely on them.
        </p>
        <div className="flex flex-wrap gap-3 mb-12">
          <Link to="/learn/uptet" className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Open the free UPTET practice sets</Link>
          <a href="https://upessc.up.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-indigo-500">Official UPESSC site</a>
        </div>

        <PatternTable title="Paper 1: primary level, classes 1 to 5" rows={paper1} total={150} />
        <PatternTable title="Paper 2: upper primary level, classes 6 to 8" rows={paper2} total={150} />

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">How the marking changes what you practise</h2>
          <p className="text-slate-700 leading-relaxed">
            With no negative marking, leaving a question blank costs you exactly the mark you would have had a one-in-four chance of winning. The useful habit is to answer every question, and to practise finishing inside the time rather than stopping early. In Paper 2 the subject section carries 60 of the 150 marks, so Mathematics and Science or Social Studies deserves the largest share of your revision time.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Practise in the UPTET shape</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The free sets on Tutor49 use 30 questions in 30 minutes, which is the sectional size of the real paper, not the full 150-minute sitting. Answers and explanations appear after you submit. You need a free account to open a set, and your attempts are saved to it.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 leading-relaxed">
            <li><Link to="/learn/uptet" className="text-indigo-600 underline">All UPTET practice sets</Link>, both papers, every subject, with the two 150-question full mocks</li>
            <li><Link to="/learn/uptet/mathematics" className="text-indigo-600 underline">UPTET Mathematics practice</Link></li>
            <li><Link to="/learn/uptet/child-development-and-pedagogy" className="text-indigo-600 underline">UPTET Child Development and Pedagogy practice</Link></li>
            <li><Link to="/learn/uptet/environmental-studies" className="text-indigo-600 underline">UPTET Environmental Studies practice</Link></li>
            <li><Link to="/learn/uptet/hindi-language-i" className="text-indigo-600 underline">UPTET Hindi Language I practice</Link></li>
            <li><Link to="/learn/uptet/social-studies" className="text-indigo-600 underline">UPTET Social Studies notes</Link></li>
            <li><Link to="/learn/ctet" className="text-indigo-600 underline">CTET practice sets</Link>, which use the same TET subjects and a 150-question full paper</li>
            <li><Link to="/learn" className="text-indigo-600 underline">All exams and subjects on Tutor49</Link></li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Questions candidates ask</h2>
          <div className="space-y-5">
            {faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-lg">{q}</h3>
                <p className="text-slate-700 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-slate-500 leading-relaxed mb-8">
          Tutor49 is not affiliated with UPESSC, the UPTET or any government body. Pattern and dates are taken from Advertisement No. 10/2026 dated 24 November 2026 and can change; the official advertisement is the only authority.
        </p>
        <Link to="/learn/uptet" className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Start with a free UPTET set</Link>
      </div>
    </main>
  );
}
