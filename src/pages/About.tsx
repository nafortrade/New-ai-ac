import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe, Mail, ShieldCheck, Sparkles, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const values = [
  {
    icon: Target,
    title: 'National Ambition',
    text: 'One million AI-ready Libyans is not a slogan — it is a measurable national target with public progress reporting.',
  },
  {
    icon: Sparkles,
    title: 'Practical First',
    text: 'Every lesson ends in something a learner can do — a prompt written, a workflow built, a problem solved.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    text: 'Ethics, privacy, and critical thinking are woven through the curriculum, not bolted on at the end.',
  },
  {
    icon: Compass,
    title: 'Libyan Context',
    text: 'Examples, case studies, and sector tracks built for Libya’s institutions, economy, and languages.',
  },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="container-page relative">
          <p className="eyebrow !text-emerald-300">About the Academy</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            The human-capability pillar of Libya&rsquo;s AI strategy.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-navy-200 sm:text-lg">
            Libya AI Academy is the flagship learning platform of the Libya Future Initiative,
            created to deliver the human side of Libya AI Strategy 2026–2030: a population
            equipped to use, build, and govern artificial intelligence.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900">
              Built for a decisive decade.
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-navy-600">
              <p>
                As nations worldwide race to adopt artificial intelligence, Libya faces a
                choice: import capability forever, or build it at home. The academy is the
                answer to that choice — a national institution that turns AI from a distant
                technology into an everyday skill.
              </p>
              <p>
                The platform combines an AI avatar teacher, live AI tutoring, verified
                certificates, and a nationwide trainer corps — so that learning reaches every
                city, in Arabic and English, online and in community classrooms.
              </p>
              <p>
                This MVP is the first public prototype of the platform. It will grow with
                learner accounts, live cohorts, Arabic-first content, and public verification
                registries as the program scales.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="card card-hover p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <v.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Contact"
            title="Reach the initiative"
            description="For media, partnerships, curriculum collaboration, or government coordination."
          />
          <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
            <a href="mailto:info@libyafuture.com" className="card card-hover flex items-center gap-4 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Email</p>
                <p className="mt-0.5 font-display text-base font-semibold text-navy-900">info@libyafuture.com</p>
              </div>
            </a>
            <div className="card flex items-center gap-4 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Website</p>
                <p className="mt-0.5 font-display text-base font-semibold text-navy-900">libyafuture.ly</p>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link to="/programs" className="btn-primary !px-8">
              Explore Our Programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
