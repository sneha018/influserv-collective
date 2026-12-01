import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, Instagram, Plus, Minus } from "lucide-react";

const SITE = "https://influservcollective.com";

const WORDMARK = "INFLUSERV".split("");
const HEADLINE = ["Culture-first creators.", "Measurable brand impact."];
const SUBTEXT =
  "Influserv is a dynamic influencer marketing and talent collaboration platform that connects brands, creators, influencers, artists, and public personalities.";
const SMALL_INTRO = "Influencer marketing & talent collaboration platform";

const MARQUEE = ["INFLUSERV", "CREATOR HUB", "BRAND COLLABS", "TALENT NETWORK"];

const BRAND_LOGOS = [
  { name: "Brand One", src: "/logos/brand-1.png" },
  { name: "Brand Two", src: "/logos/brand-2.png" },
  { name: "Brand Three", src: "/logos/brand-3.png" },
  { name: "Brand Four", src: "/logos/brand-4.png" },
  { name: "Brand Five", src: "/logos/brand-5.png" },
  { name: "Brand Six", src: "/logos/brand-6.png" },
];

const services = [
  {
    title: "Talent Find",
    to: "/talent-management",
    description:
      "We help brands discover the right talent for their campaigns, goals, and audience.",
    points: ["Talent discovery", "Audience and niche fit", "Brand matching"],
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Influencer Academy",
    to: "/academy",
    description:
      "We help aspiring influencers build their skills, grow their presence, and create better content.",
    points: ["Content creation skills", "Personal branding", "Creator growth"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Creators",
    to: "/creators",
    description:
      "We connect creators with brands and opportunities that fit their style, audience, and goals.",
    points: ["Creator community", "Brand collaborations", "Campaign opportunities"],
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Influserv Social",
    to: "/social",
    description:
      "Digital content and news across Instagram, Facebook, and YouTube—covering breaking updates, culture, and completed brand campaigns.",
    points: ["Digital content & reels", "News & culture", "Campaign showcase"],
    image:
"https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1000&q=85",  },
  {
    title: "Influserv Talents",
    to: "/talent",
    description:
      "Exclusive long-term talent representation, brand partnerships, commercial bookings, and career growth for selected artists.",
    points: ["Exclusive representation", "Brand endorsements", "Shoot bookings"],
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Influserv Experiences",
    to: "/experiences",
    description:
      "Brand solutions, creative concepts, and full project execution across fashion shows, corporate events, activations, ad films, and photoshoots.",
    points: ["Fashion shows & events", "Ad films & photoshoots", "Creative direction"],
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
  },
];

const whyFeatures = [
  "Data-driven matchmaking for creators",
  "Verified micro & macro influencers",
  "Industry segmentation: fashion, tech, beauty, etc.",
  "Real-time campaign tracking & insights",
  "AI-powered influencer discovery tools",
];

const reach = [
  {
    title: "Micro Influencers",
    range: "1k – 50k",
    text: "High-engagement, niche marketing. Best for authentic and targeted campaigns.",
    color: "#EC4899",
    dark: false,
  },
  {
    title: "Macro Influencers",
    range: "50k – 500k",
    text: "Balance reach and relatability — ideal for growing visibility at scale.",
    color: "#EC4899",
    dark: false,
  },
  {
    title: "Celebrity Influencers",
    range: "500k+",
    text: "Star-powered campaigns perfect for big brand launches and events.",
    color: "#C7B5F5",
    dark: true,
  },
];

const steps = [
  "Create your brand profile",
  "Define your campaign goals",
  "Use smart filters to find influencers",
  "Shortlist, chat, and negotiate",
  "Launch your campaign – with or without our help",
];

const IMG = `${SITE}/assets/img/influencer`;
const creators = [
  {
    name: "Alex Carter",
    category: "Fashion Icon",
    location: "Mumbai, India",
    followers: "240K+ Followers",
    handle: "alexcarter",
    bio: "Fashion storyteller blending streetwear aesthetics with high-editorial brand campaigns.",
    image: `${IMG}/makeup.jpg`,
    color: "#EC4899",
  },
  {
    name: "Pallavi",
    category: "Food Blogger",
    location: "Kochi, Kerala",
    followers: "180K+ Followers",
    handle: "pallavi",
    bio: "Exploring regional culinary gems, café culture, and visual food storytelling across South India.",
    image: `${IMG}/pallavi.jpg`,
    color: "#B9E4C9",
  },
  {
    name: "Matin",
    category: "Fitness Guru",
    location: "Bengaluru, India",
    followers: "310K+ Followers",
    handle: "matin",
    bio: "Functional training coach and lifestyle creator inspiring high-energy wellness communities.",
    image: `${IMG}/matin.jpg`,
    color: "#C7B5F5",
  },
  {
    name: "Ava Thompson",
    category: "Travel Blogger",
    location: "Goa & Global",
    followers: "420K+ Followers",
    handle: "avathompson",
    bio: "Capturing slow travel, boutique stays, and cinematic destination guides for modern explorers.",
    image: `${IMG}/travel.jpg`,
    color: "#EC4899",
  },
  {
    name: "Rohan Nair",
    category: "Tech & Gadgets",
    location: "Kochi, Kerala",
    followers: "150K+ Followers",
    handle: "rohannair",
    bio: "Breaking down consumer tech, creator gear, and AI workflows with crisp, honest reviews.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    color: "#EC4899",
  },
  {
    name: "Meera Krishnan",
    category: "Beauty & Skincare",
    location: "Chennai, India",
    followers: "290K+ Followers",
    handle: "meerakrishnan",
    bio: "Ingredient-first skincare educator and bridal beauty artist trusted by conscious shoppers.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    color: "#C7B5F5",
  },
  {
    name: "Kabir Verma",
    category: "Lifestyle & Comedy",
    location: "Delhi, India",
    followers: "510K+ Followers",
    handle: "kabirverma",
    bio: "Relatable everyday humor and high-retention short-form sketches built for viral brand recall.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    color: "#B9E4C9",
  },
  {
    name: "Diya Menon",
    category: "Art & Design",
    location: "Bengaluru, India",
    followers: "135K+ Followers",
    handle: "diyamenon",
    bio: "Visual artist and DIY design creator turning everyday spaces into vibrant aesthetic studios.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
    color: "#EC4899",
  },
  {
    name: "Arjun Menon",
    category: "Automobile & Bikes",
    location: "Ernakulam, Kerala",
    followers: "215K+ Followers",
    handle: "arjunmenon",
    bio: "Automotive reviewer and highway touring creator covering performance bikes, road trips, and rider gear.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85",
    color: "#EC4899",
  },
  {
    name: "Ananya Sharma",
    category: "Dance & Reels",
    location: "Mumbai, India",
    followers: "460K+ Followers",
    handle: "ananyasharma",
    bio: "Choreographer and high-energy reel creator known for trending audio hooks and brand dance challenges.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",
    color: "#C7B5F5",
  },
  {
    name: "Vikramaditya Rao",
    category: "Finance & Career",
    location: "Hyderabad, India",
    followers: "195K+ Followers",
    handle: "vikramrao",
    bio: "Simplifying personal finance, creator economy trends, and young-professional career moves in crisp reels.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
    color: "#B9E4C9",
  },
  {
    name: "Zoya Siddiqui",
    category: "Modest Fashion",
    location: "Bengaluru, India",
    followers: "275K+ Followers",
    handle: "zoyasiddiqui",
    bio: "Curating chic everyday styling, capsule wardrobes, and festive edits with strong community engagement.",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=85",
    color: "#EC4899",
  },
];

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const easeIn = (t) => t * t;

function Tag({ children }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#EC4899] sm:text-xs">
      {children}
    </p>
  );
}

