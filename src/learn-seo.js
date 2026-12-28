import {learnerTargets,learnerSubjects,WHOLE_EXAM,kindLabels,difficultyLabels} from './learner-content.js';
// Builds crawlable /learn/<exam>[/<subject>] routes from the PUBLISHED catalog only.
// A route exists only when it has at least one real published item. The catalog never carries questions or answers.
export const slugify=s=>String(s).toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const firstPara=t=>String(t||'').split(/\n\s*\n/)[0].trim();
const item=(x,type)=>({type,id:x.id,title:x.title,description:firstPara(x.description),kind:x.kind||'',difficulty:x.difficulty||'',questions:x.questionCount||0,minutes:x.minutes||0,pages:x.pages||0,subjects:x.subjects||[],marks:typeof x.marks==='number'?x.marks:1,negativeMarks:typeof x.negativeMarks==='number'?x.negativeMarks:0,sampleCount:Array.isArray(x.sample)?x.sample.length:0,updatedAt:x.updatedAt||''});
const examTargets=learnerTargets.exam.filter(t=>t!=='Other exam');
const examSubjects=learnerSubjects.exam.filter(s=>s!==WHOLE_EXAM);
// A /learn/<exam>/<subject> page exists only when the official pattern prints that section and we hold a real set for it.
// Where our own subject label does not match the name the official pattern prints, the page takes the pattern's name and the
// sets filed under the old label join it. A label mapped to null gets no page of its own; its sets stay on the exam page.
const SECTION_ALIAS={
 'SSC CGL':{'General Studies (GS)':'General Awareness'},
 'UGC NET':{'Reasoning':'Paper 1','Teaching and Research Aptitude':'Paper 1'},
 'UPTET':{'General Science':null,'General Studies (GS)':null},
};
// The public sample is the first ten questions of a set, printed on the page before sign-in. It rides the catalog, so the
// page can render it in the served HTML; the full set still needs a sign-in.
export function samplesFromCatalog(catalog){const out={};for(const q of catalog?.quizzes||[]){if(q&&typeof q.id==='string'&&Array.isArray(q.sample)&&q.sample.length)out[q.id]=q.sample}return out}
// Titles written for the questions these pages already rank for but get no clicks on (Search Console, 28 days to
// 28 Dec 2026). The strongest cluster is "how many questions": "ssc chsl total questions", "how many questions are
// there in ssc chsl" and "chsl total questions" all land here with zero clicks, so each title answers the question with
// the number the official pattern prints and then offers the free set. The facts are the same ones exam-patterns.js
// prints on the pattern page, so a title can never claim a number the page does not show.
const QUERY_COPY={
 '/learn/ssc-chsl':{title:'SSC CHSL: 100 Questions in 60 Minutes, Free Mocks | Tutor49',description:'SSC CHSL Tier 1 has 100 questions in 60 minutes for 200 marks, 25 in each of four sections, and 0.50 is cut for a wrong answer. Free timed mocks with answers explained.'},
 '/learn/rrb-ntpc':{title:'RRB NTPC: 100 Questions in 90 Minutes, Free Mocks | Tutor49',description:'RRB NTPC CBT 1 has 100 questions in 90 minutes, 1 mark each, and a third of a mark is cut for a wrong answer. Free timed mocks with answers explained after you submit.'},
 '/learn/ctet':{title:'CTET: 150 Questions in 150 Minutes, Free Mocks | Tutor49',description:'CTET Paper 1 and Paper 2 each have 150 questions in 150 minutes for 150 marks, no negative marking, and 90 marks to qualify. Free timed mocks with answers explained.'},
 '/learn/ssc-chsl/english':{title:'SSC CHSL English: 25 Questions, Free Mock Tests | Tutor49',description:'SSC CHSL Tier 1 English Language is 25 of the paper\u2019s 100 questions, 2 marks each with 0.50 cut for a wrong answer. Free sectional mocks with answers explained.'},
};
export function profileLink(exam,subject){return '/learn?stage=exam&target='+encodeURIComponent(exam)+'&subject='+encodeURIComponent(subject||WHOLE_EXAM)+'&view=quizzes'}
export function buildLearnRoutes(catalog){
 const quizzes=(catalog?.quizzes||[]).filter(q=>q.published!==false&&q.levels?.includes('exam'));
 const notes=(catalog?.notes||[]).filter(n=>n.published!==false&&n.levels?.includes('exam'));
 // Notes are numbered by their author; learners expect Note 1 above Note 2, so order by that number, not by update time.
 const noteNo=x=>{const m=String(x?.title||'').match(/(\d+)\s*$/);return m?+m[1]:Number.MAX_SAFE_INTEGER};
 const byNoteNo=(a,b)=>noteNo(a)-noteNo(b)||String(a?.title||'').localeCompare(String(b?.title||''));
 const routes=[];
 for(const exam of examTargets){
  const qs=quizzes.filter(q=>q.targets?.includes(exam)),ns=notes.filter(n=>n.targets?.includes(exam)).sort(byNoteNo);
  if(!qs.length&&!ns.length)continue;
  const base='/learn/'+slugify(exam);
  const mk=(path,subject,q,n)=>{const c=q.length,label=subject?exam+' '+subject:exam;const lead=c?c+' timed practice '+(c===1?'test':'tests'):n.length+' '+(n.length===1?'note':'notes');
   // Titles lead with what people actually search: the exam, "practice set", "mock test", free. No year claim: the content is not year-specific.
   // People search "mock test" and "practice set" about equally, so the title carries both, strongest phrasing first
   // and the longest that still fits 62 characters wins.
   const titles=[label+' Mock Test with Answers | Tutor49',label+' Mock Test - Free Practice Set | Tutor49',label+' Mock Test | Tutor49',label+' Free Practice Set | Tutor49'];
   // A page with notes and no tests has no mock test to promise; name what is actually there.
   const noteTitles=[label+' Study Notes | Tutor49',label+' Free Study Notes | Tutor49',label+' Notes | Tutor49'];
   const subjectsCovered=subject?'':new Set(q.flatMap(x=>x.subjects||[])).size;
   let description=c?'Free '+label+' practice set: '+c+' timed mock '+(c===1?'test':'tests')+(subjectsCovered>1?' across '+subjectsCovered+' subjects':'')+', with answers explained after you submit. Not an official exam.':lead+' for '+label+' on Tutor49. Not an official exam.';
   // UPTET has two cycles both called UPTET 2026, so the copy names the advertisement and the exam date instead of a bare year.
   if(exam==='UPTET'&&c)description='Free UPTET '+(subject?subject+' practice set':'practice sets')+': '+c+' timed mock '+(c===1?'test':'tests')+(subjectsCovered>1?' across '+subjectsCovered+' subjects':'')+', with answers after you submit. UPESSC Advertisement No. 10/2026, exam 26 and 27 February 2027.';
   // CTET's Child Development and Pedagogy syllabus is identical in both papers; the only difference is the heading.
   // Say so on the subject page, or a Paper II candidate reads "Primary School Child" and thinks the notes are not for them.
   if(exam==='CTET'&&subject==='Child Development and Pedagogy')description+=' The notes here serve both papers: the syllabus is the same in Paper I and Paper II, the only difference being the heading, Primary School Child in Paper I and Elementary School Child in Paper II.';
   const title=!c?(noteTitles.find(t=>t.length<=62)||noteTitles[noteTitles.length-1]):(exam==='UPTET'&&!subject?(['UPTET (UP-TET) Practice Set - Free Mock Test | Tutor49','UPTET (UP-TET) Free Practice Set | Tutor49'].find(t=>t.length<=62)||'UPTET (UP-TET) Practice Set | Tutor49'):(titles.find(t=>t.length<=62)||titles[titles.length-1]));
   const copy=QUERY_COPY[path];
   return {path,exam,subject:subject||'',title:copy?copy.title:title,description:copy?copy.description:description,items:[...q.map(x=>item(x,'quiz')),...n.map(x=>item(x,'note'))],updatedAt:[...q,...n].map(x=>x.updatedAt||'').sort().pop()||''}};
  routes.push(mk(base,'',qs,ns));
  const alias=SECTION_ALIAS[exam]||{};
  const pages=[];
  for(const s of examSubjects){const label=Object.prototype.hasOwnProperty.call(alias,s)?alias[s]:s;if(label===null)continue;const page=pages.find(x=>x.label===label)||(pages.push({label,sources:[]}),pages[pages.length-1]);page.sources.push(s)}
  for(const page of pages){const hit=x=>page.sources.some(s=>x.subjects?.includes(s));const q=qs.filter(hit),n=ns.filter(hit);if(q.length||n.length)routes.push(mk(base+'/'+slugify(page.label),page.label,q,n))}
 }
 return routes;
}
export {kindLabels,difficultyLabels};
