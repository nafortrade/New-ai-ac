import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, MapPin, Users, UsersRound } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { impact } from '../data/mockData';

export default function Impact() {
  const pct = Math.round((impact.learnersEnrolled / impact.goal) * 100);
  const maxCity = Math.max(...impact.cities.map((c) => c.learners));
  const maxSector = Math.max(...impact.sectors.map((s) => s.learners));

  const headline = [
    { icon: Users, value: impact.learnersEnrolled.toLocaleString() + '+', label: 'Learners enrolled' },
    { icon: Award, value: impact.certificatesIssued.toLocaleString(), label: 'Certificates issued' },
    { icon: UsersRound, value: impact.trainersCertified.toLocaleString(), label: 'Trainers certified' },
    { icon: MapPin, value: String(impact.citiesReached), label: 'Cities reached' },
    { icon: Building2, value: String(impact.publicSectorTeams), label: 'Public-sector teams trained' },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="container-page relative">
          <p className="eyebrow !text-emerald-300">National Impact Dashboard</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Momentum toward one million.
          </h1>
          <p className="mt-5 max-w-2xl text-navy-200 sm:text-lg">
            Live progress of Libya&rsquo;s national AI-readiness mission — learners, trainers,
            cities, and sectors, updated as the movement grows.
          </p>

          {/* goal meter */}
          <div className="glass-panel-dark mt-10 max-w-4xl p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  One Million AI-Ready Libyans
                </p>
                <p className="mt-2 font-display text-4xl font-bold sm:text-5xl">
                  {impact.learnersEnrolled.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-navy-300">of 1,000,000 national goal</p>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-bold text-gold-300">{pct}%</p>
                <p className="text-xs text-navy-300">and accelerating</p>
              </div>
            </div>
            <ProgressBar
              value={Math.max(pct, 5)}
              className="mt-5"
              trackClassName="bg-white/10"
              barClassName="bg-gradient-to-r from-emerald-500 via-emerald-400 to-gold-300"
              label="Progress toward one million learners"
            />
          </div>
        </div>
      </section>

      {/* headline stats */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {headline.map((s) => (
              <div key={s.label} className="card card-hover p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-2xl font-bold text-navy-900">{s.value}</p>
                <p className="mt-1 text-xs font-medium text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>

          {/* participation */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="card p-7">
              <h2 className="font-display text-lg font-semibold text-navy-900">Women in the program</h2>
              <div className="mt-4 flex items-center gap-5">
                <p className="font-display text-5xl font-bold text-emerald-600">{impact.womenParticipation}%</p>
                <p className="text-sm leading-relaxed text-navy-600">
                  of all enrolled learners are women — supported by dedicated community cohorts
                  and NGO partnerships nationwide.
                </p>
              </div>
              <ProgressBar value={impact.womenParticipation} className="mt-5" label="Women participation" />
            </div>
            <div className="card p-7">
              <h2 className="font-display text-lg font-semibold text-navy-900">Youth participation</h2>
              <div className="mt-4 flex items-center gap-5">
                <p className="font-display text-5xl font-bold text-gold-500">{impact.youthParticipation}%</p>
                <p className="text-sm leading-relaxed text-navy-600">
                  of learners are under 30 — Libya&rsquo;s next generation building the skills
                  of the next economy.
                </p>
              </div>
              <ProgressBar
                value={impact.youthParticipation}
                className="mt-5"
                barClassName="bg-gradient-to-r from-gold-400 to-gold-300"
                label="Youth participation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* sectors */}
      <section className="bg-navy-50/60 py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Sector Coverage"
            title="Every sector, building capability"
            description="Learners by national sector track — from ministries to hospitals to the energy fields."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {impact.sectors.map((s) => (
              <div key={s.name} className="card card-hover p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <p className="font-display text-xl font-bold text-navy-900">
                    {s.learners.toLocaleString()}
                  </p>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{s.name}</h3>
                <ProgressBar value={(s.learners / maxSector) * 100} className="mt-3" label={`${s.name} learners`} />
                <p className="mt-2 text-xs text-navy-500">learners enrolled in sector track</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* cities */}
      <section className="py-16 lg:py-20">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">City by City</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              From Tripoli to Sebha, the academy travels.
            </h2>
            <p className="mt-4 leading-relaxed text-navy-600">
              Certified trainers and partner institutions bring cohorts to {impact.citiesReached}{' '}
              cities and counting — with new launches every month through the Train-the-Trainer
              pipeline.
            </p>
            <Link to="/get-involved" className="btn-primary mt-7">
              Bring the Academy to Your City <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="card p-7">
            <h3 className="font-display text-base font-semibold text-navy-900">Top cities by learners</h3>
            <ul className="mt-5 space-y-4">
              {impact.cities.map((c) => (
                <li key={c.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 font-medium text-navy-800">
                      <MapPin className="h-4 w-4 text-emerald-600" aria-hidden="true" /> {c.name}
                    </span>
                    <span className="font-semibold text-navy-900">{c.learners.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={(c.learners / maxCity) * 100} className="mt-1.5" label={`${c.name} learners`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-navy-900 px-8 py-12 text-center text-white shadow-lift">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight">
              Every learner moves the number.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-emerald-50">
              Enroll today and add your name to Libya&rsquo;s one-million mission.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link to="/courses" className="btn bg-white text-navy-900 hover:-translate-y-0.5 hover:bg-navy-50">
                Start Learning Now
              </Link>
              <Link to="/get-involved" className="btn-ghost-light">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
