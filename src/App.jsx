import React from 'react';
import { Routes, Route, useLocation, useParams } from 'react-router-dom';
import SiteThemeButton from './components/SiteThemeButton';
import { useSiteTheme } from './site-theme';
import './site-dark.css';
import ScrollToTop from './ScrollToTop';
import { Analytics } from '@vercel/analytics/react'; // <-- 1. Import Analytics

// Analytics opt-out. One flag per device, set by opening ?noanalytics=1 and cleared by ?analytics=1.
// The admin console is dropped for everyone: it is our own use and it skews every number.
function analyticsOptedOut() {
  try { return typeof window !== 'undefined' && window.localStorage.getItem('t49-analytics-optout') === '1'; } catch (e) { return false; }
}

function analyticsBeforeSend(event) {
  try {
    if (typeof window !== 'undefined' && window.localStorage.getItem('t49-analytics-optout') === '1') return null;
    var path = '';
    try { path = new window.URL(event.url, window.location.href).pathname; } catch (e) { path = ''; }
    if (path === '/admin' || path.indexOf('/admin/') === 0) return null;
  } catch (e) {}
  return event;
}

import TutorRegistration from './pages/TutorRegistration';
import LandingPage from './pages/LandingPage';
import ParentPortal from './pages/ParentPortal';
import TutorPortal from './pages/TutorPortal';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import TutorAccount from './pages/TutorAccount';
import TutorAccountBoundary from './pages/TutorAccountBoundary';
import Seo from './Seo';
import LoadingState from './components/LoadingState';
import LearnerPortal from './pages/LearnerPortal';
import LearnSeoPage from './LearnSeoPage.jsx';
import MawaiyyaTuition from './pages/MawaiyyaTuition.jsx';
import UptetExamPattern from './pages/UptetExamPattern.jsx';
import NotePage from './pages/NotePage.jsx';
import { NOTE_PAGES } from './notes-pages.js';
import ExamPatternPage from './pages/ExamPattern.jsx';
import CutoffPage from './pages/CutoffPage.jsx';
import { CUTOFF_PAGES } from './cutoff-pages.js';

import { EXAM_PATTERNS } from './exam-patterns.js';
import LocalityTuition from './pages/LocalityTuition.jsx';
import { LOCALITIES } from './locality-data.js';
import { routeMetadata } from './routeMetadata.js';
const AdminPortal = React.lazy(() => import('./pages/AdminPortal'));
const LearnerDashboardPreview = React.lazy(() => import('./pages/LearnerDashboardPreview'));
import LearnerDashboard from './pages/LearnerDashboard';

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <Seo title="Page not found | Tutor49" noindex />
      <h1 className="text-3xl font-black mb-3">Page not found</h1>
      <p className="text-slate-600 mb-6">We could not find that page.</p>
      <a href="/" className="text-indigo-600 font-semibold underline">Go to the Tutor49 home page</a>
    </div>
  );
}

const page = (path, el) => (
  <>
    <Seo {...routeMetadata[path]} path={path} />
    {el}
  </>
);

function LearnSeoRoute(){const {exam,subject}=useParams();return <LearnSeoPage exam={exam} subject={subject}/>}

