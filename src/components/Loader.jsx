import { useEffect, useRef, useState } from "react";

const MIN_MS = 1200;

export default function LoaderLogo({ onDone = () => {}, minDuration = MIN_MS }) {
  const [phase, setPhase] = useState("loading"); // loading -> fading -> gone
  const [logoError, setLogoError] = useState(false);
  const loadedRef = useRef(document.readyState === "complete");

  useEffect(() => {
    if (loadedRef.current) return;
    const onLoad = () => {
      loadedRef.current = true;
    };
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (phase === "gone") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;

    const check = (now) => {
      if (now - start >= (reduce ? 0 : minDuration) && loadedRef.current) {
        setPhase("fading");
        return;
      }
      raf = requestAnimationFrame(check);
    };

    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, [minDuration]);

  useEffect(() => {
    if (phase !== "fading") return;
    const t = setTimeout(() => {
      setPhase("gone");
      onDone();
    }, 550);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  if (phase === "gone") return null;

  const fading = phase === "fading";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Influserv Collective"
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#120B1E] px-4 text-center select-none"
      style={{
        opacity: fading ? 0 : 1,
        transition: "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <style>{`
        @keyframes ic-ring-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes ic-logo-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
        @keyframes ic-bar-slide {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(180%); }
          100% { transform: translateX(180%); }
        }
        .ic-loader-ring {
          animation: ic-ring-spin 2.2s linear infinite;
        }
        .ic-loader-mark {
          animation: ic-logo-pulse 2.2s ease-in-out infinite;
        }
        .ic-loader-bar {
          animation: ic-bar-slide 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ic-loader-ring, .ic-loader-mark, .ic-loader-bar {
            animation: none !important;
          }
        }
      `}</style>

      {/* SOFT AMBIENT GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#EC4899]/20 blur-[110px] sm:h-96 sm:w-96"
      />

      {/* CENTER LOGO & RING */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          transform: fading ? "scale(0.96)" : "scale(1)",
          transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="ic-loader-mark relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <svg
            viewBox="0 0 112 112"
            className="ic-loader-ring absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="56"
              cy="56"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <circle
              cx="56"
              cy="56"
              r="52"
              fill="none"
              stroke="#EC4899"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="85 245"
            />
          </svg>

          <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-[#1B112C] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:h-20 sm:w-20">
            {logoError ? (
              <span className="font-display text-2xl font-black text-white">
                I<span className="text-[#EC4899]">.</span>
              </span>
            ) : (
              <img
                src="/videos/logos/fav-icon.png"
                alt="Influserv Collective"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            )}
          </div>
        </div>

        <p className="mt-5 font-display text-lg font-black uppercase tracking-[0.26em] text-white sm:text-xl">
          Influserv<span className="text-[#EC4899]">.</span>
        </p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.38em] text-[#C7B5F5] sm:text-xs">
          Collective
        </p>

        {/* PROGRESS BAR */}
        <div className="mt-6 h-[2px] w-36 overflow-hidden rounded-full bg-white/10 sm:w-44">
          <div className="ic-loader-bar h-full w-1/2 rounded-full bg-gradient-to-r from-[#EC4899] via-[#C7B5F5] to-[#EC4899]" />
        </div>
      </div>
    </div>
  );
}