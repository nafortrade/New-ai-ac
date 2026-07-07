import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Clock3,
  Flag,
  Flame,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import { certificates, courses, programModules, studentProgress as s } from '../data/mockData';

export default function Dashboard() {
  const maxMinutes = Math.max(...s.weeklyActivity.map((d) => d.minutes));
  const earned = certificates.filter((c) => c.earned);
  const recommended = courses.filter((c) => [3, 4, 6].includes(c.id));

  return (
    <div className="bg-navy-50/50 pb-20">
      {/* header */}
      <section className="relative overflow-hidden bg-navy-950 py-12 text-white lg:py-16">
        <div className="absolute inset-0 bg-hero-mesh opacity-60" />
        <div className="container-page relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow !text-emerald-300">Student Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back, {s.name} 👋
            </h1>
            <p className="mt-2 text-navy-200">
              You&rsquo;re {s.programProgress}% through your program — keep the momentum going.
            </p>
          </div>
          <div className="glass-panel-dark flex items-center gap-3 px-5 py-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400/20">
              <Flame className="h-5 w-5 text-gold-300" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-bold leading-none">{s.learningStreak} days</p>
              <p className="mt-1 text-xs text-navy-300">learning streak</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page -mt-6 grid gap-6 lg:grid-cols-3 [&>*]:min-w-0">
        {/* enrolled program */}
        <div className="card relative overflow-hidden p-6 lg:col-span-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-50 blur-2xl" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-gold-300">
                <Flag className="h-3.5 w-3.5" aria-hidden="true" /> Enrolled Program
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <Target className="h-3.5 w-3.5" aria-hidden="true" /> Contributing to the One Million goal!
              </span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">{s.enrolledProgram}</h2>
            <div className="mt-4 flex items-center gap-4">
              <ProgressBar value={s.programProgress} className="flex-1" label="Program progress" />
              <span className="font-display text-lg font-bold text-navy-900">{s.programProgress}%</span>
            </div>
            <p className="mt-2 text-sm text-navy-500">
              Modules {s.completedModules.join(' and ')} complete · currently in Module {s.currentModule}
            </p>

            {/* next lesson */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-glow">
                  <PlayCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Up next for you</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-navy-900">
                    {s.nextLesson.title}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-500">
                    {s.nextLesson.course} · <Clock3 className="inline h-3 w-3" aria-hidden="true" />{' '}
                    {s.nextLesson.duration}
                  </p>
                </div>
              </div>
              <Link to={`/learn/${s.nextLesson.courseId}/${s.nextLesson.lessonId}`} className="btn-primary">
                Resume Learning <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* weekly activity */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-navy-900">This Week</h2>
            <span className="text-xs font-medium text-navy-500">
              {s.hoursThisWeek}h / {s.weeklyGoalHours}h goal
            </span>
          </div>
          <ProgressBar value={(s.hoursThisWeek / s.weeklyGoalHours) * 100} className="mt-3" label="Weekly goal progress" />
          <div className="mt-6 flex h-32 items-end justify-between gap-2" aria-hidden="true">
            {s.weeklyActivity.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-md ${
                      d.minutes === maxMinutes
                        ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                        : 'bg-navy-200'
                    }`}
                    style={{ height: `${Math.max(8, (d.minutes / maxMinutes) * 100)}%` }}
                    title={`${d.day}: ${d.minutes} min`}
                  />
                </div>
                <span className="text-[10px] font-medium text-navy-400">{d.day}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-navy-500">
            Best day: Thursday · {maxMinutes} minutes of focused learning
          </p>
        </div>
      </div>

      <div className="container-page mt-6 grid gap-6 lg:grid-cols-3 [&>*]:min-w-0">
        {/* modules checklist */}
        <div className="card p-6 lg:col-span-1">
          <h2 className="font-display text-base font-semibold text-navy-900">Program Modules</h2>
          <ul className="mt-4 space-y-2.5">
            {programModules.map((m) => {
              const done = s.completedModules.includes(m.id);
              const current = m.id === s.currentModule;
              return (
                <li
                  key={m.id}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm ${
                    done
                      ? 'border-emerald-200 bg-emerald-50/60'
                      : current
                        ? 'border-gold-200 bg-gold-50/60'
                        : 'border-navy-100 bg-white'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  ) : current ? (
                    <PlayCircle className="h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-navy-300" aria-hidden="true" />
                  )}
                  <span className={`flex-1 font-medium ${done ? 'text-navy-500' : 'text-navy-800'}`}>
                    {m.id}. {m.title}
                  </span>
                  {current && (
                    <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-bold text-gold-700">
                      In progress
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* certificates */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-navy-900">My Certificates</h2>
            <Link to="/certificates" className="text-xs font-semibold text-emerald-700 hover:underline">
              View all
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {earned.map((c) => (
              <li
                key={c.id}
                className="flex items-center gap-3 rounded-xl border border-gold-200 bg-gradient-to-r from-gold-50 to-white p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500">
                  <Award className="h-5 w-5 text-navy-900" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-900">{c.title}</p>
                  <p className="text-xs text-navy-500">Earned {c.dateEarned}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl border border-dashed border-navy-200 p-4 text-center">
            <p className="text-xs text-navy-500">
              Complete Module 3 to unlock the{' '}
              <span className="font-semibold text-navy-800">AI Productivity &amp; Workflows</span> certificate
            </p>
          </div>
        </div>

        {/* recommended */}
        <div className="card p-6">
          <h2 className="font-display text-base font-semibold text-navy-900">Recommended Next</h2>
          <ul className="mt-4 space-y-3">
            {recommended.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/learn/${c.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-navy-100 p-4 transition-all hover:border-emerald-200 hover:shadow-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-emerald-400">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-900">{c.title}</p>
                    <p className="text-xs text-navy-500">
                      {c.level} · {c.duration}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-navy-300 transition-all group-hover:translate-x-1 group-hover:text-emerald-600"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-navy-950 p-4 text-white">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-navy-200">
              <span className="font-semibold text-white">Tutor tip:</span> learners who finish
              Module 3 within two weeks are 3× more likely to complete the full program.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
