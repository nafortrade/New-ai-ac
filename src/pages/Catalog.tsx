import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Clock3, PlayCircle } from 'lucide-react';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import { courses, type CourseCategory, type CourseLevel } from '../data/mockData';

const filters: Array<'All' | CourseCategory> = [
  'All',
  'Beginner',
  'Government',
  'Business',
  'Education',
  'Healthcare',
  'Energy',
  'Trainer Track',
];

const levelStyles: Record<CourseLevel, string> = {
  Beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Intermediate: 'bg-gold-50 text-gold-700 ring-gold-200',
  Advanced: 'bg-navy-50 text-navy-700 ring-navy-200',
};

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('filter');
  const active: 'All' | CourseCategory = filters.includes(raw as CourseCategory) ? (raw as CourseCategory) : 'All';
  const visible = active === 'All' ? courses : courses.filter((c) => c.category === active);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh opacity-70" />
        <div className="container-page relative">
          <p className="eyebrow !text-emerald-300">Course Catalog</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Every course, one national curriculum.
          </h1>
          <p className="mt-5 max-w-2xl text-navy-200 sm:text-lg">
            Certified, self-paced courses taught by the academy&rsquo;s AI teacher — filter by
            track to find your starting point.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-navy-50/60 to-white py-12 lg:py-16">
        <div className="container-page">
          {/* filters */}
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Course filters">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active === f}
                onClick={() => setParams(f === 'All' ? {} : { filter: f })}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active === f
                    ? 'bg-navy-900 text-white shadow-soft'
                    : 'border border-navy-200 bg-white text-navy-600 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-navy-500">
            Showing <span className="font-semibold text-navy-800">{visible.length}</span>{' '}
            {visible.length === 1 ? 'course' : 'courses'}
            {active !== 'All' && (
              <>
                {' '}
                in <span className="font-semibold text-navy-800">{active}</span>
              </>
            )}
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((c, i) => (
              <article
                key={c.id}
                className="card card-hover flex flex-col p-6 animate-fade-up"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <div className="flex items-center gap-2">
                    {c.certificate && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-semibold text-gold-700 ring-1 ring-gold-200"
                        title="Certificate on completion"
                      >
                        <Award className="h-3 w-3" aria-hidden="true" /> Certificate
                      </span>
                    )}
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${levelStyles[c.level]}`}>
                      {c.level}
                    </span>
                  </div>
                </div>

                <h2 className="mt-5 font-display text-lg font-semibold text-navy-900">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{c.description}</p>

                <div className="mt-4 flex items-center gap-4 text-xs font-medium text-navy-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4 text-emerald-600" aria-hidden="true" /> {c.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-emerald-600" aria-hidden="true" /> {c.lessons} lessons
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-navy-500">
                      {c.progress === 0 ? 'Not started' : c.progress === 100 ? 'Completed' : 'In progress'}
                    </span>
                    <span className="font-semibold text-navy-800">{c.progress}%</span>
                  </div>
                  <ProgressBar value={c.progress} className="mt-1.5" label={`${c.title} progress`} />
                </div>

                <Link to={`/learn/${c.id}`} className="btn-primary mt-6 w-full">
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  {c.progress === 0 ? 'Start Learning' : c.progress === 100 ? 'Review Course' : 'Continue Learning'}
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Complete all core courses to earn the flagship credential
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-navy-600">
              Courses roll up into the One Million AI-Ready Libyans program — finish the journey
              and join the national registry of AI-ready graduates.
            </p>
            <Link to="/programs/one-million" className="btn-dark mt-6">
              About the Flagship Program <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
