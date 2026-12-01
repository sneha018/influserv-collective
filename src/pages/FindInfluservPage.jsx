import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content taken from influservcollective.com/find-influencers          */
/* ------------------------------------------------------------------ */

const HERO_TITLE = ["THE NEXT", "SENSATION"];

const HERO_COPY = [
  "Embracing the hunger for the endless exploration beyond boundaries and the search for the creative minds in crafting a new and impactful influence, creators are an embodiment of authenticity and reliability.",
  "Every vibrant influencer is a part of the campaign spanning diverse niches — from comedy and music to tech and travel — reigning the market with their own expertise.",
  "Step into the pulse-pounding universe of Influserv where brands meet their perfect ambassadors! We are a springboard for your desired impact powered by the ideal creators.",
];

const MARQUEE = ["INFLUSERV", "CREATOR HUB", "BRAND COLLABS", "TALENT NETWORK"];

const whyFeatures = [
  "Data-driven matchmaking for creators",
  "Verified micro & macro influencers",
  "Industry segmentation: fashion, tech, beauty, etc.",
  "Real-time campaign tracking & insights",
  "AI-powered influencer discovery tools",
];

const marketplaceTiles = [
  { title: "Niche relevance", color: "#FFD928", dark: true },
  { title: "Authentic engagement", color: "#EC4899", dark: false },
  { title: "Storytelling that drives action", color: "#B9E4C9", dark: true },
  { title: "Content that matches your aesthetic", color: "#C7B5F5", dark: true },
];

const influencerTypes = [
  {
    title: "Micro Influencers",
    range: "1k – 50k",
    text: "High-engagement, niche marketing. Best for authentic and targeted campaigns.",
    tier: 1,
  },
  {
    title: "Macro Influencers",
    range: "50k – 500k",
    text: "Balance reach and relatability — ideal for growing visibility at scale.",
    tier: 2,
  },
  {
    title: "Celebrity Influencers",
    range: "500k+",
    text: "Star-powered campaigns perfect for big brand launches and events.",
    tier: 3,
  },
];

const communityTypes = [
  {
    title: "Campus Creators & Students",
    text: "Creative youth voices from campuses across India. Fresh, relevant, and viral-ready.",
  },
  {
    title: "Regional Influencers",
    text: "Local storytellers who connect deeply with culturally specific audiences.",
  },
];

const steps = [
  "Create your brand profile",
  "Define your campaign goals",
  "Use smart filters to find influencers",
  "Shortlist, chat, and negotiate",
  "Launch your campaign – with or without our help",
];

const IMG = "https://influservcollective.com/assets/img/influencer";

// Names, categories and photos are from the current site.
// Bios for Ridha, Pallavi and Matin were written for other names on the
// old page (Jordan Smith, Sophia Lee, Daniel Roa), so they now use the
// name shown in the heading.
const topInfluencers = [
  {
    name: "Alex Carter",
    category: "Fashion Icon",
    bio: "Alex Carter is a renowned fashion influencer known for setting global trends.",
    image: `${IMG}/makeup.jpg`,
    color: "#EC4899",
  },
  {
    name: "Ridha",
    category: "Tech Reviewer",
    bio: "Ridha shares in-depth reviews on the latest gadgets and technology trends.",
    image: `${IMG}/Snapinst.app_483450160_18056325989023767_8734582182440900310_n_1080.jpg`,
    color: "#FFD928",
  },
  {
    name: "Pallavi",
    category: "Food Blogger",
    bio: "Pallavi explores the world's best cuisines and shares delicious recipes.",
    image: `${IMG}/pallavi.jpg`,
    color: "#B9E4C9",
  },
  {
    name: "Matin",
    category: "Fitness Guru",
    bio: "Matin motivates people with fitness routines and health tips.",
    image: `${IMG}/matin.jpg`,
    color: "#C7B5F5",
  },
  {
    name: "Ava Thompson",
    category: "Travel Blogger",
    bio: "Ava Thompson explores breathtaking destinations and shares unique travel experiences.",
    image: `${IMG}/travel.jpg`,
    color: "#FFD928",
  },
  {
    name: "Noah James",
    category: "Lifestyle Creator",
    bio: "Noah James shares insights on fashion, home decor, and wellness trends.",
    image: `${IMG}/lifestyle.jpg`,
    color: "#EC4899",
  },
  {
    name: "Liam Carter",
    category: "Music Enthusiast",
    bio: "Liam Carter introduces emerging artists and reviews the latest music releases.",
    image: `${IMG}/music.jpg`,
    color: "#C7B5F5",
  },
  {
    name: "Emma Reynolds",
    category: "Entrepreneur",
    bio: "Emma Reynolds empowers aspiring entrepreneurs with business insights and startup strategies.",
    image: `${IMG}/business.jpg`,
    color: "#B9E4C9",
  },
];

