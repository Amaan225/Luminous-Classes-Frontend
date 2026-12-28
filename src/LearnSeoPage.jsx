import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import Seo from './Seo.jsx';
import {buildLearnRoutes,profileLink,samplesFromCatalog} from './learn-seo.js';
import {kindLabels,difficultyLabels,markText} from './learner-content.js';
import {getLearnSeoData} from './learn-seo-data.js';
import {guideFor,sectionFor} from './exam-guides.js';
import {noteById} from './notes-pages.js';
import './learner.css';
// Every exam with a pattern page links down to it from its hub and its subject pages, so the spine runs
// pattern page <-> exam hub <-> sets in both directions.
const PATTERN_LINKS={UPTET:'/uptet-exam-pattern',CTET:'/ctet-exam-pattern','SSC CHSL':'/ssc-chsl-exam-pattern','SSC CGL':'/ssc-cgl-exam-pattern','SSC MTS':'/ssc-mts-exam-pattern','SSC GD':'/ssc-gd-exam-pattern','RRB NTPC':'/rrb-ntpc-exam-pattern','IBPS PO':'/ibps-po-exam-pattern','UGC NET':'/ugc-net-exam-pattern'};

function count(items){const q=items.filter(i=>i.type==='quiz').length,n=items.filter(i=>i.type==='note').length;const bits=[];if(q)bits.push(q+(q===1?' test':' tests'));if(n)bits.push(n+(n===1?' note':' notes'));return bits.join(' and ')||'nothing published yet'}

// Full index of every published exam and subject page. Rendered server-side on /learn so the hub is a real
// page rather than a sign-in card, and used as the "practice by exam" list.
export function LearnSeoLinks(){
 const d=getLearnSeoData();const routes=(d?.routes||[]);
 const exams=routes.filter(r=>!r.subject);
 if(!exams.length)return null;
 return <nav className="learn-seo-links" aria-label="Practice by exam">
  <h2>Free practice by exam</h2>
  <p className="learn-small">{routes.length} pages of free timed practice, written for the exam pattern each one names. Every set shows the answers after you submit.</p>
  <ul className="learn-index">{exams.map(r=>{const subs=routes.filter(x=>x.exam===r.exam&&x.subject);return <li key={r.path}>
   <a href={r.path}>{r.exam}</a> <small>{count(r.items)}</small>
   {PATTERN_LINKS[r.exam]&&<> · <a href={PATTERN_LINKS[r.exam]}>exam pattern</a></>}
   {subs.length>0&&<ul>{subs.map(s=><li key={s.path}><a href={s.path}>{s.subject}</a> <small>{count(s.items)}</small></li>)}</ul>}
  </li>})}</ul>
 </nav>;
}

// Static, in the served HTML: the first ten questions of a set with the correct option marked, so a visitor can judge the
// level before signing in. Not a <details> toggle and not fetched on the client, so it is in the HTML a crawler reads.
function SampleQuestions({quiz,sample,exam,subject}){
 const shown=sample.length,total=quiz.questions||shown;
 return <section className="learn-group learn-sample" aria-label="Sample questions from this set">
  <h2 className="learn-group-title">{`Sample questions from this set, ${shown} of ${total}`}</h2>
  <ol className="learn-sample-list">{sample.map(q=><li key={q.n}>
   <p className="learn-sample-q"><span className="learn-sample-n">{q.n}.</span>{q.text}</p>
   <ol className="learn-sample-opts">{q.options.map((o,i)=><li key={i} className={i===q.answer?'is-correct':''}><span className="learn-sample-key">{'ABCDEFGH'[i]}</span>{o}{i===q.answer&&<b className="learn-sample-mark">Correct answer</b>}</li>)}</ol>
   <p className="learn-sample-why">{q.explanation||'Explanation being added.'}</p>
  </li>)}</ol>
  <p className="learn-small">These are the first {shown} questions of {quiz.title}, printed here with the answers marked. The rest appear only when you start the set.</p>
  <p className="learn-small">Marking for this set: {markText(quiz)}.</p>
  <p className="learn-small">The full set is timed: {total} questions in {quiz.minutes} minutes, scored when you submit.</p>
  <p><a className="learn-button" href={profileLink(exam,subject)}>Start the full set</a></p>
 </section>;
}

