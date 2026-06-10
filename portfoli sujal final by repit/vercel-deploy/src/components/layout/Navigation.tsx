import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#1d1d1d]/90 backdrop-blur-md border-b border-white/5'
            : 'bg-transparent'
        }`}
        style={{ mixBlendMode: isHome && !scrolled ? 'difference' : 'normal' }}
      >
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-tighter text-[#fcfcfc] hover:text-[#ff4b1f] transition-colors"
          >
            SS<span className="text-[#ff4b1f]">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-mono-label text-xs uppercase tracking-widest text-[#fcfcfc]/70 hover:text-[#ff4b1f] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 w-1 h-1 rounded-full bg-[#ff4b1f] opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-1/2" />
              </Link>
            ))}
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-[#fcfcfc] transition-transform duration-300 ${
                mobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#fcfcfc] transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-[#fcfcfc] transition-transform duration-300 ${
                mobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-[#1d1d1d] transition-transform duration-500 md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="font-display text-3xl font-semibold text-[#fcfcfc] hover:text-[#ff4b1f] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