const WHATSAPP = "https://wa.me/917025083904";
const PHONE = "+91 70250 83904";
const EMAIL = "influserv@gmail.com";

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

function CountUp({ value }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / 1200);
      setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{shown}</>;
}

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form ("Get Started" etc.)
 * - viewMoreHref: where "View more creators" goes (default "/creators")
 */
export default function FindInfluencersPage({
  onOpenInquiry,
  viewMoreHref = "/creators",
}) {
  const pageRef = useRef(null);
  const heroCardRefs = useRef([]);
  const stepsRef = useRef(null);
  const lineRef = useRef(null);
  const stepRefs = useRef([]);
  const [trustVisible, setTrustVisible] = useState(false);
  const trustRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const items = page.querySelectorAll(".fi-reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      stepRefs.current.forEach((el) => el && el.setAttribute("data-active", "true"));
      if (lineRef.current) lineRef.current.style.transform = "scaleY(1)";
      setTrustVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          if (entry.target === trustRef.current) setTrustVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
    if (trustRef.current) observer.observe(trustRef.current);

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      // Timeline line fills as you scroll through the steps
      const list = stepsRef.current;
      if (list) {
        const rect = list.getBoundingClientRect();
        const p = clamp((vh * 0.65 - rect.top) / rect.height);
        if (lineRef.current) lineRef.current.style.transform = `scaleY(${p})`;
        stepRefs.current.forEach((el, i) => {
          if (!el) return;
          const threshold = i / (steps.length - 1) - 0.02;
          el.setAttribute("data-active", p >= threshold ? "true" : "false");
        });
      }

      // Hero photos drift at different speeds
      const y = window.scrollY;
      heroCardRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.transform = `translate3d(0,${-y * (0.04 + i * 0.035)}px,0)`;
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
  }, []);

  // Influencer cards lean toward the cursor
  const handleTilt = (event) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 11).toFixed(2)}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  const heroPhotos = [topInfluencers[0], topInfluencers[2], topInfluencers[3]];

  return (
    // overflow-x-clip (not overflow-hidden) keeps the pinned headings working
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#120B1E] text-white"
    >
      <style>{`
        .fi-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition:
            opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fi-reveal.is-visible {
          opacity: 1;
          transform: none;
        }

        .fi-word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-bottom: 0.08em;
        }
        .fi-word {
          display: inline-block;
          transform: translateY(112%);
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fi-reveal.is-visible .fi-word {
          transform: none;
        }

        .fi-outline {
          -webkit-text-stroke: 1.5px rgb(255 255 255 / 32%);
          color: transparent;
          transition: color 400ms ease, -webkit-text-stroke-color 400ms ease;
        }

        .fi-float {
          animation: fi-float 7s ease-in-out infinite;
        }
        @keyframes fi-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -14px; }
        }

        /* Marquee */
        .fi-marquee-track {
          display: flex;
          width: max-content;
          animation: fi-marquee 38s linear infinite;
        }
        .fi-marquee-track.reverse {
          animation-direction: reverse;
          animation-duration: 46s;
        }
        @keyframes fi-marquee {
          to { transform: translateX(-50%); }
        }

        /* Why list */
        .fi-feature {
          transition: padding 400ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease;
        }
        .fi-feature:hover {
          padding-left: 18px;
          background-color: rgb(255 255 255 / 4%);
        }
        .fi-feature:hover .fi-outline {
          color: #ec4899;
          -webkit-text-stroke-color: #ec4899;
        }

        /* Marketplace tiles */
        .fi-tile {
          transition:
            transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1),
            box-shadow 300ms ease;
        }
        .fi-tile:hover {
          transform: translateY(-8px) rotate(-1deg);
          box-shadow: 0 28px 50px rgb(0 0 0 / 40%);
        }

        /* Reach staircase */
        .fi-step-card {
          transition:
            transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1),
            box-shadow 300ms ease;
        }
        .fi-step-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgb(0 0 0 / 40%);
        }

        /* Timeline */
        .fi-dot {
          transition:
            background-color 400ms ease,
            color 400ms ease,
            border-color 400ms ease,
            transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        [data-active="true"] .fi-dot {
          background-color: #ec4899;
          border-color: #ec4899;
          color: #fff;
          transform: scale(1.12);
        }
        .fi-step-text {
          opacity: 0.35;
          transform: translateX(-8px);
          transition: opacity 500ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-active="true"] .fi-step-text {
          opacity: 1;
          transform: none;
        }

        /* Influencer cards */
        .fi-tilt {
          transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 250ms cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .fi-card-img {
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fi-card:hover .fi-card-img {
          transform: scale(1.08);
        }
        .fi-card-bio {
          transform: translateY(100%);
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fi-card:hover .fi-card-bio,
        .fi-card:focus-within .fi-card-bio {
          transform: none;
        }
        @media (hover: none) {
          .fi-card-bio {
            transform: none;
          }
        }

        .fi-spin {
          animation: fi-spin 24s linear infinite;
        }
        @keyframes fi-spin {
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .fi-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .fi-word {
            transform: none;
            transition: none;
          }
          .fi-float,
          .fi-marquee-track,
          .fi-spin {
            animation: none;
          }
          .fi-feature,
          .fi-tile,
          .fi-step-card,
          .fi-dot,
          .fi-step-text,
          .fi-tilt,
          .fi-card-img,
          .fi-card-bio {
            transition: none;
          }
          .fi-card-bio {
            transform: none;
          }
          .fi-step-text {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#EC4899]/20 blur-[130px]"
      />

    {/* ---------------------------------------------------------- Hero */}
<section className="overflow-x-clip px-4 pb-14 pt-24 sm:px-12 sm:pb-24 sm:pt-36">
  <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
    <div className="min-w-0">
      <p className="fi-reveal text-[11px] font-bold uppercase tracking-[0.22em] text-[#EC4899] sm:text-xs sm:tracking-[0.25em]">
        Find influencers
      </p>

      <h1 className="fi-reveal font-display mt-3 break-words text-4xl font-black leading-[0.96] tracking-[-0.03em] sm:text-6xl md:text-7xl lg:text-8xl lg:leading-[0.94] lg:tracking-[-0.04em]">
        {HERO_TITLE.map((line, lineIndex) => (
          <span key={line} className="block">
            {line.split(" ").map((word, index) => (
              <span key={index} className="fi-word-mask">
                <span
                  className="fi-word"
                  style={{ transitionDelay: `${(lineIndex * 2 + index) * 100}ms` }}
                >
                  {word}&nbsp;
                </span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="fi-reveal mt-5 max-w-xl space-y-3 text-sm leading-6 text-white/65 sm:mt-6 sm:text-base sm:leading-7">
        {HERO_COPY.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="fi-reveal mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={() => onOpenInquiry?.("Talent Find")}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:w-auto sm:justify-start sm:text-sm"
        >
          Get started <ArrowUpRight size={15} />
        </button>
        <a
          href="#fi-top"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white hover:text-[#120B1E] sm:w-auto sm:justify-start sm:text-sm"
        >
          See top influencers
        </a>
      </div>
    </div>

    {/* Floating photos: grid on mobile/tablet, layered floating stage on desktop */}
    <div
      className="relative mx-auto w-full max-w-md lg:h-[460px]"
      aria-hidden="true"
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:block">
        {heroPhotos.map((person, index) => {
          const desktopPositions = [
            "lg:absolute lg:left-0 lg:top-6 lg:w-48 lg:-rotate-6",
            "lg:absolute lg:right-0 lg:top-0 lg:w-52 lg:rotate-[5deg]",
            "lg:absolute lg:bottom-0 lg:left-16 lg:w-56 lg:-rotate-2",
          ];
          return (
            <div
              key={person.name}
              ref={(el) => (heroCardRefs.current[index] = el)}
              className={`min-w-0 ${desktopPositions[index] ?? ""}`}
            >
              <div className="fi-float" style={{ animationDelay: `${index * -2}s` }}>
                <div
                  className="rounded-[18px] p-1.5 shadow-[0_18px_36px_rgba(0,0,0,0.45)] sm:rounded-[24px] sm:p-2 lg:shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
                  style={{ backgroundColor: person.color }}
                >
                  <img
                    src={person.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-[14px] object-cover sm:rounded-[18px]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
</section>

{/* ------------------------------------------------------- Marquee */}
<div className="space-y-2 overflow-hidden border-y border-white/10 py-4" aria-hidden="true">
  {[false, true].map((reverse) => (
    <div key={String(reverse)} className="overflow-hidden">
      <div className={`fi-marquee-track ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {(reverse ? [...MARQUEE].reverse() : MARQUEE)
              .concat(reverse ? [...MARQUEE].reverse() : MARQUEE)
              .map((word, index) => (
                <li key={`${copy}-${index}`} className="flex shrink-0 items-center">
                  <span className={`whitespace-nowrap px-5 text-2xl font-black uppercase tracking-tight sm:px-8 sm:text-4xl ${reverse ? "fi-outline" : "text-white/85"}`}>
                    {word}
                  </span>
                  <span className="text-lg text-[#EC4899] sm:text-2xl">✦</span>
                </li>
              ))}
          </ul>
        ))}
      </div>
    </div>
  ))}
