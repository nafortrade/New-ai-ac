import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-navy-50/50 py-20">
      <div className="container-page text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-emerald-400">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-6 font-display text-6xl font-bold text-navy-900">404</p>
        <h1 className="mt-2 text-xl font-semibold text-navy-700">This page hasn&rsquo;t been built yet.</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-navy-500">
          The link may be outdated — but the mission continues. Head back to the academy.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
