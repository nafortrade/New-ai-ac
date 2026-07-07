import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { to: '/programs', label: 'Programs' },
  { to: '/courses', label: 'Course Catalog' },
  { to: '/dashboard', label: 'My Dashboard' },
  { to: '/impact', label: 'Impact' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onDark = location.pathname === '/'; // hero pages handle their own spacing

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-lg transition-colors ${
        onDark ? 'border-white/10 bg-navy-950/85' : 'border-navy-100 bg-white/85'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between lg:h-[72px]">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-soft">
            <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-gold-400 ring-2 ring-white/80" />
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-[15px] font-bold ${
                onDark ? 'text-white' : 'text-navy-900'
              }`}
            >
              Libya AI Academy
            </span>
            <span className={`block text-[11px] font-medium ${onDark ? 'text-emerald-300' : 'text-emerald-600'}`}>
              Libya Future Initiative
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? onDark
                      ? 'bg-white/10 text-emerald-300'
                      : 'bg-emerald-50 text-emerald-700'
                    : onDark
                      ? 'text-navy-100 hover:bg-white/10 hover:text-white'
                      : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/courses" className="btn-primary ml-3 !px-4 !py-2">
            Start Learning
          </Link>
        </nav>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${
            onDark ? 'text-white hover:bg-white/10' : 'text-navy-800 hover:bg-navy-50'
          }`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className={`border-t lg:hidden ${
            onDark ? 'border-white/10 bg-navy-950/95' : 'border-navy-100 bg-white'
          }`}
          aria-label="Mobile navigation"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-medium ${
                    isActive
                      ? onDark
                        ? 'bg-white/10 text-emerald-300'
                        : 'bg-emerald-50 text-emerald-700'
                      : onDark
                        ? 'text-navy-100 hover:bg-white/10'
                        : 'text-navy-700 hover:bg-navy-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/courses" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Start Learning
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