function Facts({rows}){
 if(!rows?.length)return null;
 return <table className="learn-facts"><tbody>{rows.map(([k,v])=><tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>;
}
function PatternTable({pattern}){
 if(!pattern)return null;
 return <section className="learn-guide-block">
  <h2>{pattern.title}</h2>
  <div className="learn-table-wrap"><table className="learn-pattern">
   <thead><tr>{pattern.head.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
   <tbody>{pattern.rows.map(r=><tr key={r.join('|')}>{r.map((c,i)=>i===0?<th key={i} scope="row">{c}</th>:<td key={i}>{c}</td>)}</tr>)}</tbody>
  </table></div>
  {pattern.note&&<p className="learn-small">{pattern.note}</p>}
 </section>;
}

export default function LearnSeoPage({exam,subject}){
 const path='/learn/'+exam+(subject?'/'+subject:'');
 const [routes,setRoutes]=useState(()=>getLearnSeoData()?.routes||null);
 const [samples,setSamples]=useState(()=>getLearnSeoData()?.samples||{});
 // Build-time data can be stale (an item unpublished after the build). Re-check the live catalog; a route with nothing published turns noindex.
 useEffect(()=>{let live=true;fetch('/api/learn/catalog').then(r=>r.ok?r.json():null).then(c=>{if(!live)return;if(c&&Array.isArray(c.quizzes)&&Array.isArray(c.notes)){setRoutes(buildLearnRoutes(c));setSamples(samplesFromCatalog(c))}else setRoutes(old=>old||[])}).catch(()=>{if(live)setRoutes(old=>old||[])});return()=>{live=false}},[]);
 const route=(routes||[]).find(r=>r.path===path);
 if(routes&&!route)return <div className="learn-shell"><Seo title="Not found | Tutor49" noindex/><main className="learn-main"><h1>No practice published here yet</h1><p className="learn-intro">There are no published items for this selection. <a href="/learn">Open the learning library</a>.</p></main></div>;
 if(!route)return <div className="learn-shell"><main className="learn-main"><h1>Loading practice</h1></main></div>;
 const subs=(routes||[]).filter(r=>r.exam===route.exam&&r.subject&&!route.subject);
 const others=(routes||[]).filter(r=>!r.subject&&r.exam!==route.exam);
 const quizzes=route.items.filter(i=>i.type==='quiz'),notes=route.items.filter(i=>i.type==='note');
 // The sample is the first ten questions of the page's first set, printed in the served HTML with the answers marked.
 const sampleQuiz=quizzes.find(q=>(samples[q.id]||[]).length>0);
 const guide=guideFor(route.exam);
 const section=sectionFor(route.exam,route.subject);
 // Same subject in other exams: the sideways link the page was missing.
 const cross=(route.subject?(routes||[]).filter(r=>r.subject===route.subject&&r.exam!==route.exam):[]).slice(0,4);
 return <div className="learn-shell"><Seo title={route.title} description={route.description} path={route.path}/>
  <header className="learn-header"><a className="learn-logo" href="/">TUTO₹<span>49</span></a><nav aria-label="Main navigation"><a href="/parent">Parents</a><a href="/tutor">Tutors</a><a href="/learn">Learn</a></nav></header>
  <main className="learn-main"><nav aria-label="Breadcrumb" className="learn-small"><a href="/learn">Learn</a>{route.subject&&<> / <a href={'/learn/'+exam}>{route.exam}</a></>}</nav>
   <h1>{route.exam}{route.subject?' '+route.subject:''} practice set</h1>
   <p className="learn-intro">{route.description}</p>
   {guide&&<section className="learn-guide" aria-label={route.exam+' at a glance'}>
    <h2>{route.exam}: what the exam looks like</h2>
    <Facts rows={guide.facts}/>
    <PatternTable pattern={guide.pattern}/>
   </section>}
   {subs.length>0&&<nav aria-label="Subjects" className="learn-seo-links"><h2>By subject</h2><ul>{subs.map(r=><li key={r.path}><a href={r.path}>{r.subject}</a></li>)}</ul></nav>}
   {PATTERN_LINKS[route.exam]&&<p className="learn-small">More on the exam itself: <a href={PATTERN_LINKS[route.exam]}>{route.exam} exam pattern, marks and dates</a>.</p>}
   {quizzes.length>0&&<section className="learn-group" aria-label="Timed tests"><h2 className="learn-group-title">Timed tests</h2><div className="learn-quiz-list">{quizzes.map(q=><article className="learn-quiz" key={q.id}><div><h3>{q.title}</h3><p className="learn-kind"><span>{kindLabels[q.kind]||kindLabels.practice}</span>{q.difficulty&&<span className="learn-diff">{difficultyLabels[q.difficulty]}</span>}</p><p>{q.description}</p><div className="learn-metadata"><span>{q.questions} questions</span><span>{q.minutes} minutes</span></div></div></article>)}</div><p><a className="learn-button" href={profileLink(route.exam,route.subject)}>Open these tests</a></p></section>}
   {sampleQuiz&&<SampleQuestions quiz={sampleQuiz} sample={samples[sampleQuiz.id]} exam={route.exam} subject={route.subject}/>}
   {notes.length>0&&<section className="learn-group" aria-label="Notes"><h2 className="learn-group-title">Notes</h2><ul>{notes.map(n=>{const page=noteById(n.id);return <li key={n.id}>{page?<Link to={'/notes/'+page.slug}><b>{n.title}</b></Link>:<b>{n.title}</b>}{n.description&&<> · {n.description}</>}{page&&<> · <Link to={'/notes/'+page.slug}>outline and rules</Link></>}</li>})}</ul></section>}
   {section&&<section className="learn-guide-block" aria-label={'What this section is in the real paper'}>
    <h2>What this section is in the real {route.exam} paper</h2>
    <p>{section.inPaper}. Topics this section covers:</p>
    <ul className="learn-topics">{section.covers.map(t=><li key={t}>{t}</li>)}</ul>
    <p>{section.approach}</p>
   </section>}
   {guide&&<section className="learn-guide-block"><h2>How to use these sets</h2>{guide.howTo.map(p=><p key={p}>{p}</p>)}</section>}
   {guide&&<section className="learn-guide-block"><h2>Questions people ask</h2>{guide.faqs.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}</section>}
   {cross.length>0&&<nav aria-label="Same subject in other exams" className="learn-seo-links"><h2>{route.subject} in other exams</h2><ul>{cross.map(r=><li key={r.path}><a href={r.path}>{r.exam}</a></li>)}</ul></nav>}
   <p className="learn-small">Self-practice on your own device. Not an official exam, and the timer is not a proctored one.</p>
   {guide&&<p className="learn-small">Pattern checked against {guide.source} on {guide.checked}. Tutor49 is not connected to the exam body; always read the official notice for dates, eligibility and fees.</p>}
   {others.length>0&&<nav aria-label="Other exams" className="learn-seo-links"><h2>Other exams</h2><ul>{others.map(r=><li key={r.path}><a href={r.path}>{r.exam}</a></li>)}</ul></nav>}
  </main></div>;
}
