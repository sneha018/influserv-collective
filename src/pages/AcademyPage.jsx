import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Plus, Mail, Phone } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content taken from influservcollective.com/influencer-academy.       */
/* The design is unchanged; only the copy inside it is the real copy.   */
/* ------------------------------------------------------------------ */

const SITE = "https://influservcollective.com";

const HERO_SUB = "India’s Next Wave of Influencers";
const HERO_TEXT =
  "With the enthusiasm and curiosity of the next generation who aspire to become the torchbearers in this field, welcome to our Influserv Talent Academy, where we craft you to be one of them — leading the crowd and owning the noise.";

const INTRO = [
  "Unlike any typical institution, we focus on something that you have been longing for: a practical way of structuring the course towards your destination.",
  "It is in Influserv Talent Academy where one’s creative potential gets moulded into professional creators — a pedagogical approach much more centred on nurturing, educating and launching the storytellers of the future.",
  "India’s creator economy is booming—but the biggest problem is that most talent never gets the right guidance or exposure. Talent is something that should be sculpted, and it excels only if done by the ones who are experts.",
];

const LAUNCHPAD =
  "Whether you’re a college student with a ring light and a dream, a regional voice waiting to be heard, or a lifestyle creator looking to scale up—this is your launchpad.";

const TAGLINE = "If the ‘Best Influencer Marketing Platform’ can’t do it, then who will?";

const MISSION =
  "The ecosystem we build is our pathway to achieve the ultimate milestone. And our mission? To help the interested excel in the field and bring India, home to the Best Social Media Growth Services in the world, powered by creators who think smart, create ethically, collaborate meaningfully and, at the same time, earn sustainably!";

// Links go to your current site. Replace with your new routes,
// or pass `onSelectCourse` to handle clicks yourself.
const courses = [
  { title: "Model Training", short: "Model", href: `${SITE}/model-training.html` },
  { title: "Pageant Training", short: "Pageant", href: `${SITE}/pageant-training.html` },
  { title: "Creators Training", short: "Creators", href: `${SITE}/creators-training.html` },
];

const whyPoints = [
  "Expert-led workshops",
  "Hands-on training in content strategy, brand language, editing and platform mastery",
  "Weekly live sessions from top influencers and marketers",
  "Access to exclusive services",
];

const audiences = [
  "Anyone interested in the field of influencer marketing",
  "Student creators across campuses who want to up their game",
  "Aspiring influencers in fashion, travel, tech, food, lifestyle and wellness",
  "Regional content creators who want to go national without losing their voice",
];

// The three stacking cards: Why / Who / Courses
const chapters = [
  {
    title: "Why Influserv Talent Academy?",
    text: "Influserv Talent Academy is the game changer you were yearning for. Because we bridge the gap between raw talent and digital stardom with:",
    topics: whyPoints.map((label) => ({ label })),
    color: "#FFD928",
    dark: true,
  },
  {
    title: "Who Is It For?",
    text: "We’re calling:",
    topics: audiences.map((label) => ({ label })),
    color: "#EC4899",
    dark: false,
  },
  {
    title: "Influserv Academy",
    text: "Model training, pageant training and creators training.",
    topics: courses.map((course) => ({ label: course.title, course })),
    color: "#B9E4C9",
    dark: true,
  },
];

// "Where are you right now?" tabs, built from the launchpad sentence
const stages = [
  {
    label: "College student",
    headline: "A college student with a ring light and a dream.",
    text: "Student creators across campuses who want to up their game.",
  },
  {
    label: "Regional voice",
    headline: "A regional voice waiting to be heard.",
    text: "Regional content creators who want to go national without losing their voice.",
  },
  {
    label: "Lifestyle creator",
    headline: "A lifestyle creator looking to scale up.",
    text: "Aspiring influencers in fashion, travel, tech, food, lifestyle and wellness.",
  },
];

const stageFocus = [
  "A practical way of structuring the course towards your destination",
  "Creative potential moulded into professional creators",
  "Nurturing, educating and launching the storytellers of the future",
];

// Names, roles and photos are from the current page. The names look like
// sample data, so check they are your real mentors before publishing.
const mentors = [
  {
    name: "Alex Harper",
    role: "International Model & Runway Coach",
    image: `${SITE}/assets/img/triner/Alex%20Costa.jpg`,
  },
  {
    name: "Sanya Malik",
    role: "Portfolio Specialist & Talent Scout",
    image: encodeURI(`${SITE}/assets/img/tuter/Лайфстайл Фото с Ноутбуком_ Низкий Ключ и Боке.jpg`),
  },
  {
    name: "Rakesh Nair",
    role: "Fitness, Posing & Expression expert",
    image: `${SITE}/assets/img/tuter/Fashion.jpg`,
  },
  {
    name: "Amina Lopez",
    role: "Fashion Stylist & Wardrobe Consultant",
    image: encodeURI(`${SITE}/assets/img/tuter/Как.jpg`),
  },
];

