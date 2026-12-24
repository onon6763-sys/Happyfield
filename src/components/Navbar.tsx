import {useEffect, useState} from 'react';
import {Menu, X, Phone, MapPin, Instagram, Volume2, VolumeX} from 'lucide-react';
import {BUSINESS_INFO} from '../data/happyfieldData';

interface NavbarProps {
  onOpenBooking: (tab: 'booking' | 'contact') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  {label: 'Menu', href: '#menu'},
  {label: 'Story', href: '#story'},
  {label: 'Happy Shop', href: '#happy-shop'},
  {label: 'Visit', href: '#visit'},
];

export function HappyfieldMark({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="14" cy="14" r="12" fill="#F4C430" />
      <path
        d="M8.5 16.5C9.8 19.2 11.7 20.5 14 20.5C16.3 20.5 18.2 19.2 19.5 16.5"
        stroke="#171614"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="12" r="1.4" fill="#171614" />
      <circle cx="17.5" cy="12" r="1.4" fill="#171614" />
    </svg>
  );
}

export function Navbar({onOpenBooking, soundEnabled, onToggleSound}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'bg-[#FAF8F3]/88 backdrop-blur-md border-b border-[#E2DACB]/90 py-2.5 shadow-[0_6px_24px_-16px_rgba(23,22,20,0.18)]'
            : 'bg-[#FAF8F3]/75 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171614] rounded-sm"
          >
            <HappyfieldMark className="w-6 h-6 shrink-0" />
            <span className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] leading-none">
              Happyfield
            </span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[0.9rem] font-medium text-[#5D574F]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171614] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Sound toggle + 1 primary action + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-sound-toggle="true"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute interface sounds' : 'Unmute interface sounds'}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Sound on' : 'Sound off'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2DACB] text-[#5D574F] hover:text-[#171614] hover:border-[#171614]/35 hover:bg-[#F2EDE2]/80 transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614]"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" strokeWidth={1.8} />
              ) : (
                <VolumeX className="w-4 h-4" strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking('booking')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[0.85rem] font-semibold bg-[#F4C430] text-[#171614] rounded-full hover:bg-[#DFA914] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_2px_10px_rgba(244,196,48,0.28)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614]"
            >
              Book Happy Room
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#171614] hover:bg-[#F2EDE2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#171614]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#171614]/40 backdrop-blur-[4px]"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 bottom-0 w-[82%] max-w-sm bg-[#FAF8F3] shadow-2xl flex flex-col justify-between p-6 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#E2DACB]">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2.5 text-[#171614]"
              >
                <HappyfieldMark className="w-6 h-6" />
                <span className="font-display text-xl font-semibold tracking-tight">
                  Happyfield
                </span>
              </a>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#F2EDE2] text-[#171614] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 border-b border-[#E2DACB]/70 font-display text-2xl font-medium text-[#171614] hover:text-[#DFA914] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('booking');
              }}
              className="mt-8 w-full py-3.5 px-5 rounded-full bg-[#F4C430] text-[#171614] text-sm font-semibold hover:bg-[#DFA914] transition-colors cursor-pointer"
            >
              Book Happy Room
            </button>
          </div>

          <div className="pt-6 border-t border-[#E2DACB] space-y-2.5 text-sm text-[#5D574F]">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#171614]" />
              <span>{BUSINESS_INFO.dinerAddress}</span>
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-2.5 hover:text-[#171614] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#171614]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 hover:text-[#171614] transition-colors"
            >
              <Instagram className="w-4 h-4 shrink-0 text-[#171614]" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
