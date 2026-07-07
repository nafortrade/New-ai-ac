import { Award, BadgeCheck, Download, Share2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CertificateDocument from '../components/CertificateDocument';
import ProgressBar from '../components/ProgressBar';
import { certificates, studentProgress } from '../data/mockData';

const accentStyles = {
  emerald: 'from-emerald-500 to-emerald-700',
  gold: 'from-gold-300 to-gold-500',
  navy: 'from-navy-600 to-navy-900',
} as const;

export default function Certificates() {
  const earned = certificates.filter((c) => c.earned);
  const inProgress = certificates.filter((c) => !c.earned);
  const featured = earned[0];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-hero-mesh opacity-70" />
        <div className="container-page relative">
          <p className="eyebrow !text-emerald-300">Credentials</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Your national AI credentials.
          </h1>
          <p className="mt-5 max-w-2xl text-navy-200 sm:text-lg">
            Every certificate carries a unique verification ID recognised across the Libya
            Future Initiative network.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-navy-50/60 to-white py-16 lg:py-20">
        <div className="container-page">
          {/* featured document */}
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Latest Achievement</p>
              <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-navy-600">
                Earned on {featured.dateEarned} · Verification ID{' '}
                <span className="font-mono text-sm font-semibold text-navy-800">{featured.verificationId}</span>
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="btn-primary">
                  <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
                </button>
                <button type="button" className="btn-secondary">
                  <Share2 className="h-4 w-4" aria-hidden="true" /> Share Certificate
                </button>
              </div>
              <p className="mt-4 text-xs text-navy-400">
                Downloads and sharing are enabled in the full platform release.
              </p>
            </div>
            <CertificateDocument
              title={featured.title}
              recipient={studentProgress.name + ' Al-Mansouri'}
              date={featured.dateEarned ?? ''}
              verificationId={featured.verificationId ?? ''}
            />
          </div>

          {/* earned grid */}
          <div className="mt-20">
            <SectionHeading
              align="left"
              eyebrow="Earned"
              title="Completed certificates"
              description={`${earned.length} credentials earned so far — each one a step toward the full program certificate.`}
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {earned.map((c) => (
                <article key={c.id} className="card card-hover flex items-start gap-5 p-6">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accentStyles[c.accent]} shadow-soft`}
                  >
                    <Award className="h-7 w-7 text-white" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-semibold text-navy-900">{c.title}</h3>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" /> Verified · {c.dateEarned}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-navy-500">{c.verificationId}</p>
                    <div className="mt-4 flex gap-2.5">
                      <button type="button" className="btn-secondary !px-3.5 !py-2 !text-xs">
                        <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
                      </button>
                      <button type="button" className="btn-secondary !px-3.5 !py-2 !text-xs">
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* in progress */}
          <div className="mt-16">
            <SectionHeading
              align="left"
              eyebrow="In Progress"
              title="Certificates underway"
              description="Keep learning — these credentials unlock as you complete their modules."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {inProgress.map((c) => (
                <article key={c.id} className="card p-6">
                  <div className="flex items-start gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-navy-200 bg-navy-50 text-navy-400">
                      <Award className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-semibold text-navy-900">{c.title}</h3>
                      <div className="mt-3 flex items-center gap-3">
                        <ProgressBar value={c.progress} className="flex-1" label={`${c.title} progress`} />
                        <span className="text-sm font-bold text-navy-800">{c.progress}%</span>
                      </div>
                      <p className="mt-2 text-xs text-navy-500">
                        {100 - c.progress}% remaining to unlock this credential
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
