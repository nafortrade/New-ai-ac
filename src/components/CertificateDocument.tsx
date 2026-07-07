import { Sparkles, BadgeCheck } from 'lucide-react';

interface CertificateDocumentProps {
  title: string;
  recipient: string;
  date: string;
  verificationId: string;
}

/**
 * A polished certificate rendering — designed to read as an official document:
 * navy frame, gold seal, serif-feel display type, and verification footer.
 */
export default function CertificateDocument({
  title,
  recipient,
  date,
  verificationId,
}: CertificateDocumentProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy-950 p-2 shadow-lift sm:p-3">
      <div className="relative overflow-hidden rounded-xl border-2 border-gold-300/70 bg-gradient-to-br from-white via-navy-50 to-emerald-50 px-6 py-8 sm:px-10 sm:py-12">
        {/* corner flourishes */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-emerald-100/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-gold-100/70 blur-2xl" />
        <div className="pointer-events-none absolute inset-3 rounded-lg border border-navy-200/60" />

        <div className="relative text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700">
              <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <div className="text-left leading-tight">
              <p className="font-display text-sm font-bold text-navy-900">Libya AI Academy</p>
              <p className="text-[10px] font-medium text-emerald-700">Libya Future Initiative</p>
            </div>
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-600">
            Certificate of Completion
          </p>
          <p className="mt-4 text-xs text-navy-500">This certifies that</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">{recipient}</p>
          <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-navy-500">
            has successfully completed all requirements of
          </p>
          <p className="mt-1.5 font-display text-base font-semibold text-emerald-700 sm:text-lg">{title}</p>

          <div className="mx-auto mt-7 flex max-w-md items-end justify-between gap-4 border-t border-navy-200 pt-4 text-left">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-navy-400">Date Earned</p>
              <p className="mt-0.5 text-xs font-semibold text-navy-800">{date}</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-soft ring-2 ring-gold-200">
              <BadgeCheck className="h-7 w-7 text-navy-900" aria-hidden="true" />
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-navy-400">Verification ID</p>
              <p className="mt-0.5 font-mono text-[11px] font-semibold text-navy-800">{verificationId}</p>
            </div>
          </div>

          <p className="mt-4 text-[10px] text-navy-400">
            Verify at libyafuture.ly/verify · One Million AI-Ready Libyans Program
          </p>
        </div>
      </div>
    </div>
  );
}
