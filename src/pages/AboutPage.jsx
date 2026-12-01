import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";

// PLACEHOLDER COPY: rewrite the story, values and team in your own words.
const STORY =
  "Influserv Collective brings brands and creators together. We believe the best campaigns come from real voices, so we find talent that fits, help new creators grow, and manage partnerships that feel natural to the audience. Everything we do starts with culture and ends with results you can measure.";

const pillars = [
  {
    title: "Talent Find",
    text: "We help brands discover the right talent for their campaigns, goals, and audience.",
    color: "#FCE7F3", // Soft Pink tint
    dark: true,
  },
  {
    title: "Influencer Academy",
    text: "We help aspiring influencers build their skills, grow their presence, and create better content.",
    color: "#EC4899", // Influserv Signature Pink
    dark: false,
  },
  {
    title: "Creators",
    text: "We connect creators with brands and opportunities that fit their style, audience, and goals.",
    color: "#241038", // Deep Plum / Dark Violet
    dark: false,
  },
];

const values = [
  {
    title: "Culture first",
    text: "We start with what people actually care about, not what a brief says they should.",
  },
  {
    title: "Creators come first",
    text: "Good work needs creators who are respected, informed and paid fairly.",
  },
  {
    title: "Impact you can measure",
    text: "Every campaign has a goal, and we report back on it clearly.",
  },
  {
    title: "Honest partnerships",
    text: "We say what works, what doesn’t, and what we’d do differently.",
  },
];

// PLACEHOLDERS: add real names, roles and photos (image: "/images/team/name.jpg")
const team = [
  { name: "Team member", role: "Role", image: null, color: "#FFD928" },
  { name: "Team member", role: "Role", image: null, color: "#EC4899" },
  { name: "Team member", role: "Role", image: null, color: "#B9E4C9" },
  { name: "Team member", role: "Role", image: null, color: "#C7B5F5" },
];

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

const HERO_LINES = ["Culture-first creators.", "Measurable brand impact."];