</div>

{/* ----------------------------------------------------------- Why */}
<section className="px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="fi-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Why Influserv
      </p>
      <h2 className="fi-reveal font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Your best brand collaboration platform<span className="text-[#EC4899]">.</span>
      </h2>
      <p className="fi-reveal mt-4 max-w-sm text-sm leading-7 text-white/65 sm:text-base">
        Influserv is more than a brand collaboration platform. We focus on:
      </p>

      <p className="fi-reveal mt-6 max-w-sm rounded-2xl border border-[#EC4899]/40 bg-[#EC4899]/10 p-4 text-xs font-semibold leading-6 text-[#EC4899] sm:p-5 sm:text-sm sm:leading-7">
        All influencers are reviewed for performance and authenticity — not just follower counts.
      </p>
    </div>

    <ol>
      {whyFeatures.map((feature, index) => (
        <li
          key={feature}
          className="fi-reveal fi-feature flex items-center gap-5 border-t border-white/15 py-5 last:border-b sm:gap-7 sm:py-7"
          style={{ transitionDelay: `${index * 80}ms` }}
        >
          <span className="fi-outline text-3xl font-black leading-none tracking-tight sm:text-4xl">
            0{index + 1}
          </span>
          <span className="text-lg font-bold tracking-tight sm:text-2xl">{feature}</span>
        </li>
      ))}
    </ol>
  </div>
</section>

{/* ----------------------------------------------- Marketplace */}
<section className="px-5 py-14 sm:px-12 sm:py-20">
  <div className="mx-auto max-w-[1400px]">
    <div className="fi-reveal mb-10 max-w-2xl sm:mb-14">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        The marketplace
      </p>
      <h2 className="font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        What makes Influserv the best influencer marketplace?
      </h2>
      <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
        Finding the right influencer is easier with Influserv:
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {marketplaceTiles.map((tile, index) => (
        <article
          key={tile.title}
          className="fi-reveal fi-tile flex min-h-[190px] flex-col justify-between rounded-[24px] p-6 sm:min-h-[220px] sm:p-8"
          style={{
            backgroundColor: tile.color,
            color: tile.dark ? "#120B1E" : "#fff",
            transitionDelay: `${(index % 2) * 120}ms`,
          }}
        >
          <span
            className="text-4xl font-black leading-none tracking-tight sm:text-5xl"
            style={{
              WebkitTextStroke: `1.5px ${tile.dark ? "rgb(18 11 30 / 45%)" : "rgb(255 255 255 / 65%)"}`,
              color: "transparent",
            }}
          >
            →
          </span>
          <h3 className="max-w-xs text-2xl font-black leading-tight tracking-tight sm:text-3xl">
            {tile.title}
          </h3>
        </article>
      ))}
    </div>

    <p className="fi-reveal mt-6 max-w-2xl text-sm font-semibold leading-7 text-white/75 sm:text-base">
      Smart filters, intuitive dashboards, and deep profiling tools help you connect faster and better.
    </p>
  </div>
</section>

{/* ------------------------------------------------ Find types */}
<section className="rounded-t-[32px] bg-white px-5 py-16 text-[#120B1E] sm:rounded-t-[48px] sm:px-12 sm:py-24">
  <div className="mx-auto max-w-[1400px]">
    <div className="fi-reveal mb-10 sm:mb-12">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Find influencers
      </p>
      <h2 className="font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Pick your reach<span className="text-[#EC4899]">.</span>
      </h2>
    </div>

    {/* Staircase: the bigger the reach, the taller the card */}
    <div className="grid items-end gap-4 lg:grid-cols-3">
      {influencerTypes.map((type, index) => {
        const colors = ["#EC4899", "#F472B6", "#120B1E"];
        const textColor = "#fff";
        const heights = ["lg:min-h-[280px]", "lg:min-h-[340px]", "lg:min-h-[400px]"];

        return (
          <article
            key={type.title}
            className={`fi-reveal fi-step-card flex min-h-[240px] flex-col justify-between rounded-[24px] p-6 sm:p-7 ${heights[type.tier - 1]}`}
            style={{
              backgroundColor: colors[index],
              color: textColor,
              transitionDelay: `${index * 120}ms`,
            }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
              Tier 0{type.tier}
            </p>

            <div>
              <p className="font-display text-4xl font-black leading-none tracking-tight sm:text-5xl">
                {type.range}
              </p>
              <h3 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
                {type.title}
              </h3>
              <p className="mt-2.5 max-w-xs text-xs leading-6 opacity-85 sm:text-sm">{type.text}</p>
              <button
                type="button"
                onClick={() => onOpenInquiry?.(type.title)}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#120B1E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#120B1E]"
              >
                Find them <ArrowUpRight size={14} />
              </button>
            </div>
          </article>
        );
      })}
    </div>

    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {communityTypes.map((type, index) => (
        <article
          key={type.title}
          className="fi-reveal fi-step-card flex flex-col justify-between gap-6 rounded-[24px] border border-[#120B1E]/15 p-6 sm:p-7"
          style={{ transitionDelay: `${index * 120}ms` }}
        >
          <div>
            <h3 className="text-xl font-black tracking-tight sm:text-2xl">{type.title}</h3>
            <p className="mt-2.5 max-w-sm text-xs leading-6 text-[#120B1E]/65 sm:text-sm">{type.text}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInquiry?.(type.title)}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[#120B1E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#EC4899]"
          >
            Find them <ArrowUpRight size={14} />
          </button>
        </article>
      ))}
    </div>
  </div>
</section>

{/* ---------------------------------------------------- Steps */}
<section className="px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="fi-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        How it works
      </p>
      <h2 className="fi-reveal font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Get started in minutes<span className="text-[#EC4899]">.</span>
      </h2>

      {/* Trust */}
      <div
        ref={trustRef}
        className="fi-reveal mt-8 max-w-sm rounded-[24px] bg-[#EC4899] p-6 text-white sm:p-7"
      >
        <p className="font-display text-4xl font-black leading-none tracking-tight sm:text-5xl">
          {trustVisible ? <CountUp value={50} /> : 0}+
        </p>
        <p className="mt-2 text-xs font-black uppercase tracking-wider">
          Trusted by 50+ brands in India
        </p>
        <p className="mt-2.5 text-xs leading-6 opacity-90 sm:text-sm">
          From fashion to tech, Influserv helps brands influence better. Join those amplifying their brand voice with authentic creators.
        </p>
      </div>
    </div>

    <div className="relative">
      {/* Line that fills while you scroll */}
      <div className="absolute bottom-6 left-[17px] top-6 w-[2px] bg-white/15" aria-hidden="true">
        <div
          ref={lineRef}
          className="h-full w-full origin-top bg-[#EC4899]"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      <ol ref={stepsRef} className="relative space-y-8 sm:space-y-12">
        {steps.map((step, index) => (
          <li
            key={step}
            ref={(el) => (stepRefs.current[index] = el)}
            data-active="false"
            className="flex items-center gap-5 sm:gap-7"
          >
            <span className="fi-dot relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-white/25 bg-[#120B1E] text-xs font-black sm:text-sm">
              {index + 1}
            </span>
            <p className="fi-step-text text-lg font-bold tracking-tight sm:text-2xl">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  </div>
</section>

{/* ---------------------------------------------- Top influencers */}
<section id="fi-top" className="rounded-t-[32px] bg-white px-5 py-16 text-[#120B1E] sm:rounded-t-[48px] sm:px-12 sm:py-24">
  <div className="mx-auto max-w-[1400px]">
    <div className="fi-reveal mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
          Top influencers
        </p>
        <h2 className="font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          The trendsetters<span className="text-[#EC4899]">.</span>
        </h2>
      </div>
      <p className="max-w-xs text-xs leading-6 text-[#120B1E]/60 sm:text-right sm:text-sm">
        Meet the trendsetters who are shaping the digital world with creativity and influence.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {topInfluencers.map((person, index) => (
        <article
          key={person.name}
          className="fi-reveal fi-card"
          style={{ transitionDelay: `${(index % 4) * 90}ms` }}
        >
          <div
            className="fi-tilt"
            onPointerMove={handleTilt}
            onPointerLeave={resetTilt}
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[20px]"
              style={{ backgroundColor: person.color }}
            >
              <img
                src={person.image}
                alt={person.name}
                loading="lazy"
                className="fi-card-img h-full w-full object-cover"
              />

              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                {person.category}
              </span>

              <div className="fi-card-bio absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120B1E] via-[#120B1E]/90 to-transparent px-4 pb-4 pt-10 text-white">
                <p className="text-xs leading-5">{person.bio}</p>
              </div>
            </div>

            <h3 className="mt-3 text-sm font-bold tracking-tight sm:text-base">
              {person.name}
            </h3>
          </div>
        </article>
      ))}
    </div>

    <div className="fi-reveal mt-10 text-center">
      <a
        href={viewMoreHref}
        className="inline-flex items-center gap-2 rounded-full bg-[#120B1E] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EC4899] sm:text-sm"
      >
        View more <ArrowUpRight size={15} />
      </a>
    </div>
  </div>
</section>

{/* ------------------------------------------------------- CTA */}
<section className="relative isolate overflow-hidden bg-[#EC4899] px-5 py-16 text-center sm:px-12 sm:py-24">
  <span
    aria-hidden="true"
    className="fi-spin pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[18rem] leading-none text-white/10"
  >
    ✦
  </span>

  <div className="fi-reveal mx-auto max-w-3xl">
    <h2 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
      Ready to find your influencers?
    </h2>
    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/90 sm:text-base">
      You’re just one step away from better marketing. Influserv is your secret weapon for powerful brand storytelling.
    </p>

    <p className="mt-5 text-base font-black tracking-tight sm:text-xl">
      Start Exploring. <span className="underline decoration-white/60 underline-offset-4">Start Influencing.</span> Start Influserv.
    </p>

    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onOpenInquiry?.("Talent Find")}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#120B1E] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
      >
        Get started <ArrowUpRight size={15} />
      </button>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
      >
        <MessageCircle size={15} /> WhatsApp us
      </a>
    </div>

    <p className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/85">
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:underline">{PHONE}</a>
      <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
    </p>
  </div>
</section>
    </div>
  );
}