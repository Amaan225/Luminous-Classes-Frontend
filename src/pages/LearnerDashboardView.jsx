import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {Flame,BookOpen,Clock,Target,LogOut,ChevronRight,ChevronDown} from 'lucide-react';
import '../learner.css';
import '../learner-dashboard.css';
import {markText,kindLabels} from '../learner-content';
const TABS=['Overview','Quizzes','Notes','Account'];
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'});
const when=d=>new Date(d).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const fmt=n=>Number.isInteger(n)?String(n):n.toFixed(2).replace(/0$/,'');
const OPEN_KEY='t49-dash-open';
const readOpen=()=>{try{const v=JSON.parse(sessionStorage.getItem(OPEN_KEY)||'[]');return new Set(Array.isArray(v)?v:[])}catch{return new Set()}};
// One collapsible block. Closed by default, with the headline number still visible so a closed block says something.
// The header is a real button: keyboard and screen reader get aria-expanded and aria-controls, and the open state
// lives in sessionStorage so a re-render or a return to the dashboard does not snap everything shut.
function Fold({id,title,summary,open,onToggle,children}){
 const panel='dash-panel-'+id;
 return <section className="ld-card ld-fold">
  <button type="button" className="ld-fold-head" aria-expanded={open} aria-controls={panel} onClick={()=>onToggle(id)}>
   <span className="ld-fold-text"><span className="ld-fold-title">{title}</span><small className="ld-fold-sum">{summary}</small></span>
   <ChevronDown size={20} className={'ld-fold-icon'+(open?' open':'')} aria-hidden="true"/>
  </button>
  <div className="ld-fold-body" id={panel} hidden={!open}>{children}</div>
 </section>;
}
// Presentational only: every number comes from props. The real page passes server data, the preview route passes labelled samples.
export default function LearnerDashboardView({quizzes,libNotes,name,data,attempts,notes,onOpenAttempt,onSignOut,onExport,onDeleteRequest,onDeleteCancel,deleteRequestedAt,message}){
 const [confirm,setConfirm]=useState(false);
 const [open,setOpen]=useState(readOpen);
 const toggle=id=>setOpen(prev=>{const next=new Set(prev);if(next.has(id))next.delete(id);else next.add(id);try{sessionStorage.setItem(OPEN_KEY,JSON.stringify([...next]))}catch{/* storage blocked */}return next});
 const first=(name||'').split(' ')[0]||'there';const empty=!data||data.empty;const max=Math.max(...(data?.week||[]).map(x=>x.tests),1);
 const weekTotal=(data?.week||[]).reduce((t,x)=>t+x.tests,0);
 const today=(data?.week||[])[(data?.week||[]).length-1]?.tests||0;
 const weak=(data?.sections||[]).slice().sort((a,b)=>a.accuracy-b.accuracy)[0];
 const latest=attempts?.[0];
 return <>
  <div className="ld-hello"><div><p className="ld-greet">Good day</p><h1>{first}{!empty&&data.streak>1?' · '+data.streak+' day streak':''}</h1></div><Link className="learn-button" to="/learn?view=quizzes">{empty?'Start your first test':'Continue practice'} <ChevronRight size={16}/></Link></div>
  {attempts?.[0]&&(()=>{const a=attempts[0];const pct=a.maxScore>0?Math.max(0,Math.round(100*a.score/a.maxScore)):0;return <button className="ld-last" onClick={()=>onOpenAttempt?.(a.attemptId)}><div><small>Last practice</small><b>{a.title}</b><strong>{fmt(a.score)} / {fmt(a.maxScore)}</strong><small className="ld-sub">Ring shows score out of total marks</small></div><span className="ld-ring" style={{'--p':pct+'%'}} aria-label={'Score '+pct+' percent'}><i>{pct}%</i></span></button>})()}
  {quizzes?.length>0&&<section className="ld-short" aria-label="Practice tests"><h2>Practice tests</h2>{quizzes.slice(0,2).map((q,i)=><Link key={q.id} to="/learn?view=quizzes" className={'ld-row'+(i===0?' lav':'')}><span><b>{q.title}</b><small>{q.questionCount} questions · {q.minutes} min · {markText(q)}</small></span><ChevronRight size={18}/></Link>)}</section>}
  {libNotes?.length>0&&<section className="ld-short" aria-label="Notes library"><h2>Notes library</h2><Link to="/learn?view=notes" className="ld-row dark"><span><b>{libNotes[0].title}</b><small>{libNotes[0].pages} {libNotes[0].pages===1?'page':'pages'} · PDF{libNotes.length>1?' · +'+(libNotes.length-1)+' more':''}</small></span><ChevronRight size={18}/></Link></section>}
  {message&&!deleteRequestedAt&&<p role="status" className="learn-notice">{message}</p>}
  {deleteRequestedAt&&<section className="ld-pending"><b>Learner data deletion requested</b><p className="learn-small">Requested {when(deleteRequestedAt)}. Your dashboard is paused. Cancel to restore it.</p><button className="learn-button secondary" onClick={onDeleteCancel}>Cancel deletion</button></section>}
  {(empty?<section className="ld-empty"><BookOpen size={26}/><h2>No results yet</h2><p className="learn-small">Take a timed test and your score, accuracy and section performance will appear here. Nothing is shown until there is real data.</p><Link className="learn-button" to="/learn?view=quizzes">Browse tests</Link></section>:<>
    <section className="ld-stats" aria-label="Summary"><div><Flame size={18}/><b>{data.streak}</b><span>day streak</span></div><div><BookOpen size={18}/><b>{data.tests}</b><span>tests taken</span></div><div><Target size={18}/><b>{data.accuracy==null?'-':data.accuracy+'%'}</b><span>average accuracy</span></div><div><Clock size={18}/><b>{data.minutes}</b><span>minutes practised</span></div></section>
    {attempts?.length>1&&(()=>{const last=attempts.slice(0,10).sort((a,b)=>new Date(a.submittedAt)-new Date(b.submittedAt));const pct=a=>a.maxScore>0?Math.max(0,Math.round(100*a.score/a.maxScore)):0;const best=attempts.reduce((m,a)=>Math.max(m,pct(a)),0);const firstA=last[0],latestA=last[last.length-1];const delta=pct(latestA)-pct(firstA);return <Fold id="trend" title="Progress over attempts" summary={`Best ${best}% · latest ${pct(latestA)}%`} open={open.has('trend')} onToggle={toggle}>
     <p className="learn-small">Each bar is one finished test, oldest on the left. Height is the share of total marks you scored, so you can see whether you are getting better rather than just what you scored last.</p>
     <div className="ld-trend" role="img" aria-label={'Score share per test, oldest first: '+last.map(a=>when(a.submittedAt).split(',')[0]+' '+pct(a)+' percent').join(', ')}>{last.map(a=>{const v=pct(a);return <div key={a.attemptId}><em>{v}%</em><span style={{height:(v*0.75+8)+'px'}} className={v===best?'best':''}/><small>{when(a.submittedAt).split(',')[0]}</small></div>})}</div>
     <p className="learn-small">Best {best}% · latest {pct(latestA)}% · {delta===0?'same as':(delta>0?'up '+delta+' points on':'down '+Math.abs(delta)+' points on')} your first of these {last.length}. Marks, not rank.</p>
    </Fold>})()}
    <Fold id="week" title="Tests taken this week" summary={`${weekTotal} this week · ${today} today`} open={open.has('week')} onToggle={toggle}>
     <p className="learn-small">Number of tests finished each day, last 7 days.</p>
     <div className="ld-week" role="img" aria-label={'Tests finished per day: '+data.week.map(x=>day(x.date)+' '+x.tests).join(', ')}>{data.week.map(x=><div key={x.date}><em>{x.tests}</em><span style={{height:(x.tests/max*60+(x.tests?6:2))+'px'}} className={x.tests?'on':''}/><small>{day(x.date)}</small></div>)}</div>
    </Fold>
    <Fold id="sections" title="Accuracy by section" summary={weak?`Weakest: ${weak.name} ${weak.accuracy}%`:'Not enough answers yet'} open={open.has('sections')} onToggle={toggle}>
     <p className="learn-small">Correct answers as a share of questions you attempted. A section appears after 5 attempted answers.</p>
     {data.sections.length?<ul className="ld-bars">{data.sections.map(s=><li key={s.name}><div><span>{s.name}</span><b>{s.accuracy}%</b></div><i><u style={{width:s.accuracy+'%'}} className={s.accuracy<60?'low':''}/></i><small>{s.attempted} questions attempted{s.accuracy<60?' \u00b7 Below 60%, worth more practice':''}</small></li>)}</ul>:<p className="learn-small">Not enough answers yet.</p>}
    </Fold></>)}
  <Fold id="recent" title="Recent results" summary={attempts?.length?`${attempts.length} result${attempts.length===1?'':'s'}${latest?` · last ${fmt(latest.score)} / ${fmt(latest.maxScore)}`:''}`:'No finished tests yet'} open={open.has('recent')} onToggle={toggle}>
   {attempts?.length?attempts.map(r=><button key={r.attemptId} className="learn-history-row" onClick={()=>onOpenAttempt?.(r.attemptId)}><span><b>{r.title}</b><small>{kindLabels[r.kind]?kindLabels[r.kind]+' \u00b7 ':''}{when(r.submittedAt)} · {Math.round((r.seconds||0)/60)} min</small></span><strong>Score {fmt(r.score)} / {fmt(r.maxScore)} · {r.correct+r.wrong?Math.round(100*r.correct/(r.correct+r.wrong)):0}% accuracy · Review <ChevronRight size={15}/></strong></button>):<p className="learn-small">No finished tests yet.</p>}
   <p className="learn-small">Score is net of negative marking. Accuracy is correct out of attempted. Open a result to review each question with your answer, the correct one and the explanation. Inside a result you can filter by Incorrect or Unanswered, and by section.</p>
  </Fold>
  <Fold id="notes" title="Notes you opened" summary={notes?.length?`${notes.length} note${notes.length===1?'':'s'}`:'None yet'} open={open.has('notes')} onToggle={toggle}>
   {notes?.length?notes.map(n=><div key={n.id} className="ld-note"><BookOpen size={20}/><div><b>{n.title}</b><small>Opened {when(n.lastOpenedAt)}</small></div></div>):<p className="learn-small">Notes you open will be listed here.</p>}
   <Link className="learn-button secondary" to="/learn?view=notes">Browse notes</Link>
  </Fold>
  {<details className="ld-card ld-account"><summary><h2>Account</h2></summary><p className="learn-small">Signed in with Google. We keep your name, email, your test attempts and the notes you opened. Nothing is shared with tutors or parents.</p><div className="ld-actions"><button className="learn-button secondary" onClick={onSignOut}><LogOut size={15}/> Sign out</button><button className="learn-button secondary" onClick={onExport}>Download my learner data</button><button className="learn-button secondary" onClick={()=>setConfirm(true)}>Delete my learner data</button></div>
   {confirm&&<div className="ld-pending"><b>Delete your learner data?</b><p className="learn-small">This removes your test attempts, results and notes list. Your Google sign-in and any tutor account stay as they are. You can cancel the request before it is processed.</p><div className="ld-actions"><button className="learn-button" onClick={()=>{setConfirm(false);onDeleteRequest?.()}}>Request deletion</button><button className="learn-button secondary" onClick={()=>setConfirm(false)}>Keep my data</button></div></div>}</details>}
 </>}
