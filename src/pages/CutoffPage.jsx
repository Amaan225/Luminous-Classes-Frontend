import React from 'react';
import { Link } from 'react-router-dom';
import { cutoffBySlug } from '../cutoff-pages.js';
import Seo from '../Seo.jsx';

// Cut-off pages. Every number carries its cycle and the document it came from.
export default function CutoffPage({ slug }) {
  const data = cutoffBySlug(slug);
  if (!data) return null;
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pt-12 pb-28 pl-4 pr-16 sm:px-6 lg:px-8">
      <Seo title={data.title} description={data.description} />
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-8">
          <Link to="/" className="hover:text-indigo-600 underline">Home</Link> <span aria-hidden="true">/</span> <Link to="/learn" className="hover:text-indigo-600 underline">Learn</Link> <span aria-hidden="true">/</span> {data.exam} cut-off
        </nav>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">{data.h1}</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-4">{data.intro}</p>
        <p className="text-slate-700 leading-relaxed mb-8">{data.note}</p>
        <div className="flex flex-wrap gap-3 mb-12">
          {data.practice.map(([to, label]) => (
            <Link key={to} to={to} className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700">{label}</Link>
          ))}
        </div>
        {data.tables.map((table) => (
          <section className="mb-10" key={table.name}>
            <h2 className="text-2xl font-bold mb-3">{table.name}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-slate-700">
                <thead>
                  <tr className="border-b border-slate-300">
                    {table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-bold text-slate-900">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, i) => (
                    <tr key={i} className="border-b border-slate-200">
                      {row.map((cell, j) => <td key={j} className="py-2 pr-4">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Where these figures come from</h2>
          <ul className="space-y-2 text-slate-700">
            <li><a className="text-indigo-700 underline" href={data.source[0]} target="_blank" rel="noopener noreferrer">{data.source[1]}</a></li>
            {data.source2 && <li><a className="text-indigo-700 underline" href={data.source2[0]} target="_blank" rel="noopener noreferrer">{data.source2[1]}</a></li>}
            {data.source3 && <li><a className="text-indigo-700 underline" href={data.source3[0]} target="_blank" rel="noopener noreferrer">{data.source3[1]}</a></li>}
          </ul>
          <p className="text-sm text-slate-500 mt-4">{data.checked}</p>
        </section>
      </div>
    </main>
  );
}