function App() {
  const location = useLocation();
  useSiteTheme();
  const siteDarkRoute=['/','/parent','/register','/terms','/privacy','/privacy-policy','/admin'].includes(location.pathname.replace(/\/$/,'')||'/');
  const isAdminRoute = location.pathname.startsWith('/admin');
  // The whole learner area, dashboard included: the fixed chat button sat over the score tiles and the chart heading on a phone.
  const isLearnerRoute=location.pathname==='/learn'||location.pathname.startsWith('/learn/');
  const isOwnerTest=location.pathname==='/tutor-test';
  const isLocalityPage=location.pathname==='/home-tuition-mawaiyya-lucknow';
  const isParentRoute=location.pathname.replace(/\/$/,'')==='/parent';
  const tutorAccounts = import.meta.env.VITE_TUTOR_ACCOUNTS_ENABLED === 'true';
  const isAccountDashboard=tutorAccounts&&location.pathname==='/tutor';
  const [analyticsEnabled, setAnalyticsEnabled] = React.useState(false);
  React.useEffect(() => { setAnalyticsEnabled(!analyticsOptedOut()); }, []);
  return (
    // Your modern premium wrapper
    <div className={"min-h-screen font-sans text-slate-900 bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900"+(siteDarkRoute?" t49-sd":"")}>
        {siteDarkRoute&&!isAdminRoute&&!isParentRoute&&<SiteThemeButton />}
        <ScrollToTop />
        <Routes>
          <Route path="/" element={page('/', <LandingPage />)} />
          <Route path="/parent" element={page('/parent', import.meta.env.VITE_TUTOR_PREVIEW === 'true' ? <div className="mx-auto max-w-xl p-8"><h1 className="text-3xl font-bold mb-4">Parent form is unchanged</h1><p>This test version cannot submit a real parent requirement. Parent submissions on the live site remain Direct and pending admin review.</p></div> : <ParentPortal />)} />
          <Route path="/tutor" element={page('/tutor', tutorAccounts ? <TutorAccountBoundary><TutorAccount /></TutorAccountBoundary> : <TutorPortal />)} />
          <Route path="/tutor-test" element={<><Seo title="Owner test | Tutor49" noindex /><TutorAccount ownerTest /></>} />
          <Route path="/admin" element={<><Seo title="Admin | Tutor49" noindex /><React.Suspense fallback={<LoadingState label="Loading..." />}><AdminPortal /></React.Suspense></>} />
          <Route path="/register" element={page('/register', <TutorRegistration />)} />
          <Route path="/tutor-legacy" element={<><Seo title="Tuition board | Tutor49" noindex /><TutorPortal /></>} />
          <Route path="/learn/dashboard" element={<React.Suspense fallback={<LoadingState label="Loading..." />}><LearnerDashboard /></React.Suspense>} />
          <Route path="/learn/dashboard-preview" element={import.meta.env.VITE_TUTOR_PREVIEW==='true'?<React.Suspense fallback={<LoadingState label="Loading..." />}><LearnerDashboardPreview /></React.Suspense>:<NotFound />} />
          <Route path="/learn" element={page('/learn', <LearnerPortal />)} />
          <Route path="/learn/:exam" element={<LearnSeoRoute />} />
          <Route path="/learn/:exam/:subject" element={<LearnSeoRoute />} />
          <Route path="/home-tuition-mawaiyya-lucknow" element={page('/home-tuition-mawaiyya-lucknow', <MawaiyyaTuition />)} />
          <Route path="/uptet-exam-pattern" element={page('/uptet-exam-pattern', <UptetExamPattern />)} />
          {CUTOFF_PAGES.map((cut) => (
            <Route key={cut.slug} path={'/' + cut.slug} element={page('/' + cut.slug, <CutoffPage slug={cut.slug} />)} />
          ))}
          {EXAM_PATTERNS.map((paper) => (
            <Route key={paper.slug} path={'/' + paper.slug} element={page('/' + paper.slug, <ExamPatternPage slug={paper.slug} />)} />
          ))}
          {NOTE_PAGES.map((note) => (
            <Route key={note.slug} path={'/notes/' + note.slug} element={page('/notes/' + note.slug, <NotePage slug={note.slug} />)} />
          ))}
          {LOCALITIES.map((place) => (
            <Route key={place.slug} path={'/' + place.slug} element={page('/' + place.slug, <LocalityTuition slug={place.slug} />)} />
          ))}
          <Route path="/terms" element={page('/terms', <Terms />)} />
          <Route path="/privacy" element={page('/privacy', <Privacy />)} />
          <Route path="/privacy-policy" element={page('/privacy', <Privacy />)} />
          <Route path="*" element={<NotFound />} />
        </Routes>

      {/* 2. Drop the component here so it tracks every page! */}
      {!isOwnerTest && import.meta.env.VITE_TUTOR_PREVIEW !== 'true' && analyticsEnabled && <Analytics beforeSend={analyticsBeforeSend} />}

    {/* Floating WhatsApp Button (hidden on the admin console and the parent form, where it covers the submit button on mobile) */}
{!isAdminRoute && !isOwnerTest && !isAccountDashboard && !isLearnerRoute && !isParentRoute && import.meta.env.VITE_TUTOR_PREVIEW !== 'true' && (
<a
  href="https://wa.me/919984580939?text=Hi%20Tutor49%2C%20I%20have%20a%20question!"
  target="_blank"
  rel="noopener noreferrer"
  className={(isLocalityPage?"fixed bottom-4 right-3 md:right-auto md:bottom-6 md:left-6 w-12 h-12 md:w-16 md:h-16":"fixed bottom-6 left-6 w-16 h-16")+" z-50 flex items-center justify-center bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-110 hover:shadow-xl transition-all duration-300 group"}
  aria-label="Chat on WhatsApp"
>
  {/* WhatsApp SVG Icon */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 448 512"
    className="w-10 h-10 fill-current"
  >
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157.1zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
  </svg>

  {/* Optional Ping Indicator for extra attention */}
  <span className="absolute top-0 right-0 flex h-3 w-3">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white"></span>
  </span>
</a>
)}
    </div>


  );
}

export default App;