const niches = ["Fashion", "Travel", "Tech", "Food", "Lifestyle", "Wellness"];

const orbitChips = courses.map((course) => course.short);

const WHATSAPP = "https://wa.me/917025083904";
const PHONE = "+91 70250 83904";
const EMAIL = "influserv@gmail.com";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/influservacademy/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Influserv-Model-Grooming-Academy/61564715516297/",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@influserv",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" />
      </>
    ),
  },
];

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form. "Apply now" sends
 *   "Influencer Academy" so the form can pre-select that service.
 * - onSelectCourse(course): optional, handle course clicks yourself
 *   (otherwise the course links open your current site)
 * - talentsHref: where "See our talents" goes (default "/profile")
 */
export default function AcademyPage({
  onOpenInquiry,
  onSelectCourse,
  talentsHref = "/profile",
}) {
  const pageRef = useRef(null);
  const wrapRefs = useRef([]);
  const cardRefs = useRef([]);

  const [stageIndex, setStageIndex] = useState(0);
  const [openMentor, setOpenMentor] = useState(0);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const items = page.querySelectorAll(".ac-reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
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

    // Stacking cards: the ones underneath shrink and darken
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      chapters.forEach((_, i) => {
        const card = cardRefs.current[i];
        const nextWrap = wrapRefs.current[i + 1];
        if (!card) return;

        let p = 0;
        if (nextWrap) {
          const nextTop = vh * 0.14 + (i + 1) * 18;
          const rect = nextWrap.getBoundingClientRect();
          p = clamp((vh - rect.top) / (vh - nextTop));
        }

        card.style.transform = `scale(${1 - p * 0.06}) translate3d(0,${-p * 14}px,0)`;
        card.style.filter = `brightness(${1 - p * 0.45})`;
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

  const stage = stages[stageIndex];

  return (
    // overflow-x-clip (not overflow-hidden) keeps the sticky parts working
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#120B1E] text-white"
    >
      <style>{`
        .ac-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition:
            opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ac-reveal.is-visible {
          opacity: 1;
          transform: none;
        }

        .ac-word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-bottom: 0.08em;
        }
        .ac-word {
          display: inline-block;
          transform: translateY(112%);
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ac-reveal.is-visible .ac-word {
          transform: none;
        }

        .ac-outline {
          -webkit-text-stroke: 2px rgb(255 255 255 / 45%);
          color: transparent;
        }

        /* Orbit */
        .ac-orbit-stage {
          --r: 118px;
        }
        @media (min-width: 640px) {
          .ac-orbit-stage {
            --r: 170px;
          }
        }
        .ac-orbit {
          animation: ac-orbit 26s linear infinite;
        }
        @keyframes ac-orbit {
          to { transform: rotate(360deg); }
        }
        .ac-chip-pos {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: rotate(var(--a)) translateX(var(--r));
        }
        .ac-chip {
          animation: ac-counter 26s linear infinite;
        }
        @keyframes ac-counter {
          from { transform: translate(-50%, -50%) rotate(calc(var(--a) * -1)); }
          to { transform: translate(-50%, -50%) rotate(calc(var(--a) * -1 - 360deg)); }
        }
        .ac-ring {
          animation: ac-orbit 60s linear infinite reverse;
        }
        .ac-spin {
          animation: ac-orbit 24s linear infinite;
        }

        /* Stage selector */
        .ac-stage-btn {
          transition:
            background-color 300ms ease,
            color 300ms ease,
            border-color 300ms ease,
            transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .ac-stage-btn:active {
          transform: scale(0.96);
        }
        .ac-stage-panel {
          animation: ac-panel-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes ac-panel-in {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: none; }
        }

        /* Accordion */
        .ac-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ac-body[data-open="true"] {
          grid-template-rows: 1fr;
        }
        .ac-body > div {
          overflow: hidden;
        }
        .ac-plus {
          transition: transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 300ms ease;
        }
        button[data-open="true"] .ac-plus {
          transform: rotate(135deg);
          background-color: #ec4899;
          border-color: #ec4899;
        }
        .ac-module-num {
          -webkit-text-stroke: 1.5px rgb(255 255 255 / 40%);
          color: transparent;
          transition: color 300ms ease, -webkit-text-stroke-color 300ms ease;
        }
        .ac-module:hover .ac-module-num,
        .ac-module[data-open="true"] .ac-module-num {
          color: #ec4899;
          -webkit-text-stroke-color: #ec4899;
        }

        .ac-who {
          transition:
            transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 250ms ease,
            color 250ms ease;
        }
        .ac-who:hover {
          transform: translateY(-4px) rotate(-2deg);
          background-color: #ffd928;
          color: #120b1e;
        }

        .ac-topic-link {
          transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), background-color 250ms ease;
        }
        .ac-topic-link:hover {
          transform: translateX(6px);
          background-color: rgb(18 11 30 / 18%);
        }

        .ac-social {
          transition:
            transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 250ms ease,
            color 250ms ease;
        }
        .ac-social:hover {
          transform: translateY(-5px) rotate(-8deg);
          background-color: #ffd928;
          color: #120b1e;
        }

        @media (prefers-reduced-motion: reduce) {
          .ac-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .ac-word {
            transform: none;
            transition: none;
          }
          .ac-orbit,
          .ac-chip,
          .ac-ring,
          .ac-spin,
          .ac-stage-panel {
            animation: none;
          }
          .ac-chip {
            transform: translate(-50%, -50%) rotate(calc(var(--a) * -1));
          }
          .ac-body,
          .ac-plus,
          .ac-stage-btn,
          .ac-who,
          .ac-topic-link,
          .ac-social {
            transition: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#EC4899]/20 blur-[130px]"
      />

      {/* ---------------------------------------------------- Hero */}
  {/* -------------------------------------------------- Hero */}
<section className="px-5 pb-16 pt-28 sm:px-12 sm:pb-24 sm:pt-36">
  <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
    <div>
      <p className="ac-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Welcome to Influserv
      </p>

      <h1 className="ac-reveal font-display mt-3 font-black leading-[0.94] tracking-[-0.04em]">
        <span className="block text-5xl sm:text-7xl lg:text-8xl">
          <span className="ac-word-mask">
            <span className="ac-word">Talent</span>
          </span>
        </span>
        <span className="block text-5xl sm:text-7xl lg:text-8xl">
          <span className="ac-word-mask">
            <span className="ac-word ac-outline" style={{ transitionDelay: "120ms" }}>
              Academy
            </span>
          </span>
        </span>
      </h1>

      <p className="ac-reveal mt-5 text-lg font-bold tracking-tight text-[#EC4899] sm:text-2xl">
        {HERO_SUB}
      </p>

      <p className="ac-reveal mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
        {HERO_TEXT}
      </p>

      <div className="ac-reveal mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onOpenInquiry?.("Influencer Academy")}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
        >
          Apply now <ArrowUpRight size={15} />
        </button>
        <a
          href="#ac-mentors"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
        >
          Meet the mentors
        </a>
      </div>
    </div>

    {/* Orbit */}
    <div
      className="ac-orbit-stage relative mx-auto h-[300px] w-[300px] sm:h-[410px] sm:w-[410px]"
      aria-hidden="true"
    >
      <div className="ac-ring absolute inset-6 rounded-full border border-dashed border-white/20 sm:inset-8" />
      <div className="absolute inset-[22%] rounded-full border border-white/15" />

      <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#EC4899] text-center text-[10px] font-black uppercase leading-tight tracking-wider shadow-[0_0_70px_rgba(236,72,153,0.45)] sm:h-32 sm:w-32 sm:text-xs">
        <span className="ac-spin absolute inset-0 grid place-items-center text-4xl text-white/25 sm:text-5xl">
          ✦
        </span>
        <span className="relative">
          Your
          <br />
          journey
        </span>
      </div>

      <div className="ac-orbit absolute inset-0">
        {orbitChips.map((chip, index) => {
          const angle = index * 120 - 30;
          const colors = ["#EC4899", "#B9E4C9", "#C7B5F5"];
          return (
            <div
              key={chip}
              className="ac-chip-pos"
              style={{ "--a": `${angle}deg` }}
            >
              <span
                className="ac-chip absolute left-0 top-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-black text-[#120B1E] shadow-lg sm:px-5 sm:py-2.5"
                style={{ "--a": `${angle}deg`, backgroundColor: colors[index] }}
              >
                {chip}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
</section>

{/* -------------------------------------------- Stacking cards */}
<section className="px-5 pb-20 pt-8 sm:px-12 sm:pb-28">
  <div className="mx-auto max-w-[1400px]">
    <div className="ac-reveal mb-10 sm:mb-14">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        We always believe in
      </p>
      <h2 className="font-display mt-2.5 max-w-2xl text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Structured success<span className="text-[#EC4899]">.</span>
      </h2>

      <div className="mt-6 grid gap-5 text-sm leading-7 text-white/65 sm:grid-cols-3 sm:text-base">
        {INTRO.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>

    <div>
      {chapters.map((chapter, index) => (
        <div
          key={chapter.title}
          ref={(el) => (wrapRefs.current[index] = el)}
          style={{ height: index === chapters.length - 1 ? "auto" : "74svh" }}
        >
          <article
            ref={(el) => (cardRefs.current[index] = el)}
            className="sticky grid min-h-[380px] gap-7 overflow-hidden rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1fr_1fr]"
            style={{
              top: `calc(14svh + ${index * 16}px)`,
              backgroundColor: chapter.color,
              color: chapter.dark ? "#120B1E" : "#fff",
              transformOrigin: "50% 0%",
              willChange: "transform, filter",
            }}
          >
            <div className="flex flex-col justify-between gap-8">
              <span
                className="text-6xl font-black leading-none tracking-tight sm:text-7xl"
                style={{
                  WebkitTextStroke: `2px ${chapter.dark ? "rgb(18 11 30 / 40%)" : "rgb(255 255 255 / 65%)"}`,
                  color: "transparent",
                }}
              >
                0{index + 1}
              </span>
              <div>
                <h3 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  {chapter.title}
                </h3>
                <p className="mt-3 max-w-sm text-xs leading-6 opacity-80 sm:text-sm sm:leading-7">
                  {chapter.text}
                </p>
              </div>
            </div>

            <ul className="flex flex-col justify-center gap-2.5">
              {chapter.topics.map((topic) => {
                const className = "flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold sm:px-5 sm:py-3.5 sm:text-sm";
                const style = {
                  backgroundColor: chapter.dark ? "rgb(18 11 30 / 10%)" : "rgb(255 255 255 / 16%)",
                };

                return (
                  <li key={topic.label}>
                    {topic.course ? (
                      onSelectCourse ? (
                        <button
                          type="button"
                          onClick={() => onSelectCourse(topic.course)}
                          className={`${className} ac-topic-link w-full cursor-pointer text-left`}
                          style={style}
                        >
                          <span className="text-base" aria-hidden="true">✦</span>
                          <span className="flex-1">{topic.label}</span>
                          <ArrowUpRight size={16} />
                        </button>
                      ) : (
                        <a
                          href={topic.course.href}
                          className={`${className} ac-topic-link`}
                          style={style}
                        >
                          <span className="text-base" aria-hidden="true">✦</span>
                          <span className="flex-1">{topic.label}</span>
                          <ArrowUpRight size={16} />
                        </a>
                      )
                    ) : (
                      <span className={className} style={style}>
                        <span className="text-base" aria-hidden="true">✦</span>
                        {topic.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </article>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ------------------------------------------- Where are you */}
<section className="rounded-t-[32px] bg-white px-5 py-16 text-[#120B1E] sm:rounded-t-[48px] sm:px-12 sm:py-24">
  <div className="mx-auto max-w-[1400px]">
    <div className="ac-reveal mb-8 sm:mb-12">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Your starting point
      </p>
      <h2 className="font-display mt-2.5 max-w-2xl text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        This is your launchpad<span className="text-[#EC4899]">.</span>
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#120B1E]/65 sm:text-base">
        {LAUNCHPAD}
      </p>
    </div>

    <div className="ac-reveal flex flex-wrap gap-2.5" role="tablist" aria-label="Who you are">
      {stages.map((item, index) => (
        <button
          key={item.label}
          type="button"
          role="tab"
          aria-selected={stageIndex === index}
          onClick={() => setStageIndex(index)}
          className={`ac-stage-btn cursor-pointer rounded-full border px-5 py-2.5 text-xs font-bold sm:text-sm ${
            stageIndex === index
              ? "border-[#120B1E] bg-[#120B1E] text-white"
              : "border-[#120B1E]/20 hover:border-[#120B1E]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>

    <div
      key={stageIndex}
      className="ac-stage-panel mt-8 grid gap-8 rounded-[28px] bg-[#120B1E] p-6 text-white sm:p-10 lg:grid-cols-[1.1fr_0.9fr]"
      role="tabpanel"
    >
      <div>
        <h3 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
          {stage.headline}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-white/65 sm:text-base">
          {stage.text}
        </p>
        <button
          type="button"
          onClick={() => onOpenInquiry?.("Influencer Academy")}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
        >
          Apply now <ArrowUpRight size={15} />
        </button>
      </div>

      <ul className="flex flex-col justify-center gap-2.5">
        {stageFocus.map((item, index) => (
          <li
            key={item}
            className="flex items-center gap-3.5 rounded-2xl border border-white/15 px-4 py-3.5"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EC4899] text-xs font-black text-white">
              {index + 1}
            </span>
            <span className="text-xs font-bold sm:text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>

{/* ---------------------------------------- Mentors accordion */}
<section id="ac-mentors" className="px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="ac-reveal text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Model mentors
      </p>
      <h2 className="ac-reveal font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Meet the experts<span className="text-[#EC4899]">.</span>
      </h2>
      <p className="ac-reveal mt-4 max-w-sm text-sm leading-7 text-white/65 sm:text-base">
        Meet our team of industry experts — guiding and mentoring the future of fashion.
      </p>
    </div>

    <ol className="border-b border-white/15">
      {mentors.map((mentor, index) => {
        const isOpen = openMentor === index;

        return (
          <li
            key={mentor.name}
            className="ac-reveal ac-module border-t border-white/15"
            data-open={isOpen}
            style={{ transitionDelay: `${(index % 3) * 70}ms` }}
          >
            <button
              type="button"
              data-open={isOpen}
              aria-expanded={isOpen}
              onClick={() => setOpenMentor(isOpen ? -1 : index)}
              className="flex w-full cursor-pointer items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
            >
              <span className="ac-module-num w-12 shrink-0 text-2xl font-black leading-none tracking-tight sm:w-16 sm:text-3xl">
                0{index + 1}
              </span>
              <span className="flex-1 text-lg font-bold tracking-tight sm:text-2xl">
                {mentor.name}
              </span>
              <span className="ac-plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25">
                <Plus size={16} />
              </span>
            </button>

            <div className="ac-body" data-open={isOpen}>
              <div>
                <div className="flex items-center gap-4 pb-6 pl-16 pr-2 sm:pl-[5.5rem]">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24"
                  />
                  <p className="max-w-sm text-xs font-semibold leading-6 text-white/75 sm:text-sm">
                    {mentor.role}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  </div>
</section>

{/* ----------------------------------------------------- Who */}
<section className="px-5 py-14 sm:px-12 sm:py-20">
  <div className="mx-auto max-w-[1400px]">
    <div className="ac-reveal mb-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
        Discover our talents
      </p>
      <h2 className="font-display mt-2.5 text-3xl font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Made for new voices<span className="text-[#EC4899]">.</span>
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70 sm:text-lg sm:leading-8">
        {MISSION}
      </p>
    </div>

    <p className="ac-reveal mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
      Aspiring influencers in
    </p>
    <ul className="ac-reveal flex flex-wrap gap-2.5 sm:gap-3">
      {niches.map((item) => (
        <li
          key={item}
          className="ac-who rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold sm:px-6 sm:py-3 sm:text-lg"
        >
          {item}
        </li>
      ))}
    </ul>

    <a
      href={talentsHref}
      className="ac-reveal mt-8 inline-flex items-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
    >
      See our talents <ArrowUpRight size={15} />
    </a>
  </div>
</section>

{/* ------------------------------------------------------ CTA */}
<section className="relative isolate overflow-hidden bg-[#EC4899] px-5 py-16 text-center sm:px-12 sm:py-24">
  <span
    aria-hidden="true"
    className="ac-spin pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[18rem] leading-none text-white/10"
  >
    ✦
  </span>

  <div className="ac-reveal mx-auto max-w-3xl">
    <h2 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
      Your journey begins here, right here!
    </h2>
    <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/90 sm:text-base">
      {TAGLINE}
    </p>

    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onOpenInquiry?.("Influencer Academy")}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#120B1E] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:text-sm"
      >
        Apply now <ArrowUpRight size={15} />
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

    <p className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/90">
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:underline">
        <Phone size={13} /> {PHONE}
      </a>
      <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:underline">
        <Mail size={13} /> {EMAIL}
      </a>
    </p>

    <ul className="mt-7 flex justify-center gap-3">
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noopener noreferrer"
            className="ac-social grid h-10 w-10 place-items-center rounded-full border border-white/50"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {social.icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  </div>
</section>
    </div>
  );
}