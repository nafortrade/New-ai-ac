import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  GraduationCap,
  Lightbulb,
  Rocket,
  UserCheck,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CertificateDocument from '../components/CertificateDocument';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { programModules, impact } from '../data/mockData';

const audiences = [
  { icon: 'graduation-cap', title: 'Students', text: 'University and secondary students preparing for AI-era careers.' },
  { icon: 'briefcase', title: 'Professionals', text: 'Employees modernising their skills across every industry.' },
  { icon: 'trending-up', title: 'Entrepreneurs', text: 'Founders building AI-powered products and services.' },
  { icon: 'hand-heart', title: 'NGOs & Civil Society', text: 'Community organisations extending AI literacy locally.' },
  { icon: 'sparkles', title: 'Educators', text: 'Teachers and professors bringing AI into the classroom.' },
  { icon: 'landmark', title: 'Public Sector', text: 'Government teams transforming citizen services.' },
];

const outcomes = [
  'Use modern AI tools confidently for study, work, and research',
  'Write structured, effective prompts in Arabic and English',
  'Build AI-assisted workflows that multiply productivity',
  'Apply AI to real problems in their own sector',
  'Evaluate AI output critically and use it responsibly',
  'Teach and mentor others on the path to one million learners',
];

const steps = [
  {
    icon: UserCheck,
    title: 'Enroll free',
    text: 'Create your learner profile and join the national program — open to every Libyan.',
  },
  {
    icon: BookOpenCheck,
    title: 'Learn with the AI teacher',
    text: 'Short video lessons, live AI tutoring, transcripts, and hands-on practice.',
  },
  {
    icon: ClipboardCheck,
    title: 'Complete six modules',
    text: 'Progress from foundations to sector applications at your own pace.',
  },
  {
    icon: Award,
    title: 'Earn national certificates',
    text: 'Verified certificates for each module and the full program credential.',
  },
  {
    icon: Rocket,
    title: 'Join the movement',
    text: 'Apply your skills, mentor others, or continue into the trainer pathway.',
  },
];

export default function OneMillion() {
  const pct = Math.round((impact.learnersEnrolled / impact.goal) * 100);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="container-page relative">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-gold-300/10 px-4 py-1.5 text-xs font-semibold text-gold-300">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" /> National Flagship Program
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              One Million <span className="text-emerald-400">AI-Ready</span> Libyans.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
              One nation, one goal: a generation equipped with practical AI capability. Six
              modules take every learner from first principles to sector-ready practice — free,
              certified, and open to all.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/courses" className="btn-primary !px-8 !py-3.5 !text-base">
                Start Learning Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/impact" className="btn-ghost-light !px-8 !py-3.5 !text-base">
                National Impact
              </Link>
            </div>
          </div>

          {/* progress toward goal */}
          <div className="glass-panel-dark mt-14 max-w-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Progress toward the national goal
                </p>
                <p className="mt-1.5 font-display text-3xl font-bold">
                  {impact.learnersEnrolled.toLocaleString()}
                  <span className="text-base font-medium text-navy-300"> / 1,000,000 learners</span>
                </p>
              </div>
              <p className="font-display text-2xl font-bold text-gold-300">{pct}%</p>
            </div>
            <ProgressBar
              value={pct < 4 ? 5 : pct}
              className="mt-4"
              trackClassName="bg-white/10"
              label="Progress toward one million learners"
            />
            <div className="mt-5 grid grid-cols-3 gap-4 text-center sm:text-left">
              {[
                { v: impact.certificatesIssued.toLocaleString(), l: 'Certificates issued' },
                { v: String(impact.citiesReached), l: 'Cities reached' },
                { v: '6', l: 'Sectors covered' },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-xl font-bold text-white">{s.v}</p>
                  <p className="text-xs text-navy-300">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-20 lg:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Why this program</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              AI capability is national capability.
            </h2>
            <p className="mt-5 leading-relaxed text-navy-600">
              Libya&rsquo;s reconstruction and diversification depend on people who can put
              modern tools to work. This program treats AI literacy the way earlier generations
              treated reading and computing: a universal skill, delivered at national scale, in
              a national platform.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600">
              Graduates leave with certificates, portfolios of practical work, and a direct path
              into sector tracks or the trainer corps — multiplying capability city by city.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-5">
              <Lightbulb className="h-6 w-6 shrink-0 text-gold-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-navy-700">
                <span className="font-semibold">Part of Libya AI Strategy 2026–2030</span> — the
                academy is the human-capability pillar of the national strategy.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-navy-900">What graduates can do</h3>
            <ul className="mt-5 space-y-3.5">
              {outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-4 shadow-soft">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-navy-700">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="bg-navy-50/60 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Who it's for"
            title="Six audiences, one national journey"
            description="Dedicated onboarding and examples for every kind of learner — the same core curriculum, tailored to your world."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <div key={a.title} className="card card-hover p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Icon name={a.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Curriculum"
            title="Six modules from literacy to leadership"
            description="A structured 22-week journey — most learners complete it in five to six months alongside work or study."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programModules.map((m) => (
              <div key={m.id} className="card card-hover relative overflow-hidden p-6">
                <span className="absolute -right-3 -top-5 font-display text-[88px] font-bold leading-none text-navy-50">
                  {m.id}
                </span>
                <div className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                    <Icon name={m.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                    Module {m.id}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-navy-900">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{m.description}</p>
                  <p className="mt-4 text-xs font-medium text-navy-500">
                    {m.lessons} lessons · {m.weeks} weeks
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="container-page">
          <SectionHeading
            dark
            eyebrow="How it works"
            title="Five steps to AI-ready"
            description="A clear national pathway — from enrollment to certification and beyond."
          />
          <ol className="relative mx-auto mt-14 max-w-3xl space-y-10 border-l border-white/15 pl-8 sm:pl-10">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[49px] flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 font-display text-sm font-bold ring-4 ring-navy-950 sm:-left-[57px]">
                  {i + 1}
                </span>
                <div className="glass-panel-dark flex items-start gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold-300">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-200">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Certificate preview */}
      <section className="py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">National Credential</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              A certificate worth carrying.
            </h2>
            <p className="mt-5 leading-relaxed text-navy-600">
              Every module ends with a verified certificate bearing a unique national ID.
              Employers, universities, and ministries can confirm any credential through the
              public verification registry.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy-700">
              {['Unique verification ID for every certificate', 'Recognised across the Libya Future Initiative network', 'Shareable on LinkedIn and CVs'].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-emerald-600" aria-hidden="true" /> {t}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8">
              <Link to="/certificates" className="btn-secondary">
                View Certificate Gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <CertificateDocument
            title="One Million AI-Ready Libyans — Program Certificate"
            recipient="Your Name Here"
            date="2026"
            verificationId="LAA-2026-OM-000001"
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-20 lg:pb-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-950 to-emerald-900 px-8 py-14 text-center text-white shadow-lift">
            <div className="absolute inset-0 bg-hero-mesh opacity-60" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                Your seat among the million is waiting.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-navy-200">
                Begin with Module 1 today — your first lesson with the AI teacher takes twelve
                minutes.
              </p>
              <div className="mt-8">
                <Link to="/learn/1" className="btn-primary !px-9 !py-4 !text-base">
                  Start Learning Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
