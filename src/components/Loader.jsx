import { useEffect, useRef, useState } from "react";

const MIN_MS = 1600;

export default function LoaderLogo({ onDone = () => {}, minDuration = MIN_MS }) {
  const [phase, setPhase] = useState("loading"); // loading -> parting -> gone
  const loadedRef = useRef(document.readyState === "complete");

  useEffect(() => {
    if (loadedRef.current) return;
    const onLoad = () => (loadedRef.current = true);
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
        setPhase("parting");
        return;
      }
      raf = requestAnimationFrame(check);
    };

    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, [minDuration]);

  useEffect(() => {
    if (phase !== "parting") return;
    const t = setTimeout(() => {
      setPhase("gone");
      onDone();
    }, 1250);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  if (phase === "gone") return null;

  const parting = phase === "parting";

  // Rich pink fabric folds with soft highlights and deep rose shadows
  const leftPinkDrape =
    "repeating-linear-gradient(92deg, rgba(255,214,235,0.35) 0px, rgba(242,87,154,0.55) 18px, rgba(168,28,92,0.72) 38px, rgba(255,155,202,0.28) 58px, rgba(125,16,68,0.78) 82px)";
  const rightPinkDrape =
    "repeating-linear-gradient(-92deg, rgba(255,214,235,0.35) 0px, rgba(242,87,154,0.55) 18px, rgba(168,28,92,0.72) 38px, rgba(255,155,202,0.28) 58px, rgba(125,16,68,0.78) 82px)";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden select-none"
      style={{ perspective: "1400px" }}
    >
      <style>{`
        @keyframes pink-air-left {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotateY(0deg) skewY(0deg);
          }
          33% {
            transform: translate3d(10px, -2px, 18px) rotateY(-5deg) skewY(-1.2deg);
          }
          66% {
            transform: translate3d(-6px, 2px, -10px) rotateY(3deg) skewY(0.9deg);
          }
        }
        @keyframes pink-air-right {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotateY(0deg) skewY(0deg);
          }
          33% {
            transform: translate3d(-10px, -2px, 18px) rotateY(5deg) skewY(1.2deg);
          }
          66% {
            transform: translate3d(6px, 2px, -10px) rotateY(-3deg) skewY(-0.9deg);
          }
        }
        @keyframes pink-sheen-sweep {
          0% { transform: translateX(-120%) skewX(-18deg); }
          50% { transform: translateX(120%) skewX(-18deg); }
          100% { transform: translateX(120%) skewX(-18deg); }
        }
        @keyframes pink-emblem-pulse {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-6px) scale(1.02); }
        }
        .pk-drape-l {
          transform-origin: top left;
          transform-style: preserve-3d;
          animation: pink-air-left 3.8s ease-in-out infinite;
        }
        .pk-drape-r {
          transform-origin: top right;
          transform-style: preserve-3d;
          animation: pink-air-right 3.8s ease-in-out infinite;
        }
        .pk-sheen {
          animation: pink-sheen-sweep 3.2s ease-in-out infinite;
        }
        .pk-emblem {
          animation: pink-emblem-pulse 2.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pk-drape-l, .pk-drape-r, .pk-sheen, .pk-emblem {
            animation: none !important;
          }
        }
      `}</style>

      {/* LEFT PINK CURTAIN */}
      <div
        className="absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden"
        style={{
          transform: parting
            ? "translate3d(-108%, 0, 0) rotateY(-18deg)"
            : "translate3d(0, 0, 0) rotateY(0deg)",
          transformOrigin: "left center",
          transition: "transform 1.2s cubic-bezier(.22,1,.36,1)",
          willChange: "transform",
        }}
      >
        <div
          className="pk-drape-l relative h-full w-full shadow-[16px_0_50px_rgba(242,87,154,0.28)]"
          style={{
            background:
              "linear-gradient(135deg, #ff8ec2 0%, #F2579A 48%, #9d1757 100%)",
          }}
        >
          {/* Airy fabric folds */}
          <div className="absolute inset-0" style={{ backgroundImage: leftPinkDrape }} />

          {/* Cinematic light sweep across the pink fabric */}
          <div
            className="pk-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Flowing bottom edge wave */}
          <svg
            viewBox="0 0 600 90"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -bottom-1 h-16 w-full fill-[#9d1757]/85"
          >
            <path d="M0,25 C120,75 220,5 360,48 C470,80 540,20 600,40 L600,90 L0,90 Z" />
          </svg>
        </div>
      </div>

      {/* RIGHT PINK CURTAIN */}
      <div
        className="absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden"
        style={{
          transform: parting
            ? "translate3d(108%, 0, 0) rotateY(18deg)"
            : "translate3d(0, 0, 0) rotateY(0deg)",
          transformOrigin: "right center",
          transition: "transform 1.2s cubic-bezier(.22,1,.36,1)",
          willChange: "transform",
        }}
      >
        <div
          className="pk-drape-r relative h-full w-full shadow-[-16px_0_50px_rgba(242,87,154,0.28)]"
          style={{
            background:
              "linear-gradient(225deg, #ff8ec2 0%, #F2579A 48%, #9d1757 100%)",
          }}
        >
          {/* Airy fabric folds */}
          <div className="absolute inset-0" style={{ backgroundImage: rightPinkDrape }} />

          {/* Cinematic light sweep across the pink fabric */}
          <div
            className="pk-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Flowing bottom edge wave */}
          <svg
            viewBox="0 0 600 90"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -bottom-1 h-16 w-full fill-[#9d1757]/85"
          >
            <path d="M0,40 C80,15 190,78 320,38 C440,2 530,68 600,28 L600,90 L0,90 Z" />
          </svg>
        </div>
      </div>

      {/* CENTER BRAND LOGO OVER THE PINK CURTAIN */}
      <div
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white"
        style={{
          opacity: parting ? 0 : 1,
          transform: parting ? "scale(0.92)" : "scale(1)",
          transition: "opacity 0.35s ease, transform 0.55s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <div className="pk-emblem grid h-16 w-16 place-items-center rounded-2xl border border-white/35 bg-[#120B1E]/85 p-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.35)] backdrop-blur-md sm:h-20 sm:w-20">
          <img
            src="/videos/logos/fav-icon.png"
            alt="Influserv Collective"
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mt-5 font-display text-lg font-black tracking-[0.22em] text-white drop-shadow sm:text-xl">
          INFLUSERV
        </p>
        <p className="mt-1 rounded-full bg-[#120B1E]/65 px-3 py-0.5 text-[10px] font-bold tracking-[0.32em] text-pink-100 backdrop-blur-sm sm:text-xs">
          COLLECTIVE
        </p>
      </div>
    </div>
  );
}