export default function AboutPage({ onOpenInquiry }) {
  const pageRef = useRef(null);
  const storyRef = useRef(null);
  const wordRefs = useRef([]);

  const storyWords = STORY.split(" ");

  // Fade-ins, and the story words lighting up as you scroll
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const items = page.querySelectorAll(".ab-reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      wordRefs.current.forEach((el) => el && (el.style.opacity = "1"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));

    let raf = 0;
    const update = () => {
      raf = 0;
      const story = storyRef.current;
      if (!story) return;

      const vh = window.innerHeight;
      const rect = story.getBoundingClientRect();
      // 0 when the paragraph reaches 80% down the screen, 1 when its bottom is at 40%
      const p = clamp((vh * 0.8 - rect.top) / (vh * 0.4 + rect.height));
      const total = storyWords.length;

      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = clamp(p * (total + 6) - i);
        el.style.opacity = String(0.16 + 0.84 * t);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // overflow-x-clip (not overflow-hidden) keeps the sticky story heading working
    <div
      ref={pageRef}
      className="w-full overflow-x-clip bg-[#120B1E] text-white"
    >
      <style>{`
        .ab-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition:
            opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ab-reveal.is-visible {
          opacity: 1;
          transform: none;
        }

        /* Hero headline words rise out of a mask */
        .ab-word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-bottom: 0.1em;
        }
        .ab-word {
          display: inline-block;
          transform: translateY(112%);
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ab-reveal.is-visible .ab-word {
          transform: none;
        }

        .ab-spin {
          animation: ab-spin 16s linear infinite;
        }
        @keyframes ab-spin {
          to { transform: rotate(360deg); }
        }

        .ab-float {
          animation: ab-float 6s ease-in-out infinite;
        }
        @keyframes ab-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        .ab-outline {
          -webkit-text-stroke: 1.5px rgb(255 255 255 / 35%);
          color: transparent;
        }

        /* Pillar cards */
        .ab-pillar {
          transition:
            transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1),
            box-shadow 300ms ease;
        }
        .ab-pillar:hover {
          transform: translateY(-10px) rotate(-1.2deg);
          box-shadow: 0 30px 60px rgb(0 0 0 / 40%);
        }

        /* Values */
        .ab-value-title {
          background: linear-gradient(#ec4899, #ec4899) 0 100% / 0 3px no-repeat;
          transition: background-size 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ab-value:hover .ab-value-title {
          background-size: 100% 3px;
        }
        .ab-value:hover .ab-outline {
          color: #ec4899;
          -webkit-text-stroke-color: #ec4899;
        }
        .ab-outline {
          transition: color 400ms ease, -webkit-text-stroke-color 400ms ease;
        }

        /* Team photo zoom */
        .ab-team-img {
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ab-team:hover .ab-team-img {
          transform: scale(1.07);
        }

        @media (prefers-reduced-motion: reduce) {
          .ab-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .ab-word {
            transform: none;
            transition: none;
          }
          .ab-spin,
          .ab-float {
            animation: none;
          }
          .ab-pillar,
          .ab-team-img,
          .ab-value-title,
          .ab-outline {
            transition: none;
          }
        }
      `}</style>

      {/* Hero */}
     <section className="relative isolate px-5 pb-14 pt-20 sm:px-12 sm:pb-20 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#EC4899]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#FFD928]/10 blur-[110px]"
        />

        <div className="mx-auto max-w-7xl">
          <p className="ab-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
            About Influserv Collective
          </p>

          <h1 className="ab-reveal font-display mt-3 max-w-4xl text-3xl font-black leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {HERO_LINES.map((line, lineIndex) => (
              <span key={line} className="block">
                {line.split(" ").map((word, index) => (
                  <span key={index} className="ab-word-mask">
                    <span
                      className="ab-word"
                      style={{
                        transitionDelay: `${(lineIndex * 3 + index) * 70}ms`,
                      }}
                    >
                      {word}&nbsp;
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="ab-reveal mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-md">
              <p className="text-sm leading-7 text-white/65 sm:text-base">
                We’re the team that connects brands with the creators their
                audience already loves.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenInquiry?.(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EC4899] px-6 py-3 text-xs font-bold text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
                >
                  Partner with us <ArrowUpRight size={16} />
                </button>
                <a
                  href="#roster"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
                >
                  Meet the creators
                </a>
              </div>
            </div>

            {/* Rotating badge */}
            <div className="ab-float hidden shrink-0 sm:block" aria-hidden="true">
              <div className="relative grid h-32 w-32 place-items-center rounded-full bg-[#EC4899]">
                <svg viewBox="0 0 120 120" className="ab-spin absolute inset-0 h-full w-full">
                  <defs>
                    <path
                      id="about-badge-path"
                      d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text fontSize="11" fontWeight="800" fill="#fff">
                    <textPath
                      href="#about-badge-path"
                      textLength="258"
                      lengthAdjust="spacing"
                    >
                      INFLUSERV COLLECTIVE • ABOUT US • EST. WITH CULTURE •
                    </textPath>
                  </text>
                </svg>
                <ArrowDown size={24} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story: heading stays pinned, words light up as you scroll */}
   <section className="px-5 py-14 sm:px-12 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="text-left lg:sticky lg:top-24 lg:self-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
              Our story
            </p>
            <h2 className="font-display mt-3 text-3xl font-black leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              Why we do
              <br />
              this<span className="text-[#FFD928]">.</span>
            </h2>
          </div>

          <p
            ref={storyRef}
            className="font-display text-left text-xl font-bold leading-[1.5] tracking-tight sm:text-2xl sm:leading-[1.45] lg:text-3xl lg:leading-[1.4]"
          >
            {storyWords.map((word, index) => (
              <span
                key={index}
                ref={(el) => (wordRefs.current[index] = el)}
                className="inline-block will-change-[opacity]"
                style={{ opacity: 0.16 }}
              >
                {word}&nbsp;
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* What we do */}
      <section className="px-5 py-16 sm:px-12 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="ab-reveal mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
                What we do
              </p>
              <h2 className="font-display mt-3 text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                Three ways we help<span className="text-[#FFD928]">.</span>
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="ab-reveal ab-pillar flex min-h-[380px] flex-col justify-between rounded-[28px] p-7 sm:p-8"
                style={{
                  backgroundColor: pillar.color,
                  color: pillar.dark ? "#120B1E" : "#fff",
                  transitionDelay: `${index * 120}ms`,
                }}
              >
                <span
                  className="text-7xl font-black leading-none tracking-[-0.06em] sm:text-8xl"
                  style={{
                    WebkitTextStroke: `1.5px ${pillar.dark ? "rgb(18 11 30 / 45%)" : "rgb(255 255 255 / 60%)"}`,
                    color: "transparent",
                  }}
                >
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-3xl font-black tracking-[-0.03em] sm:text-4xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 opacity-80">
                    {pillar.text}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry?.(pillar.title)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition hover:opacity-80"
                    style={{
                      backgroundColor: pillar.dark ? "#120B1E" : "#fff",
                      color: pillar.dark ? "#fff" : "#120B1E",
                    }}
                  >
                    Enquire <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 py-16 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="ab-reveal mb-12 sm:mb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
              How we work
            </p>
            <h2 className="font-display mt-3 text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              What we stand for<span className="text-[#FFD928]">.</span>
            </h2>
          </div>

          <div className="grid gap-x-16 sm:grid-cols-2">
            {values.map((value, index) => (
              <article
                key={value.title}
                className="ab-reveal ab-value flex gap-5 border-t border-white/15 py-8 sm:gap-8 sm:py-10"
                style={{ transitionDelay: `${(index % 2) * 120}ms` }}
              >
                <span className="ab-outline text-5xl font-black leading-none tracking-[-0.06em] sm:text-6xl">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl">
                    <span className="ab-value-title">{value.title}</span>
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
                    {value.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="rounded-t-[32px] bg-white px-5 py-20 text-[#120B1E] sm:rounded-t-[48px] sm:px-12 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="ab-reveal mb-12 sm:mb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
              The team
            </p>
            <h2 className="font-display mt-3 text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              The people behind it<span className="text-[#EC4899]">.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {team.map((member, index) => (
              <article
                key={index}
                className="ab-reveal ab-team"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[22px]"
                  style={{ backgroundColor: member.color }}
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="ab-team-img h-full w-full object-cover"
                    />
                  ) : (
                    <span className="ab-team-img grid h-full w-full place-items-center text-7xl text-[#120B1E]/25">
                      ✦
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-bold tracking-tight">{member.name}</h3>
                <p className="mt-0.5 text-xs text-[#120B1E]/55">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative isolate overflow-hidden bg-[#EC4899] px-5 py-20 text-center sm:px-12 sm:py-32">
        <span
          aria-hidden="true"
          className="ab-spin pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[26rem] leading-none text-white/10"
        >
          ✦
        </span>

        <div className="ab-reveal mx-auto max-w-3xl">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-7xl">
            Let’s build something people can’t scroll past.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/85 sm:text-base">
            Brand, creator or aspiring influencer, tell us what you’re working
            on.
          </p>
          <button
            type="button"
            onClick={() => onOpenInquiry?.(null)}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#120B1E] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
          >
            Partner with us <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}