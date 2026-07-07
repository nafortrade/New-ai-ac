import { Link } from 'react-router-dom';
import { Sparkles, Mail, Globe } from 'lucide-react';

const columns = [
  {
    title: 'Academy',
    links: [
      { to: '/programs', label: 'Programs' },
      { to: '/programs/one-million', label: 'One Million AI-Ready Libyans' },
      { to: '/courses', label: 'Course Catalog' },
      { to: '/certificates', label: 'Certificates' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { to: '/dashboard', label: 'Student Dashboard' },
      { to: '/impact', label: 'Impact Dashboard' },
      { to: '/get-involved', label: 'Get Involved' },
      { to: '/about', label: 'About & Contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700">
              <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-white">Libya AI Academy</span>
              <span className="block text-[11px] font-medium text-emerald-300">Libya Future Initiative</span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-200">
            A national learning platform preparing one million Libyans for the age of AI — aligned
            with Libya&rsquo;s AI Strategy 2026–2030 and built for students, professionals, and
            public institutions alike.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <a
              href="mailto:info@libyafuture.com"
              className="inline-flex items-center gap-2 text-navy-200 transition-colors hover:text-emerald-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> info@libyafuture.com
            </a>
            <span className="inline-flex items-center gap-2 text-navy-200">
              <Globe className="h-4 w-4" aria-hidden="true" /> libyafuture.ly
            </span>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={`${col.title} links`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-300">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-sm text-navy-200 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-300 sm:flex-row">
          <p>© 2026 Libya AI Academy · Libya Future Initiative. All rights reserved.</p>
          <p>Aligned with Libya AI Strategy 2026–2030</p>
        </div>
      </div>
    </footer>
  );
}
