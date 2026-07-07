import { Link } from 'react-router-dom';
import { ArrowRight, Users2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { programs, type ProgramStatus } from '../data/mockData';

const statusStyles: Record<ProgramStatus, string> = {
  'Now Open': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'Coming Soon': 'bg-navy-50 text-navy-600 ring-navy-200',
  Recommended: 'bg-gold-50 text-gold-700 ring-gold-200',
};

export default function Programs() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh opacity-70" />
        <div className="container-page relative">
          <p className="eyebrow !text-emerald-300">Academy Catalog</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            National programs for every sector, every Libyan.
          </h1>
          <p className="mt-5 max-w-2xl text-navy-200 sm:text-lg">
            Nine programs — from universal AI literacy to specialised sector tracks and a
            national trainer pipeline — each aligned with Libya AI Strategy 2026–2030.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-navy-50/60 to-white py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((p, i) => (
              <article
                key={p.id}
                className={`card card-hover flex flex-col p-7 animate-fade-up ${
                  p.flagship ? 'relative overflow-hidden !border-emerald-300 ring-1 ring-emerald-200' : ''
                }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {p.flagship && (
                  <span className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Flagship
                  </span>
                )}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      p.flagship ? 'bg-navy-900 text-gold-300' : 'bg-emerald-50 text-emerald-600'
                    }`}
                  >
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ${statusStyles[p.status]} ${
                      p.flagship ? 'mr-16' : ''
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold text-navy-900">{p.title}</h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">{p.description}</p>
                <p className="mt-4 flex items-start gap-2 text-xs font-medium text-navy-500">
                  <Users2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {p.audience}
                </p>
                <Link
                  to={
                    p.flagship
                      ? '/programs/one-million'
                      : p.catalogFilter
                        ? `/courses?filter=${encodeURIComponent(p.catalogFilter)}`
                        : '/courses'
                  }
                  className={`mt-6 ${p.flagship ? 'btn-primary' : 'btn-secondary'} w-full`}
                >
                  Explore Program <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Not sure where to begin?"
              title="Start with the flagship journey"
              description="One Million AI-Ready Libyans includes every module — foundations, prompt engineering, productivity, sector applications, ethics, and the trainer pathway."
            />
            <div className="mt-8 text-center">
              <Link to="/programs/one-million" className="btn-primary !px-8 !py-3.5">
                Discover the Flagship Program <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
