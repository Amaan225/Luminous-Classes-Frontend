import React from 'react';
import { Link } from 'react-router-dom';
import { NOTE_PAGES, noteBySlug } from '../notes-pages.js';

// A public page for one exam note: its structure, its key rules, and the way into the timed set it belongs to.
// The PDF itself stays behind the learner login; this is the part search can read.
export default function NotePage({ slug }) {
  const note = noteBySlug(slug);
  if (!note) return null;
  const others = NOTE_PAGES.filter((n) => n.slug !== slug && n.subject === note.subject);
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pt-12 pb-28 pl-4 pr-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-8">
          <Link to="/" className="hover:text-indigo-600 underline">Home</Link> <span aria-hidden="true">/</span> <Link to="/learn" className="hover:text-indigo-600 underline">Learn</Link> <span aria-hidden="true">/</span> <Link to={note.hubPath} className="hover:text-indigo-600 underline">{note.exam}</Link> <span aria-hidden="true">/</span> Notes
        </nav>
        <p className="text-sm font-bold uppercase tracking-wide text-indigo-600 mb-3">{note.subject} notes</p>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">{note.h1}</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-8">{note.intro}</p>
        <div className="flex flex-wrap gap-3 mb-12">
          <Link to={note.setPath} className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">Practise {note.subject} with the timer</Link>
          <Link to={note.hubPath} className="inline-block rounded-xl border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-indigo-500">All {note.exam} sets</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">What the note covers</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-slate-700">
              <thead>
                <tr className="border-b border-slate-300">
                  <th scope="col" className="py-2 pr-4 font-bold text-slate-900">Section</th>
                  <th scope="col" className="py-2 font-bold text-slate-900">What it covers</th>
                </tr>
              </thead>
              <tbody>
                {note.covers.map(([name, what]) => (
                  <tr key={name} className="border-b border-slate-200 align-top">
                    <th scope="row" className="py-2 pr-4 font-semibold text-slate-900">{name}</th>
                    <td className="py-2">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">The rules it drills</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-slate-700">
              <thead>
                <tr className="border-b border-slate-300">
                  <th scope="col" className="py-2 pr-4 font-bold text-slate-900">Rule</th>
                  <th scope="col" className="py-2 font-bold text-slate-900">What it says</th>
                </tr>
              </thead>
              <tbody>
                {note.rules.map(([rule, says]) => (
                  <tr key={rule} className="border-b border-slate-200 align-top">
                    <th scope="row" className="py-2 pr-4 font-semibold text-slate-900">{rule}</th>
                    <td className="py-2">{says}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">How to use it</h2>
          <p className="text-slate-700 leading-relaxed">{note.howTo}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">The full note</h2>
          <p className="text-slate-700 leading-relaxed">
            The complete note is a {note.pages}-page PDF, free with a Tutor49 account. It carries the worked examples, the full lists, and a short practice quiz with answers. This page is the outline and the rules; the PDF is the part you keep.
          </p>
          <p className="text-slate-700 leading-relaxed mt-3">
            <Link to="/learn?view=notes" className="text-indigo-600 underline">Open the notes library</Link> to download it, or go straight to the <Link to={note.setPath} className="text-indigo-600 underline">timed {note.subject} set</Link>.
          </p>
        </section>

        {others.length > 0 && (
          <nav aria-label={'Other ' + note.subject + ' notes'} className="mb-10">
            <h2 className="text-2xl font-bold mb-3">Other {note.subject} notes</h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              {others.map((n) => <li key={n.slug}><Link to={'/notes/' + n.slug} className="text-indigo-600 underline">{n.h1}</Link></li>)}
            </ul>
          </nav>
        )}

        <p className="text-sm text-slate-500 leading-relaxed">
          Written by Tutor49. Every fact on this page is taken from the note itself, which was checked on 19 December 2026. Tutor49 is not connected to the exam body.
        </p>
      </div>
    </main>
  );
}
