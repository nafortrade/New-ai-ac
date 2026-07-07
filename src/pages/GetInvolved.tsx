import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Handshake, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { partnerTracks } from '../data/mockData';

export default function GetInvolved() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="container-page relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
            <Handshake className="h-3.5 w-3.5" aria-hidden="true" /> Partnerships
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            One million learners needs a nation of partners.
          </h1>
          <p className="mt-5 max-w-2xl text-navy-200 sm:text-lg">
            Ministries, universities, companies, NGOs, trainers, and sponsors — every
            institution has a role in Libya&rsquo;s AI-readiness mission. Find yours.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-navy-50/60 to-white py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {partnerTracks.map((t, i) => (
              <article
                key={t.id}
                className="card card-hover flex flex-col p-7 animate-fade-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-navy-900">{t.title}</h2>
                    <p className="text-xs font-medium text-navy-500">{t.audience}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-600">{t.description}</p>
                <ul className="mt-4 space-y-2">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13px] text-navy-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a href="mailto:info@libyafuture.com?subject=Partnership%20Inquiry%20—%20Libya%20AI%20Academy" className="btn-secondary mt-6 w-full">
                  Apply to Partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          {/* contact */}
          <div className="mt-20">
            <SectionHeading
              eyebrow="Contact"
              title="Talk to the academy team"
              description="Partnership inquiries typically receive a response within three working days."
            />
            <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
              <a
                href="mailto:info@libyafuture.com"
                className="card card-hover flex items-center gap-4 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Email</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-navy-900">
                    info@libyafuture.com
                  </p>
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
          </div>

          {/* explore more */}
          <div className="mt-16 rounded-3xl bg-navy-950 px-8 py-12 text-center text-white">
            <h2 className="text-2xl font-bold sm:text-3xl">See what your partnership powers</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-navy-200">
              Explore the flagship program, the live impact dashboard, and the learning
              experience your support brings to every Libyan.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link to="/programs/one-million" className="btn-primary">
                Flagship Program
              </Link>
              <Link to="/impact" className="btn-ghost-light">
                Impact Dashboard
              </Link>
              <Link to="/learn/1" className="btn-ghost-light">
                Preview a Lesson
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
