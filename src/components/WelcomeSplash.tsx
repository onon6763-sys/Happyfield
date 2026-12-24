import {useEffect, useState, useCallback} from 'react';
import {HappyfieldMark} from './Navbar';

interface WelcomeSplashProps {
  onComplete: () => void;
}

export function WelcomeSplash({onComplete}: WelcomeSplashProps) {
  const [exiting, setExiting] = useState(false);

  const dismiss = useCallback(() => {
    setExiting((alreadyExiting) => {
      if (alreadyExiting) return true;
      return true;
    });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdDuration = prefersReduced ? 450 : 1800;

    const timer = window.setTimeout(() => {
      dismiss();
    }, holdDuration);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dismiss]);

  useEffect(() => {
    if (!exiting) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const unmountTimer = window.setTimeout(
      () => {
        onComplete();
      },
      prefersReduced ? 220 : 820
    );
    return () => window.clearTimeout(unmountTimer);
  }, [exiting, onComplete]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Welcome to Happyfield — click to enter"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#171614] text-[#FAF8F3] cursor-pointer select-none overflow-hidden splash-curtain ${
        exiting ? 'is-exiting' : ''
      }`}
    >
      {/* Subtle warm ambient radial glow behind brand mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#F4C430]/10 blur-[90px]"
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="splash-fade-mark">
          <HappyfieldMark className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_6px_24px_rgba(244,196,48,0.28)]" />
        </div>

        <p className="splash-fade-greeting mt-6 text-[0.78rem] font-medium tracking-[0.22em] uppercase text-[#FAF8F3]/65">
          Welcome to
        </p>

        <h2 className="splash-fade-title mt-2 font-display text-[clamp(2.6rem,6vw,4.5rem)] font-semibold tracking-[-0.025em] leading-[1.05] text-[#FAF8F3]">
          Happyfield
        </h2>

        <p className="splash-fade-sub mt-3 text-sm text-[#FAF8F3]/65 tracking-[0.02em]">
          96 Ramsay Street <span aria-hidden="true">·</span> Haberfield, Sydney
        </p>

        {/* Subtle sunshine-yellow loading accent line */}
        <div
          aria-hidden="true"
          className="mt-8 w-44 sm:w-52 h-[1.5px] bg-[#FAF8F3]/15 overflow-hidden rounded-full"
        >
          <div className="h-full w-full bg-[#F4C430] splash-accent-line" />
        </div>
      </div>

      <span className="splash-fade-sub absolute bottom-7 text-[0.75rem] tracking-[0.04em] text-[#FAF8F3]/45">
        Click anywhere to enter
      </span>
    </div>
  );
}
