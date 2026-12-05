import {useState, useEffect} from 'react';
import {Menu, X} from 'lucide-react';
import {SalonLogo} from './SalonLogo';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Our Team', href: '#team'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({onBookClick}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#C69F63]/20 bg-[#1A0B15]/95 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#1E0D19]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B780]"
        >
          <SalonLogo variant="light" size="sm" showWordmark />
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#EAE0D2]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E7CFA5] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#D8B780] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#C69F63] px-5 py-2 text-xs font-semibold tracking-wide text-[#160A12] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D8B780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CFA5]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-[#FCF9F4] lg:hidden hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#160A12] px-4 py-5 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F7F1E7] transition-colors hover:bg-white/5 hover:text-[#E7CFA5]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#C69F63] px-5 py-3 text-sm font-semibold text-[#160A12] hover:bg-[#D8B780]"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
