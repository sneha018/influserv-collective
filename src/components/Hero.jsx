import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const lerp = (a, b, t) => a + (b - a) * t;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Marquee: loops forever, speeds up with scroll, flips with direction */
/* ------------------------------------------------------------------ */
function Marquee({
  words,
  reverse = false,
  baseSpeed = 0.6,
  textClass = "",
  className = "",
}) {
  const trackRef = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let x = 0;
    let dir = reverse ? -1 : 1;
    let lastY = window.scrollY;
    let boost = 0;
    let raf;

    const loop = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (delta !== 0) dir = (delta > 0 ? 1 : -1) * (reverse ? -1 : 1);
      boost += (Math.min(Math.abs(delta), 60) * 0.08 - boost) * 0.1;

      x -= (baseSpeed + boost) * dir;
      const el = trackRef.current;
      if (el) {
        const half = el.scrollWidth / 2;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        el.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [baseSpeed, reverse]);

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((r) => (
          <div key={r} className="flex items-center">
            {words.map((w) => (
              <span key={`${r}-${w}`} className={`whitespace-nowrap ${textClass}`}>
                {w}
                <span className="mx-6 text-[#EC4899] sm:mx-10">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Words that rise out of a mask on page load                          */
/* ------------------------------------------------------------------ */
function RiseLine({ text, baseDelay = 0, className = "" }) {
  return (
    <span className={`block ${className}`}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="mr-[0.22em] inline-block overflow-hidden align-bottom"
        >
          <span
            className="hero-word inline-block"
            style={{ animationDelay: `${baseDelay + i * 90}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ onOpenInquiry, heroCreators }) {
  const heroRef = useRef(null);
  const heroCardRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);

  const showcaseRef = useRef(null);
  const boxRef = useRef(null);
  const orbARef = useRef(null);
  const orbBRef = useRef(null);
  const captionRef = useRef(null);

  /* One scroll loop drives every scroll-linked effect on this page. */
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      /* Hero: video zooms in, text drifts up and fades, card shrinks */
      const hero = heroRef.current;
      if (hero) {
        const h = hero.offsetHeight || vh;
        const p = clamp(window.scrollY / h);
        if (videoRef.current)
          videoRef.current.style.transform = `scale(${1 + p * 0.14})`;
        if (contentRef.current) {
          contentRef.current.style.transform = `translate3d(0,${-p * 70}px,0)`;
          contentRef.current.style.opacity = String(1 - p * 1.1);
        }
        if (heroCardRef.current) {
          heroCardRef.current.style.transform = `scale(${1 - p * 0.05})`;
          heroCardRef.current.style.borderRadius = `${lerp(32, 48, p)}px`;
        }
      }

      /* Showcase: video box tilts up out of perspective into place */
      const section = showcaseRef.current;
      const box = boxRef.current;
      if (section && box) {
        const top = section.getBoundingClientRect().top;
        // 0 when the section top is at the bottom of the screen,
        // 1 once it has travelled about 90% of the way up.
        const t = clamp(1 - top / (vh * 0.9));
        const e = 1 - Math.pow(1 - t, 3);
        box.style.transform = `perspective(1000px) rotateX(${lerp(
          15,
          0,
          e
        )}deg) translateY(${lerp(60, 0, e)}px) scale(${lerp(0.8, 1, e)})`;
        box.style.borderRadius = `${lerp(50, 32, e)}px`;
        box.style.opacity = String(lerp(0.2, 1, clamp(e * 1.4)));

        const off = -top;
        if (orbARef.current)
          orbARef.current.style.transform = `translate3d(0,${off * 0.18}px,0)`;
        if (orbBRef.current)
          orbBRef.current.style.transform = `translate3d(0,${off * -0.1}px,0)`;
        if (captionRef.current)
          captionRef.current.style.transform = `translate3d(0,${off * 0.08}px,0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Main Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="relative flex w-full flex-col justify-between overflow-hidden bg-[#120B1E] sm:min-h-[calc(100svh-5rem)]"
      >
        <style>{`
          .hero-card { animation: card-enter 900ms cubic-bezier(0.2,0.8,0.2,1) both; }
          .hero-word { animation: word-rise 800ms cubic-bezier(0.2,0.8,0.2,1) both; transform: translateY(110%); }
          .hero-fade { animation: fade-up 700ms ease-out both; }
          .hero-pill { animation: pill-in 700ms ease-out 900ms both; }
          .hero-cta { animation: fade-up 700ms ease-out 700ms both; }
          .hero-ticker { animation: fade-up 800ms ease-out 900ms both; }

          @keyframes card-enter {
            from { opacity: 0; transform: translateY(40px) scale(0.96); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes word-rise {
            from { transform: translateY(110%); }
            to   { transform: translateY(0); }
          }
          @keyframes fade-up {
            from { opacity: 0; transform: translateY(24px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes pill-in {
            from { opacity: 0; transform: scale(0.8); }
            to   { opacity: 1; transform: scale(1); }
          }
          @keyframes float-soft {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-8px); }
          }
          .hero-pill-float { animation: float-soft 4s ease-in-out 1.6s infinite; }

          @media (prefers-reduced-motion: reduce) {
            .hero-card, .hero-word, .hero-fade, .hero-pill,
            .hero-cta, .hero-ticker, .hero-pill-float {
              animation: none;
              transform: none;
            }
          }
        `}</style>

        {/* Full Width Video & Content Wrapper */}
        <div className="relative flex w-full flex-1 flex-col justify-center px-3 py-3 sm:px-8 sm:py-4">
          <div
            ref={heroCardRef}
            className="hero-card relative flex min-h-[470px] w-full flex-col justify-between overflow-hidden rounded-[22px] bg-[#21152D] shadow-2xl will-change-transform sm:h-[clamp(30rem,calc(100svh-11rem),52rem)] sm:rounded-[32px]"
          >
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
              src="/creator-reel.mp4"
              poster={heroCreators[0].image}
              autoPlay
              muted
              loop
              playsInline
              aria-label="Influserv creator showreel"
            />

            <div className="absolute inset-0 bg-[#120B1E]/50" />
            <div className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-[#120B1E] via-[#120B1E]/75 to-transparent" />

            <div
              ref={contentRef}
              className="relative flex flex-1 flex-col justify-between gap-10 p-5 will-change-transform sm:p-12 lg:p-16"
            >
              {/* Top Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="hero-fade text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs sm:tracking-[0.2em]">
                  Influserv Collective
                </p>
                <span className="hero-pill">
                  <span className="hero-pill-float inline-block rounded-full border border-white/30 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[10px]">
                    Creator-led stories
                  </span>
                </span>
              </div>

              {/* Bottom Content */}
              <div className="mt-auto">
                <p
                  className="hero-fade mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC4899] sm:mb-3 sm:text-sm sm:tracking-[0.22em]"
                  style={{ animationDelay: "250ms" }}
                >
                  Talent. Culture. Impact.
                </p>

                <h1 className="max-w-6xl text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-7xl sm:leading-[0.88] sm:tracking-[-0.05em] lg:text-[105px]">
                  <RiseLine text="Creators make" baseDelay={350} />
                  <RiseLine
                    text="culture move."
                    baseDelay={600}
                    className="text-[#EC4899]"
                  />
                </h1>

                <div className="mt-4 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <p
                    className="hero-fade max-w-md text-xs leading-5 text-white/75 sm:text-base sm:leading-6"
                    style={{ animationDelay: "600ms" }}
                  >
                    We bring original voices and ambitious brands together to make
                    stories worth watching.
                  </p>

                  <div className="hero-cta flex flex-wrap gap-2.5 sm:gap-3.5">
                    <a
                      href="#roster"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EC4899] px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-pink-500/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#DB2777] sm:gap-2 sm:px-6 sm:py-4 sm:text-xs"
                    >
                      Meet our creators
                      <ArrowUpRight size={15} className="sm:h-[17px] sm:w-[17px]" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenInquiry(null)}
                      className="rounded-xl border border-white/35 bg-[#120B1E]/50 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#EC4899] hover:text-[#EC4899] sm:px-6 sm:py-4 sm:text-xs"
                    >
                      Contact us
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ticker: speeds up and reverses with your scroll */}
        <Marquee
          words={["CREATORS", "CULTURE", "CAMPAIGNS", "COMMUNITY"]}
          textClass="mx-4 text-[11px] font-black tracking-[0.18em] text-white/50 sm:mx-8 sm:text-sm"
          className="hero-ticker border-y border-white/10 bg-[#120B1E] py-3 sm:py-4"
        />
      </section>

    
    </>
  );
}