function CountUp({ value, active }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) return;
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
  }, [value, active]);

  return <>{shown}</>;
}

export default function HomePage({
  onOpenInquiry,
  onSelectCreator,
  videoSrc = "/videos/INFLUERV%20LOW%20(2).mp4",
  routes = {
    findInfluencers: "/find-influserv",
    academy: "/academy",
    talents: "/talent",
    creators: "/creators",
  },
}) {
  const pageRef = useRef(null);
  const bannerRef = useRef(null);
  const overlayRef = useRef(null);
  const textRef = useRef(null);
  const introRef = useRef(null);
  const copyRef = useRef(null);
  const shadeRef = useRef(null);

  const stepsRef = useRef(null);
  const lineRef = useRef(null);
  const stepRefs = useRef([]);
  const trustRef = useRef(null);
  const creatorsSectionRef = useRef(null);
  const lastPointer = useRef("mouse");

  const [still, setStill] = useState(false);
  const [openService, setOpenService] = useState(0);
  const [trustActive, setTrustActive] = useState(false);
  const [openCreator, setOpenCreator] = useState(null);
  const [creatorsVisible, setCreatorsVisible] = useState(false);

  useEffect(() => {
    const el = creatorsSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setCreatorsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setStill(true);
      setTrustActive(true);
      setCreatorsVisible(true);
    }

    const page = pageRef.current;
    const items = page ? page.querySelectorAll(".hm-reveal") : [];

    if (reduceMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      stepRefs.current.forEach(
        (el) => el && el.setAttribute("data-active", "true")
      );
      if (lineRef.current) lineRef.current.style.transform = "scaleY(1)";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          if (entry.target === trustRef.current) setTrustActive(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      const section = bannerRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const total = rect.height - vh;
        const p = total > 0 ? clamp(-rect.top / total) : 0;

        const scale = 1 + 11 * easeIn(clamp(p / 0.7));
        if (textRef.current) textRef.current.style.transform = `scale(${scale})`;

        const overlayOpacity = 1 - clamp((p - 0.35) / 0.3);
        if (overlayRef.current)
          overlayRef.current.style.opacity = String(overlayOpacity);

        const introOpacity = 1 - clamp(p / 0.15);
        if (introRef.current)
          introRef.current.style.opacity = String(introOpacity);

        const copyOpacity = clamp((p - 0.72) / 0.2);
        if (copyRef.current) {
          copyRef.current.style.opacity = String(copyOpacity);
          copyRef.current.style.transform = `translateY(${
            (1 - copyOpacity) * 30
          }px)`;
          copyRef.current.style.pointerEvents =
            copyOpacity > 0.5 ? "auto" : "none";
        }
        if (shadeRef.current) shadeRef.current.style.opacity = String(copyOpacity);
      }

      const list = stepsRef.current;
      if (list) {
        const rect = list.getBoundingClientRect();
        const p = clamp((vh * 0.65 - rect.top) / rect.height);
        if (lineRef.current) lineRef.current.style.transform = `scaleY(${p})`;
        stepRefs.current.forEach((el, i) => {
          if (!el) return;
          el.setAttribute(
            "data-active",
            p >= i / (steps.length - 1) - 0.02 ? "true" : "false"
          );
        });
      }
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

  const handleRowClick = (index) => {
    if (lastPointer.current === "mouse") setOpenService(index);
    else setOpenService((current) => (current === index ? -1 : index));
  };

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

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#120B1E] text-white"
    >
      <style>{`
        .hb-letter {
          display: inline-block;
          transform: translateY(105%);
          animation: hb-rise 1100ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes hb-rise {
          to { transform: none; }
        }
        .hb-mask {
          display: inline-block;
          overflow: hidden;
          padding: 0.02em 0.01em 0.12em;
        }
        .hb-bob {
          animation: hb-bob 2.2s ease-in-out infinite;
        }
        @keyframes hb-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }

        .hm-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hm-reveal.is-visible { opacity: 1; transform: none; }

        .hm-outline { -webkit-text-stroke: 1.5px rgb(255 255 255 / 35%); color: transparent; transition: color 300ms ease, -webkit-text-stroke-color 300ms ease; }

        .hm-marquee-track { display: flex; width: max-content; animation: hm-marquee 38s linear infinite; }
        .hm-marquee-track.slow { animation-duration: 55s; animation-direction: reverse; }
        @keyframes hm-marquee { to { transform: translateX(-50%); } }

        .ic-brand-track {
          display: flex;
          width: max-content;
          animation: ic-brand-scroll 28s linear infinite;
        }
        .ic-brand-track:hover {
          animation-play-state: paused;
        }
        @keyframes ic-brand-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .hm-svc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 550ms cubic-bezier(0.22, 1, 0.36, 1); }
        .hm-svc-panel[data-open="true"] { grid-template-rows: 1fr; }
        .hm-svc-panel > div { overflow: hidden; }
        .hm-svc-body { opacity: 0; transform: translateY(16px); transition: opacity 450ms ease 100ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) 100ms; }
        .hm-svc-panel[data-open="true"] .hm-svc-body { opacity: 1; transform: none; }
        .hm-svc-image { transform: scale(1.12); transition: transform 1100ms cubic-bezier(0.22, 1, 0.36, 1); }
        .hm-svc-panel[data-open="true"] .hm-svc-image { transform: scale(1); }

        .hm-why-row { transition: padding 400ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease; }
        .hm-why-row:hover { padding-left: 18px; background-color: rgb(255 255 255 / 4%); }
        .hm-why-row:hover .hm-outline { color: #ec4899; -webkit-text-stroke-color: #ec4899; }

        .hm-card { transition: transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1), box-shadow 300ms ease; }
        .hm-card:hover { transform: translateY(-10px) rotate(-1deg); box-shadow: 0 30px 60px rgb(0 0 0 / 40%); }

        .hm-dot { transition: background-color 400ms ease, color 400ms ease, border-color 400ms ease, transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1); }
        [data-active="true"] .hm-dot { background-color: #ec4899; border-color: #ec4899; color: #fff; transform: scale(1.12); }
        .hm-step-text { opacity: 0.35; transform: translateX(-8px); transition: opacity 500ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1); }
        [data-active="true"] .hm-step-text { opacity: 1; transform: none; }

        .hm-tilt { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 250ms cubic-bezier(0.2, 0.7, 0.2, 1); }
        .hm-creator-img { transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1); }
        .hm-creator:hover .hm-creator-img { transform: scale(1.08); }

        @media (prefers-reduced-motion: reduce) {
          .hb-letter { transform: none; animation: none; }
          .hb-bob { animation: none; }
          .hm-reveal { opacity: 1; transform: none; transition: none; }
          .hm-marquee-track, .ic-brand-track { animation: none; }
          .ic-brand-track { flex-wrap: wrap; width: 100%; }
          .hm-svc-panel, .hm-svc-body, .hm-svc-image, .hm-why-row, .hm-card, .hm-dot, .hm-step-text, .hm-tilt, .hm-creator-img { transition: none; }
          .hm-step-text { opacity: 1; transform: none; }
        }
      `}</style>

      {/* --------------------------------------------------- Home Banner */}
<section
        ref={bannerRef}
        aria-label="Influserv Collective"
        className="relative bg-[#120B1E] text-white"
        style={{ height: still ? "100svh" : "220svh" }}
      >
        <div className="sticky top-0 isolate h-[100svh] w-full overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #EC4899, #EC4899)" }}
          >
            <video
              className="h-full w-full object-cover"
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          <div
            ref={overlayRef}
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center bg-[#120B1E] px-4"
            style={{ mixBlendMode: "multiply", opacity: still ? 0.88 : 1 }}
          >
            {!still && (
              <div
                ref={textRef}
                className="font-display w-full max-w-full select-none text-center text-3xl font-black uppercase leading-none tracking-[0.04em] text-white will-change-transform sm:whitespace-nowrap sm:px-12 sm:text-6xl lg:text-8xl"
              >
                {WORDMARK.map((letter, index) => (
                  <span key={index} className="hb-mask">
                    <span
                      className="hb-letter"
                      style={{ animationDelay: `${index * 70}ms` }}
                    >
                      {letter}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <h1 className="sr-only">
            Influserv Collective: culture-first creators, measurable brand impact
          </h1>

          {!still && (
            <div
              ref={introRef}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-7 sm:px-12 sm:pb-12"
            >
              <p className="max-w-[14rem] text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 sm:max-w-xs sm:text-xs">
                {SMALL_INTRO}
              </p>

              <div className="flex items-center gap-3">
                <span className="hidden text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 sm:block">
                  Scroll
                </span>
                <span className="hb-bob grid h-10 w-10 place-items-center rounded-full border border-white/40 sm:h-12 sm:w-12">
                  <ArrowDown size={16} />
                </span>
              </div>
            </div>
          )}

          <div
            ref={shadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120B1E] via-[#120B1E]/60 to-transparent"
            style={{ opacity: still ? 1 : 0 }}
          />

          <div
            ref={copyRef}
            className="absolute inset-x-0 bottom-14 z-20 px-5 sm:bottom-24 sm:px-12"
            style={{
              opacity: still ? 1 : 0,
              pointerEvents: still ? "auto" : "none",
            }}
          >
            <div
              data-scroll-item
              data-speed="0.04"
              className="mx-auto flex w-full max-w-[1350px] flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-7"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC4899] sm:text-xs">
                  Influserv Collective
                </p>
                <p className="font-display mt-2 max-w-3xl text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:mt-3 sm:text-5xl lg:text-6xl">
                  {HEADLINE.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              <div className="max-w-md">
                <p className="text-xs leading-6 text-white/85 sm:text-base sm:leading-7">
                  {SUBTEXT}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry?.(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#EC4899] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E] sm:px-7 sm:py-4 sm:text-sm"
                  >
                    Partner with us <ArrowUpRight size={15} />
                  </button>
                  <a
                    href={routes.findInfluencers}
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-white hover:text-[#120B1E] sm:px-7 sm:py-4 sm:text-sm"
                  >
                    Find influencers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Marquee */}
      <div
        className="space-y-2 overflow-hidden border-y border-white/10 py-4"
        aria-hidden="true"
      >
        {[false, true].map((slow) => (
          <div key={String(slow)} className="overflow-hidden">
            <div className={`hm-marquee-track ${slow ? "slow" : ""}`}>
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center">
                  {[...MARQUEE, ...MARQUEE].map((word, index) => (
                    <li
                      key={`${copy}-${index}`}
                      className="flex shrink-0 items-center"
                    >
                      <span
                        className={`whitespace-nowrap px-6 text-2xl font-black uppercase tracking-tight sm:px-10 sm:text-4xl lg:text-5xl ${
                          slow ? "hm-outline" : "text-white/85"
                        }`}
                      >
                        {word}
                      </span>
                      <span className="text-xl text-[#EC4899] sm:text-2xl lg:text-3xl">
                        ✦
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ----------------------------------------------- Services */}
 <section
        id="services"
        className="rounded-t-[32px] bg-white px-4 py-16 text-[#120B1E] sm:rounded-t-[48px] sm:px-10 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px]">
          <div
            data-scroll-item
            data-speed="0.03"
            className="hm-reveal mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end"
          >
            <div>
              <Tag>The services</Tag>
              <h2 className="font-display mt-3 max-w-3xl text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                We make creator things happen
                <span className="text-[#EC4899]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-[#120B1E]/65 sm:text-sm sm:leading-7 lg:text-base">
              From discovering standout talent to helping creators grow, we bring
              people and brands together.
            </p>
          </div>

          <ul>
            {services.map((service, index) => {
              const isOpen = openService === index;
              return (
                <li
                  key={service.title}
                  className="hm-reveal border-t border-[#120B1E]/15 last:border-b"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`hm-service-${index}`}
                    onPointerDown={(event) => {
                      lastPointer.current = event.pointerType;
                    }}
                    onPointerEnter={(event) => {
                      lastPointer.current = event.pointerType;
                      if (event.pointerType === "mouse") setOpenService(index);
                    }}
                    onClick={() => handleRowClick(index)}
                    className="group flex w-full cursor-pointer items-center gap-3 py-5 text-left sm:gap-8 sm:py-7"
                  >
                    <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-[#120B1E]/45 sm:w-12 sm:text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-xl font-black leading-tight tracking-tight transition-all duration-500 sm:text-4xl lg:text-5xl ${
                        isOpen
                          ? "text-[#120B1E]"
                          : "text-[#120B1E]/25 group-hover:translate-x-2"
                      }`}
                    >
                      {service.title}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 sm:h-12 sm:w-12 lg:h-14 lg:w-14 ${
                        isOpen
                          ? "rotate-45 border-[#EC4899] bg-[#EC4899] text-white"
                          : "border-[#120B1E]/25"
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </button>

                  <div
                    id={`hm-service-${index}`}
                    className="hm-svc-panel"
                    data-open={isOpen}
                  >
                    <div>
                      <div className="hm-svc-body grid gap-5 pb-6 sm:grid-cols-[1.1fr_0.9fr] sm:gap-10 sm:pb-12 sm:pl-20">
                        <div
                          data-scroll-item
                          data-speed="0.04"
                          className="h-48 overflow-hidden rounded-xl sm:h-72 sm:rounded-2xl"
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="hm-svc-image h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="text-xs leading-6 text-[#120B1E]/70 sm:text-sm sm:leading-7 lg:text-base">
                            {service.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                            {service.points.map((point) => (
                              <span
                                key={point}
                                className="rounded-full border border-[#120B1E]/20 px-2.5 py-1.5 text-[10px] font-semibold sm:px-3 sm:py-2 sm:text-xs"
                              >
                                {point}
                              </span>
                            ))}
                          </div>
                          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
                            {service.to && (
                              <Link
                                to={service.to}
                                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#120B1E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#EC4899] sm:px-6 sm:py-3.5 sm:text-sm"
                              >
                                Explore service <ArrowUpRight size={15} />
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={() => onOpenInquiry?.(service.title)}
                              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#120B1E]/25 px-5 py-3 text-xs font-bold text-[#120B1E] transition hover:border-[#EC4899] hover:text-[#EC4899] sm:px-6 sm:py-3.5 sm:text-sm"
                            >
                              Enquire now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

    {/* ---------------------------------------------------- Why */}
      <section className="px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div
            data-scroll-item
            data-speed="-0.03"
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="hm-reveal">
              <Tag>Why Influserv</Tag>
            </div>
            <h2 className="hm-reveal font-display mt-2 text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Your best brand collaboration platform
              <span className="text-[#EC4899]">.</span>
            </h2>
            <p className="hm-reveal mt-4 max-w-sm text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              Influserv is more than a brand collaboration platform. We focus on:
            </p>
            <p className="hm-reveal mt-6 max-w-sm rounded-2xl border border-[#EC4899]/40 bg-[#EC4899]/10 p-4 text-xs font-semibold leading-6 text-[#EC4899]">
              All influencers are reviewed for performance and authenticity — not
              just follower counts.
            </p>
          </div>

          <ol data-scroll-item data-speed="0.04">
            {whyFeatures.map((feature, index) => (
              <li
                key={feature}
                className="hm-reveal hm-why-row flex items-center gap-4 border-t border-white/15 py-5 last:border-b sm:gap-6 sm:py-6"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="hm-outline text-2xl font-black leading-none tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  0{index + 1}
                </span>
                <span className="text-base font-bold tracking-tight sm:text-xl lg:text-2xl">
                  {feature}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* -------------------------------------------------- Reach */}
      <section className="px-5 pb-16 sm:px-10 sm:pb-24">
        <div className="mx-auto max-w-[1350px]">
          <div
            data-scroll-item
            data-speed="0.03"
            className="hm-reveal mb-8 sm:mb-10"
          >
            <Tag>Find influencers</Tag>
            <h2 className="font-display mt-2 text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Pick your reach<span className="text-[#EC4899]">.</span>
            </h2>
          </div>

          <div
            data-scroll-item
            data-speed="0.04"
            className="grid items-end gap-4 sm:gap-5 lg:grid-cols-3"
          >
            {reach.map((tier, index) => {
              const heights = [
                "lg:min-h-[260px]",
                "lg:min-h-[320px]",
                "lg:min-h-[380px]",
              ];
              const cardBg =
                tier.color === "#FFD928" ? "#F472B6" : tier.color;
              const isDark =
                tier.color === "#FFD928" ? false : tier.dark;

              return (
                <article
                  key={tier.title}
                  className={`hm-reveal hm-card flex min-h-[220px] flex-col justify-between rounded-2xl p-6 sm:p-7 ${heights[index]}`}
                  style={{
                    backgroundColor: cardBg,
                    color: isDark ? "#120B1E" : "#fff",
                    transitionDelay: `${index * 120}ms`,
                  }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 sm:text-[11px]">
                    Tier 0{index + 1}
                  </p>
                  <div>
                    <p className="font-display text-3xl font-black leading-none tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                      {tier.range}
                    </p>
                    <h3 className="mt-3 text-lg font-black tracking-[-0.02em] sm:text-xl lg:text-2xl">
                      {tier.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-xs leading-5 opacity-80 sm:text-sm sm:leading-6">
                      {tier.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry?.(tier.title)}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition hover:opacity-80"
                      style={{
                        backgroundColor: isDark ? "#120B1E" : "#fff",
                        color: isDark ? "#fff" : "#120B1E",
                      }}
                    >
                      Find them <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- Creators */}
      <section
        ref={creatorsSectionRef}
        className="rounded-t-[28px] bg-white px-5 py-16 text-[#120B1E] sm:rounded-t-[40px] sm:px-10 sm:py-20"
      >
        <div className="mx-auto max-w-[1350px]">
          <div
            data-scroll-item
            data-speed="0.03"
            className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
            style={{
              opacity: creatorsVisible ? 1 : 0,
              transform: creatorsVisible
                ? "translateY(0px)"
                : "translateY(32px)",
              transition:
                "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div>
              <Tag>Top influencers</Tag>
              <h2 className="font-display mt-2 text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                The trendsetters<span className="text-[#EC4899]">.</span>
              </h2>
            </div>
            <a
              href={routes?.creators || "#"}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#120B1E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EC4899]"
            >
              View all creators <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {creators.map((person, index) => {
              const isOpen = openCreator === index;
              const cleanName = String(person?.name || "Creator");
              const rawHandle = String(person?.handle || cleanName)
                .replace("@", "")
                .toLowerCase()
                .replace(/[^a-z0-9._]/g, "");
              const instaUrl =
                person?.instagram || `https://instagram.com/${rawHandle}`;
              const cardDelay = `${(index % 4) * 80 + Math.floor(index / 4) * 120 + 60}ms`;

              return (
                <article
                  key={cleanName + index}
                  style={{
                    opacity: creatorsVisible ? 1 : 0,
                    transform: creatorsVisible
                      ? "translateY(0px) scale(1)"
                      : "translateY(42px) scale(0.96)",
                    transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
                      creatorsVisible ? cardDelay : "0ms"
                    }, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
                      creatorsVisible ? cardDelay : "0ms"
                    }`,
                  }}
                >
                  <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-none bg-[#120B1E] shadow-sm">
                    <img
                      src={person?.image || ""}
                      alt={cleanName}
                      loading="lazy"
                      className="h-full w-full rounded-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        transform: isOpen ? "scale(1.08)" : undefined,
                      }}
                    />

                    <div
                      className="pointer-events-none absolute inset-0 rounded-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(18,11,30,0.85) 0%, rgba(18,11,30,0.15) 55%, transparent 100%)",
                      }}
                    />

                    <div
                      className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-end justify-between gap-2 transition-all duration-300 sm:inset-x-4 sm:bottom-4"
                      style={{
                        opacity: isOpen ? 0 : 1,
                        transform: isOpen ? "translateY(10px)" : "translateY(0)",
                        pointerEvents: isOpen ? "none" : "auto",
                      }}
                    >
                      <div className="text-white">
                        <h3 className="text-sm font-extrabold leading-tight sm:text-base lg:text-lg">
                          {cleanName}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-medium text-white/80 sm:text-xs">
                          {person?.location || person?.category || ""}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setOpenCreator(index)}
                        aria-label={`Open ${cleanName} details`}
                        className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-[#120B1E] shadow-md transition-transform duration-300 hover:scale-110 active:scale-95 sm:h-9 sm:w-9"
                      >
                        <Plus size={16} strokeWidth={2.5} />
                      </button>
                    </div>

                    <div
                      className="absolute inset-0 z-20 flex flex-col justify-between rounded-none p-4 text-white sm:p-5"
                      style={{
                        backgroundColor: "#EC4899",
                        transform: isOpen ? "translateY(0%)" : "translateY(100%)",
                        transition:
                          "transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)",
                        pointerEvents: isOpen ? "auto" : "none",
                      }}
                    >
                      <div>
                        <p
                          className="text-xs font-semibold leading-5 text-white"
                          style={{
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen
                              ? "translateY(0)"
                              : "translateY(12px)",
                            transition: isOpen
                              ? "opacity 0.4s ease 0.12s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.12s"
                              : "none",
                          }}
                        >
                          {person?.bio ||
                            person?.description ||
                            `${cleanName} is a ${
                              person?.category || "featured"
                            } creator crafting culture-first campaigns and audience-driven stories.`}
                        </p>

                        {(person?.location || person?.category) && (
                          <p
                            className="mt-3 text-[11px] font-bold text-white/90 sm:text-xs"
                            style={{
                              opacity: isOpen ? 1 : 0,
                              transform: isOpen
                                ? "translateY(0)"
                                : "translateY(12px)",
                              transition: isOpen
                                ? "opacity 0.4s ease 0.2s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s"
                                : "none",
                            }}
                          >
                            {person?.location || person?.category}
                          </p>
                        )}

                        <div
                          className="mt-4 flex items-center gap-2"
                          style={{
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen
                              ? "translateY(0)"
                              : "translateY(12px)",
                            transition: isOpen
                              ? "opacity 0.4s ease 0.28s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.28s"
                              : "none",
                          }}
                        >
                          <a
                            href={instaUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${cleanName} Instagram`}
                            className="grid h-8 w-8 place-items-center rounded-md border border-white/60 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#EC4899]"
                          >
                            <Instagram size={15} />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                          {person?.followers || ""}
                        </span>

                        <button
                          type="button"
                          onClick={() => setOpenCreator(null)}
                          aria-label={`Close ${cleanName} details`}
                          className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-[#120B1E] shadow-md transition-transform duration-300 hover:scale-110 active:scale-95 sm:h-9 sm:w-9"
                          style={{
                            transform: isOpen ? "rotate(0deg)" : "rotate(90deg)",
                          }}
                        >
                          <Minus size={16} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Steps */}
      <section className="px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div
            data-scroll-item
            data-speed="-0.03"
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="hm-reveal">
              <Tag>How it works</Tag>
            </div>
            <h2 className="hm-reveal font-display mt-2 text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Get started in minutes<span className="text-[#EC4899]">.</span>
            </h2>

            <div
              ref={trustRef}
              className="hm-reveal mt-8 max-w-sm rounded-2xl bg-[#EC4899] p-6 text-white"
            >
              <p className="font-display text-3xl font-black leading-none tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                <CountUp value={50} active={trustActive} />+
              </p>
              <p className="mt-2 text-xs font-black uppercase tracking-wider">
                Trusted by 50+ brands in India
              </p>
              <p className="mt-2.5 text-xs leading-6 text-white/90 sm:text-sm">
                From fashion to tech, Influserv helps brands influence better.
                Join those amplifying their brand voice with authentic creators.
              </p>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute bottom-5 left-[17px] top-5 w-[2px] bg-white/15"
              aria-hidden="true"
            >
              <div
                ref={lineRef}
                className="h-full w-full origin-top bg-[#EC4899]"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            <ol ref={stepsRef} className="relative space-y-7 sm:space-y-9">
              {steps.map((step, index) => (
                <li
                  key={step}
                  ref={(el) => (stepRefs.current[index] = el)}
                  data-active="false"
                  className="flex items-center gap-4 sm:gap-6"
                >
                  <span className="hm-dot grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 bg-[#120B1E] text-xs font-black">
                    0{index + 1}
                  </span>
                  <span className="hm-step-text text-base font-bold tracking-tight sm:text-lg lg:text-xl">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

    {/* ------------------------------------------- Brands Work With Us */}
{/* ------------------------------------------- Brands Work With Us */}
      <section className="overflow-hidden border-y border-white/10 bg-[#120B1E] px-5 py-14 text-white sm:px-10 sm:py-20">
        <style>{`
          .bw-logo-track {
            display: flex;
            width: max-content;
            animation: bw-logo-scroll 42s linear infinite;
          }
          .bw-logo-track:hover {
            animation-play-state: paused;
          }
          @keyframes bw-logo-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .bw-logo-track {
              animation: none;
              flex-wrap: wrap;
              width: 100%;
            }
          }
        `}</style>

        <div className="mx-auto max-w-[1400px]">
          {/* Header */}
          <div
            data-scroll-item
            data-speed="0.03"
            className="hm-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div>
              <Tag>Brands work with us</Tag>
              <h2 className="font-display mt-2 max-w-2xl text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                Trusted by modern brands<span className="text-[#EC4899]">.</span>
              </h2>
            </div>

            <p className="max-w-md text-xs leading-6 text-white/65 sm:text-sm">
              From emerging D2C labels to established consumer names, brands partner
              with Influserv to launch creator-led campaigns that convert.
            </p>
          </div>

          {/* Auto-Moving Logo Strip */}
          <div className="relative mt-8 overflow-hidden">
            <div className="bw-logo-track">
              {[0, 1].map((copy) => {
                const items = [
                  { name: "Amukti", logo: "/videos/logos/828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg" },
                  { name: "Brio", logo: "/videos/logos/14012020053719409_brio.png" },
                  { name: "Caprese", logo: "/videos/logos/Caprese-Logo-Horizontal_1509x.webp" },
                  { name: "De Moza", logo: "/videos/logos/De-Moza-Logo.png" },
                  { name: "DHM", logo: "/videos/logos/DHM_Composite_Color.png" },
                  { name: "GICW", logo: "/videos/logos/GICW (1) (1).jpg" },
                  { name: "HiLite Mall", logo: "/videos/logos/HiLiteMall-Calicut-Logo (1).jpg" },
                  { name: "Joyalukkas", logo: "/videos/logos/JOY_ALUKKAS (1).png" },
                  { name: "LuLu Celebrate", logo: "/videos/logos/Lulu-celebrate (1).jpg" },
                  { name: "LuLu Fashion Week", logo: "/videos/logos/lulu-fashion-week (1) (1).png" },
                  { name: "Malabar Gold", logo: "/videos/logos/malabarloogooo.jpg" },
                  { name: "American Tourister", logo: "/videos/logos/New-AT-Logo-with-red-patch-scaled.jpg" },
                  { name: "NSE", logo: "/videos/logos/NSE_EQ_INE611L01021.png" },
                  { name: "Peter England", logo: "/videos/logos/peter-england-logo-png_seeklogo-...png" },
                  { name: "Viviana Mall", logo: "/videos/logos/Ruff-Viviana-Mall-Thane-Mumbai.w...png" },
                  { name: "Safari", logo: "/videos/logos/Safari-1920-x1080-px.jpg" },
                  { name: "Times of India", logo: "/videos/logos/TIMES OF INDIA (1).png" },
                ];

                return (
                  <div
                    key={copy}
                    className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
                    aria-hidden={copy === 1}
                  >
                    {items.map((brand) => (
                      <div
                        key={`${copy}-${brand.name}`}
                        className="group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white px-4 transition duration-300 hover:border-[#EC4899] hover:shadow-[0_0_24px_rgba(236,72,153,0.28)] sm:h-24 sm:w-48"
                      >
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback = e.currentTarget.nextElementSibling;
                            if (fallback) fallback.style.display = "block";
                          }}
                          className="max-h-11 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105 sm:max-h-14"
                        />
                        <span className="font-display hidden text-center text-xs font-bold uppercase tracking-wider text-[#120B1E] sm:text-sm">
                          {brand.name}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA Strip */}
          <div className="hm-reveal mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white sm:flex-row sm:items-center sm:px-7">
            <p className="text-xs font-medium text-white/80">
              Looking to run a creator campaign for your brand?
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Brand Campaign")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EC4899] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E]"
            >
              Work with us <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Final CTA */}
      <section className="relative overflow-hidden bg-[#EC4899] px-5 py-16 text-white sm:px-10 sm:py-24">
        <span
          aria-hidden="true"
          data-scroll-item
          data-speed="-0.06"
          className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display font-black leading-none tracking-[-0.04em] text-white/10"
          style={{ fontSize: "min(22vw, 18rem)" }}
        >
          INFLUSERV
        </span>

        <div
          data-scroll-item
          data-speed="0.04"
          className="relative mx-auto max-w-[1350px] text-center"
        >
          <h2 className="hm-reveal font-display mx-auto max-w-3xl text-2xl font-black leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Let&apos;s make something people talk about.
          </h2>
          <p className="hm-reveal mx-auto mt-4 max-w-lg text-xs leading-6 text-white/90 sm:text-sm sm:leading-7 lg:text-base">
            Whether you&apos;re a brand looking for the right voice or a creator
            ready to grow, start the conversation today.
          </p>

          <div className="hm-reveal mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenInquiry?.(null)}
              className="inline-flex items-center gap-2 rounded-full bg-[#120B1E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#120B1E]"
            >
              Partner with us <ArrowUpRight size={15} />
            </button>
            <a
              href={routes.academy}
              className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#EC4899]"
            >
              Join as a creator
            </a>
          </div>
        </div>
      </section>

  
    </div>
  );
}