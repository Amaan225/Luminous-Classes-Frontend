import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Shield, Database, CreditCard, BarChart3, Cookie, UserCheck, Trash2, Mail } from 'lucide-react';

function Privacy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 pt-12 pb-32 sm:pb-16 px-4 sm:px-6 lg:px-8">

      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </button>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 font-medium">
            Last Updated: December 19, 2026
          </p>
        </div>

        {/* Content Container */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="p-8 md:p-12 space-y-12">

            {/* Section 1: What this covers */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <Shield className="w-6 h-6 text-indigo-600" />
                1. What This Policy Covers
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Tutor49 is a home tuition platform in Lucknow. Parents and guardians post a tuition requirement for free, and tutors see requirements that the Tutor49 team has reviewed. This page explains what personal information we collect, why we collect it, where it is kept, and how you can have it removed.
                </p>
                <p>
                  It sits alongside our <Link to="/terms" className="text-indigo-600 font-medium hover:underline">Terms and Conditions</Link>, which cover how the platform is used.
                </p>
              </div>
            </section>

            {/* Section 2: What we collect */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <UserCheck className="w-6 h-6 text-indigo-600" />
                2. Information We Collect
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p className="font-semibold text-slate-800">If you post a requirement (free, for parents and guardians):</p>
                <ul className="space-y-3 list-disc list-outside ml-5 marker:text-slate-400">
                  <li>Your name and your WhatsApp number.</li>
                  <li>Your city, and the area or locality where tuition is needed.</li>
                  <li>The subjects, the class or grade, and your monthly budget.</li>
                  <li>Any specific requirements you choose to write in the optional box.</li>
                  <li>
                    Your number is not shown on the public site. It is shared with a tutor only after that tutor unlocks your lead, and the requirement itself is reviewed by our team before any tutor sees it.
                  </li>
                </ul>

                <p className="font-semibold text-slate-800 pt-2">If you are a tutor:</p>
                <ul className="space-y-3 list-disc list-outside ml-5 marker:text-slate-400">
                  <li>Your name, phone number, email address, city and preferred area.</li>
                  <li>The identity document number you submit for verification. It is used to check who you are and is not published.</li>
                  <li>Your Google account identity when you sign in: the Google account ID, verified email address, name, and profile picture if your account has one. We never receive your Google password and we have no access to your Gmail.</li>
                  <li>Your registration status, purchase records and unlock history, including which lead contacts you have unlocked.</li>
                  <li>If you switch on lead alerts, a browser push subscription for that device so we can send you matched requirements.</li>
                </ul>

                <p className="font-semibold text-slate-800 pt-2">If you use the Learn section:</p>
                <ul className="space-y-3 list-disc list-outside ml-5 marker:text-slate-400">
                  <li>Your Google account identity when you sign in, as above.</li>
                  <li>The study preferences you save, such as your stage, exam and subject.</li>
                  <li>Your practice attempts: the answers you choose, your score, the time you took, and the result shown on your dashboard.</li>
                </ul>
              </div>
            </section>

            {/* Section 3: Why we use it */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                3. Why We Use It
              </h2>
              <ul className="space-y-3 text-slate-600 leading-relaxed list-disc list-outside ml-5 marker:text-slate-400">
                <li><strong>To review and share requirements:</strong> to check a posted requirement, contact the parent about it, and show it to verified tutors.</li>
                <li><strong>To verify tutors:</strong> to confirm identity before a tutor appears on the board.</li>
                <li><strong>To run your account:</strong> to sign you in, keep you signed in, and show your unlocked leads, purchases or practice results.</li>
                <li><strong>To take and record payments:</strong> to record the ₹49 registration and lead unlock payments and to resolve any payment dispute.</li>
                <li><strong>To keep the site working and safe:</strong> to prevent spam, abuse and duplicate postings, and to fix faults.</li>
                <li><strong>To understand usage:</strong> to see which pages are used, so we can improve them.</li>
              </ul>
            </section>

            {/* Section 4: Where it is kept */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <Database className="w-6 h-6 text-indigo-600" />
                4. Where Your Information Is Kept
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Requirements, tutor profiles, learner accounts, practice attempts and uploaded notes are stored in our database, which is hosted on <strong>MongoDB Atlas</strong>, a cloud database service. Uploaded PDF notes are stored in that same database rather than on temporary server storage.
                </p>
                <p>
                  The website is served through <strong>Vercel</strong> and the application programming interface runs on <strong>Render</strong>. Both are hosting providers that process requests on our behalf.
                </p>
                <p>
                  Sign-in sessions are kept on our server so that signing out actually ends the session.
                </p>
              </div>
            </section>

            {/* Section 5: Payments */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-indigo-600" />
                5. Payments
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Payments are processed by <strong>Razorpay</strong>. Your card, UPI or netbanking details are entered in Razorpay's checkout and are handled by Razorpay, not by Tutor49. We do not store your card or UPI details on our servers.
                </p>
                <p>
                  We do store the payment reference, the amount, the status and which lead or registration it belongs to, so that we can confirm what you paid for and resolve any dispute.
                </p>
              </div>
            </section>

            {/* Section 6: Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <Cookie className="w-6 h-6 text-indigo-600" />
                6. Cookies and Browser Storage
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>We use a small amount of browser storage, and nothing more than the site needs to work:</p>
                <ul className="space-y-3 list-disc list-outside ml-5 marker:text-slate-400">
                  <li><strong>Session cookie:</strong> a secure, HTTP-only cookie that keeps a signed-in tutor or learner signed in. Signing out ends the session.</li>
                  <li><strong>Preference storage:</strong> your light or dark theme choice, and your analytics opt-out choice, kept in your own browser.</li>
                  <li><strong>Payment checkout:</strong> Razorpay may set its own cookies while its checkout is open, so it can process the payment safely.</li>
                  <li>We do not use advertising or tracking cookies, and we do not sell data to anyone.</li>
                </ul>
              </div>
            </section>

            {/* Section 7: Analytics */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <BarChart3 className="w-6 h-6 text-indigo-600" />
                7. Analytics
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We use <strong>Google Analytics</strong> (measurement ID G-KGFPBXRHVL) and <strong>Vercel Analytics</strong> to see which pages are visited and how the site performs. These record things like the page you opened, your browser and device type, and an approximate location derived from your connection.
                </p>
                <p>
                  Analytics is not loaded on the admin console. If you would rather not be counted, add <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">?noanalytics=1</code> to any Tutor49 page address once, and this browser will be left out from then on.
                </p>
              </div>
            </section>

            {/* Section 8: What we never do */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                8. What We Do Not Do
              </h2>
              <ul className="space-y-3 text-slate-600 leading-relaxed list-disc list-outside ml-5 marker:text-slate-400">
                <li>We do not sell your name, email address or phone number to anyone.</li>
                <li>We do not share your details with marketing agencies.</li>
                <li>We do not ask for, receive or store your Google password, and we cannot read your Gmail.</li>
                <li>We do not publish a parent's phone number on the site.</li>
              </ul>
            </section>

            {/* Section 9: How long */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                9. How Long We Keep It
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We keep a requirement, a tutor profile or a learner account for as long as it is active, and until you ask us to remove it. Practice attempts stay in your account until you delete them or ask us to.
                </p>
                <p>
                  Payment references are kept after a purchase because they are financial records, even if the lead they relate to is later hidden or removed.
                </p>
              </div>
            </section>

            {/* Section 10: Your choices */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-3">
                <Trash2 className="w-6 h-6 text-indigo-600" />
                10. Your Choices
              </h2>
              <ul className="space-y-3 text-slate-600 leading-relaxed list-disc list-outside ml-5 marker:text-slate-400">
                <li><strong>Ask what we hold:</strong> email us and we will tell you what we have about you.</li>
                <li><strong>Get a copy:</strong> a signed-in learner can export their own data from the learner dashboard.</li>
                <li><strong>Correct it:</strong> tell us what is wrong and we will fix it.</li>
                <li><strong>Delete it:</strong> a signed-in learner can request deletion from their account. Anyone can email us to have a requirement or a tutor profile removed.</li>
                <li><strong>Turn off alerts:</strong> you can disable lead alerts on your device at any time.</li>
                <li><strong>Opt out of analytics:</strong> use the <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">?noanalytics=1</code> link described above.</li>
              </ul>
            </section>

            {/* Section 11: Children */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                11. Children
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Requirements are posted by a parent or guardian, and accounts are for parents and tutors. We do not create accounts for students. If a child's details appear in a requirement, the parent or guardian put them there, and can ask us to remove them at any time.
                </p>
              </div>
            </section>

            {/* Section 12: Changes */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                12. Changes to This Policy
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  If what we collect or how we use it changes, we will update this page and change the date at the top.
                </p>
              </div>
            </section>

          </div>
        </div>

        <div className="text-center mt-12 mb-8">
          <p className="text-slate-500 text-sm flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2">
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Questions, or a request to access or delete your data?</span>
            <a href="mailto:tutor49.official@gmail.com" className="text-indigo-600 font-medium hover:underline break-all">tutor49.official@gmail.com</a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Privacy;
