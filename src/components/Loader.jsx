import { useEffect, useRef, useState } from "react";

const MIN_MS = 1600;

export default function LoaderLogo({ onDone = () => {}, minDuration = MIN_MS }) {
  const [phase, setPhase] = useState("loading"); // loading -> grow -> lift -> gone
  const loadedRef = useRef(document.readyState === "complete");

  // Real page load
  useEffect(() => {
    if (loadedRef.current) return;
    const onLoad = () => (loadedRef.current = true);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // Lock scroll
  useEffect(() => {
    if (phase === "gone") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  // loading -> grow once min time passed AND page loaded
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    const check = (now) => {
      if (now - start >= (reduce ? 0 : minDuration) && loadedRef.current) {
        setPhase("grow");
        return;
      }
      raf = requestAnimationFrame(check);
    };
    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, [minDuration]);

  // grow -> lift -> gone
  useEffect(() => {
    if (phase === "grow") {
      const t = setTimeout(() => setPhase("lift"), 850);
      return () => clearTimeout(t);
    }
    if (phase === "lift") {
      const t = setTimeout(() => {
        setPhase("gone");
        onDone();
      }, 750);
      return () => clearTimeout(t);
    }
  }, [phase, onDone]);

  if (phase === "gone") return null;

  const growing = phase !== "loading";
  const lifting = phase === "lift";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#120B1E] text-white"
      style={{
        clipPath: lifting ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
        transition: "clip-path .75s cubic-bezier(.77,0,.18,1)",
      }}
    >
      <style>{`
        @keyframes lg-bounce {
          0%, 100% { transform: translateY(0) scale(1.18, 0.82); }
          12% { transform: translateY(0) scale(1.18, 0.82); }
          50% { transform: translateY(-46px) scale(0.94, 1.08); }
          88% { transform: translateY(0) scale(1.18, 0.82); }
        }
        @keyframes lg-shadow {
          0%, 100% { transform: scale(1.1); opacity: .45; }
          50% { transform: scale(.55); opacity: .15; }
        }
        @keyframes lg-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .lg-bounce, .lg-shadow, .lg-fade { animation: none !important; }
        }
      `}</style>

      <div className="relative flex flex-col items-center">
        {/* Logo box: bounces while loading, then grows to fill the screen */}
        <div
          style={{
            transform: growing ? "scale(70)" : "scale(1)",
            transition: "transform .85s cubic-bezier(.77,0,.18,1)",
            willChange: "transform",
          }}
        >
          <div
            className="lg-bounce grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-[#EC4899] p-2 shadow-lg shadow-pink-500/30 sm:h-20 sm:w-20"
            style={{
              animation: growing ? "none" : "lg-bounce 1.1s cubic-bezier(.45,0,.55,1) infinite",
              transformOrigin: "50% 100%",
            }}
          >
            <img
              src="/videos/logos/fav-icon.png"
              alt="Influserv Collective"
              className="h-full w-full object-contain"
              style={{ opacity: growing ? 0 : 1, transition: "opacity .2s ease" }}
            />
          </div>
        </div>

        {/* Ground shadow */}
        <div
          className="lg-shadow mt-3 h-2 w-14 rounded-full bg-black/60 blur-[2px]"
          style={{
            animation: "lg-shadow 1.1s cubic-bezier(.45,0,.55,1) infinite",
            opacity: growing ? 0 : undefined,
            transition: "opacity .3s ease",
          }}
        />

        {/* Name */}
        <div
          className="lg-fade mt-8 text-center"
          style={{
            animation: "lg-fade .8s ease .2s both",
            opacity: growing ? 0 : undefined,
            transition: "opacity .25s ease",
          }}
        >
          <p className="font-display text-lg font-black tracking-[0.2em] sm:text-xl">
            INFLUSERV
          </p>
          <p className="mt-1 text-[10px] font-bold tracking-[0.35em] text-[#EC4899] sm:text-xs">
            COLLECTIVE
          </p>
        </div>
      </div>
    </div>
  );
}