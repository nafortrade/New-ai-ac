import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BotMessageSquare,
  Building2,
  CheckCircle2,
  Landmark,
  MessageCircle,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { programs, partnerLogos, impact, sampleChat } from '../data/mockData';

const heroStats = [
  { value: '52,340+', label: 'Learners enrolled' },
  { value: '27', label: 'Cities reached' },
  { value: '77', label: 'Learning modules' },
  { value: '18,760', label: 'Certificates issued' },
];

export default function Home() {
  const featured = programs.filter((p) => [1, 3, 4, 9].includes(p.id));

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgba(8,17,40,0.9))]" />
        {/* subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        <div className="container-page relative grid items-center gap-14 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              Flagship Program · One Million AI-Ready Libyans
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Preparing Libya&rsquo;s next generation for the{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-gold-300 bg-clip-text text-transparent">
                age of AI.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 sm:text-lg">
              Libya AI Academy is a national learning platform helping students, professionals,
              entrepreneurs, and public-sector teams build practical AI skills for work,
              innovation, and national transformation.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/programs" className="btn-primary !px-7 !py-3.5 !text-base">
                Explore Programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/learn/1" className="btn-ghost-light !px-7 !py-3.5 !text-base">
                <Play className="h-4 w-4" aria-hidden="true" /> Preview a Lesson
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <dt className="order-2 text-xs font-medium text-navy-300">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* AI Avatar Teacher preview card */}
          <div className="animate-fade-up lg:justify-self-end" style={{ animationDelay: '0.15s' }}>
            <div className="glass-panel-dark relative w-full max-w-md p-6 shadow-lift">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-pulse-ring" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 ring-2 ring-white/20">
                    <BotMessageSquare className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">AI Avatar Teacher</p>
                  <p className="text-xs text-emerald-300">Online · teaches in Arabic & English</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {sampleChat.slice(0, 2).map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                      m.role === 'user'
                        ? 'ml-auto rounded-br-sm bg-emerald-600 text-white'
                        : 'rounded-bl-sm bg-white/10 text-navy-100'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <Link
                to="/learn/1"
                className="mt-5 flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/20"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask the AI Teacher
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-white to-navy-50/60 py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our Mission</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              A national academy for a nation in transformation.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-600 sm:text-lg">
              Under the Libya Future Initiative and aligned with Libya&rsquo;s AI Strategy
              2026–2030, the academy exists to make practical AI capability a universal skill —
              in classrooms, ministries, hospitals, energy fields, and startups across the
              country.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                'Practical AI literacy and prompt engineering for every learner',
                'Sector-specific tracks for government, business, education, healthcare, and energy',
                'A certified national corps of AI trainers reaching every city',
                'Responsible, ethical AI adoption rooted in Libyan values',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-navy-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-sm leading-relaxed sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: 'flag',
                title: 'One Million Goal',
                text: 'A single national target uniting learners, trainers, and institutions.',
              },
              {
                icon: 'landmark',
                title: 'Institution-Grade',
                text: 'Built with ministries, universities, and national partners.',
              },
              {
                icon: 'sparkles',
                title: 'AI-Native Learning',
                text: 'An AI avatar teacher, live chat tutoring, and adaptive lessons.',
              },
              {
                icon: 'users',
                title: 'For Every Libyan',
                text: 'Students, professionals, NGOs, teachers, and public servants.',
              },
            ].map((c, i) => (
              <div
                key={c.title}
                className={`card card-hover p-6 ${i % 2 === 1 ? 'sm:translate-y-6' : ''}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured programs ────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Learning Tracks"
            title="Programs built for national capability"
            description="From universal AI literacy to specialised sector tracks — every program is practical, certified, and designed for Libya's context."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Link
                key={p.id}
                to={p.flagship ? '/programs/one-million' : '/programs'}
                className="card card-hover group flex flex-col p-6"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    p.flagship ? 'bg-navy-900 text-gold-300' : 'bg-emerald-50 text-emerald-600'
                  }`}
                >
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{p.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-transform group-hover:translate-x-1">
                  Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/programs" className="btn-secondary">
              View All 9 Programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Partners ─────────────────────────────────────────────────────── */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow !text-emerald-300">National Ecosystem</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Built together with Libya&rsquo;s institutions.
              </h2>
              <p className="mt-4 leading-relaxed text-navy-200">
                Ministries, universities, national companies, and international development
                partners collaborate on curriculum, certification, and city-by-city rollout of
                the one-million-learner mission.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link to="/get-involved" className="btn-primary">
                  Become a Partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/impact" className="btn-ghost-light">
                  View National Impact
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              {partnerLogos.map((name) => (
                <div
                  key={name}
                  className="glass-panel-dark flex items-center gap-3 px-5 py-4 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    {name.includes('Ministry') || name.includes('Bank') ? (
                      <Landmark className="h-5 w-5 text-gold-300" aria-hidden="true" />
                    ) : name.includes('University') ? (
                      <Icon name="graduation-cap" className="h-5 w-5 text-gold-300" />
                    ) : (
                      <Building2 className="h-5 w-5 text-gold-300" aria-hidden="true" />
                    )}
                  </span>
                  <span className="text-sm font-medium text-navy-100">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-navy-900 px-8 py-14 text-center text-white shadow-lift sm:px-14">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/30 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl" />
            <div className="relative">
              <Sparkles className="mx-auto h-8 w-8 text-gold-300" aria-hidden="true" />
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                Be one of the one million.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-emerald-50">
                Join {impact.learnersEnrolled.toLocaleString()}+ Libyans already building AI
                skills. Free, national, and open to everyone.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/courses" className="btn bg-white text-navy-900 hover:-translate-y-0.5 hover:bg-navy-50 !px-7 !py-3.5">
                  Start Learning Now
                </Link>
                <Link to="/programs/one-million" className="btn-ghost-light !px-7 !py-3.5">
                  About the Flagship Program
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
