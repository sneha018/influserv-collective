import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT (unchanged)                                                  */
/* ------------------------------------------------------------------ */

const BASE = "https://influservcollective.com/profile";
const IMG = `${BASE}/assets/images`;

const categories = [
  { label: "Female models", href: `${BASE}/category/1/female-models-` },
  { label: "Male models", href: `${BASE}/category/2/male-models-` },
  { label: "Actors", href: `${BASE}/category/4/actors` },
  { label: "Creators", href: `${BASE}/category/5/creators-` },
  { label: "Creative Artist", href: `${BASE}/category/8/creative-artist` },
];

const INTRO_TITLE = "Your connection to verified talent";
const INTRO_SUB =
  "A curated talent ecosystem built for brands, agencies, and creative teams.";
const INTRO_COPY = [
  "Over the years, Influserv has established itself as one of India’s most reliable talent management agencies by building a powerful ecosystem of verified models, actors, influencers, and celebrities. Every profile on Influserv is carefully shortlisted through strict quality checks to ensure professionalism, authenticity, and brand compatibility — making every connection performance-driven and purpose-led.",
  "Influserv goes beyond talent discovery. We manage the complete campaign lifecycle — from strategic planning and precise talent alignment to coordination, execution, and delivery. This end-to-end approach allows brands and agencies to operate with confidence, clarity, and consistency across every collaboration.",
  "Whether it’s a high-fashion production, a branded digital campaign, or a large-scale event, Influserv simplifies talent sourcing while elevating creative impact. Our ecosystem is designed for teams seeking more than visibility — delivering accountability, creative excellence, and measurable results at every stage.",
];

const heroImages = [
  `${IMG}/swarna.jpg`,
  `${IMG}/Crafted%20in%20soft%20pastels%20with%20flora.jpg`,
  `${IMG}/High.jpg`,
];
const introImage = `${IMG}/download%20(66).jpg`;

const talentTypes = [
  {
    title: "Models & Faces",
    text: "Female and male models curated for high-impact visuals.",
    image: heroImages[0],
    links: [
      { label: "Female models", href: `${BASE}/category/1/female-models-` },
      { label: "Male models", href: `${BASE}/category/2/male-models-` },
      { label: "Women", href: `${BASE}/category/1/women` },
      { label: "Men", href: `${BASE}/category/2/men` },
    ],
  },
  {
    title: "Actors & Digital Talent",
    text: "Actors and creators shaping powerful brand narratives.",
    image: heroImages[1],
    links: [
      { label: "Actors", href: `${BASE}/category/4/actors` },
      { label: "Creators", href: `${BASE}/category/5/creators-` },
    ],
  },
  {
    title: "Creative Professionals",
    text: "Stylists, MUAs, photographers & creative specialists.",
    image: heroImages[2],
    links: [{ label: "Creative Artist", href: `${BASE}/category/8/creative-artist` }],
  },
];

const creativeRoles = [
  { label: "Show Directors", href: `${BASE}/show-directors.php` },
  { label: "Creative Directors", href: `${BASE}/creative-directors.html` },
  { label: "Photographers", href: `${BASE}/photographers.html` },
  { label: "Stylists", href: `${BASE}/stylists.html` },
  { label: "Hair & Makeup Artists", href: `${BASE}/hair-makeup-artists.html` },
  { label: "Fashion & Music Producers", href: `${BASE}/fashion-music-producers.html` },
  { label: "Visual Artists", href: `${BASE}/visual-artists.html` },
];

const whyChoose = [
  {
    title: "Verified profiles",
    text: "Our network consists only of verified talent, organically ensuring authentic reach and engagement.",
  },
  {
    title: "All-round execution",
    text: "From ideation to pre-production and execution, our team manages every step seamlessly.",
  },
  {
    title: "Brand safety first",
    text: "Clear, transparent contracts that protect brands and ensure smooth collaborations.",
  },
  {
    title: "Pan-India reach",
    text: "Connect with talent across major cities and creative hubs throughout India.",
  },
];

const featuredProfiles = [
  { name: "Vismaya", tag: "Model", href: `${BASE}/profile-detail.html`, image: null },
  { name: "New talent", tag: "Coming soon", soon: true },
  { name: "New talent", tag: "Coming soon", soon: true },
  { name: "New talent", tag: "Coming soon", soon: true },
];

const testimonials = [
  {
    quote:
      "Influserv helped us find the perfect talent for our campaign. The process was smooth, professional, and highly effective.",
    name: "Anjali Menon",
    role: "Brand Manager",
  },
  {
    quote:
      "As a creator, the exposure and opportunities I received through Influserv were genuinely game-changing.",
    name: "Rahul S",
    role: "Fashion Photographer",
  },
  {
    quote:
      "From models to creative artists, Influserv connects you with talent that truly elevates your brand.",
    name: "Neha Kapoor",
    role: "Creative Director",
  },
];

const DIRECTOR = {
  role: "Director",
  name: "Rayyana Masoom Reaz",
  bio: "Known for directing high-fashion runways, luxury brand launches, and immersive live experiences, Rayyana Masoom Reaz is the director and creative strategic force behind Influserv. With years of experience, discipline, and visual storytelling, she brings structure and vision to every production she leads.",
  href: `${BASE}/ryyana-masoom.php`,
  phone: "+919947246447",
};

const TALENT_EMAIL = "talent@influservcollective.com";
const WHATSAPP = "https://wa.me/917025083904";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/influservtalentofficial/",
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
    href: "https://www.facebook.com/influservtalentofficial",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@influservtalentofficial",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/influserv",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5" />
        <circle cx="8" cy="8" r="0.7" fill="currentColor" />
        <path d="M12 16v-5" />
        <path d="M12 13a2.5 2.5 0 0 1 5 0v3" />
      </>
    ),
  },
];

const ROTATE_MS = 7000;

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */

function CategoryItem({ category, onSelect, onOpenInquiry, className, children }) {
  const handleClick = (e) => {
    e.preventDefault();
    if (onOpenInquiry) {
      onOpenInquiry(category.label);
    } else if (onSelect) {
      onSelect(category);
    }
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

function Duo({ src, alt = "", className = "" }) {
  return (
    <div className={`tb-duo relative overflow-hidden bg-black ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="tb-duo-img h-full w-full object-cover"
      />
      <span className="tb-duo-tint pointer-events-none absolute inset-0 bg-[#EC4899]" />
    </div>
  );
}

export default function TalentsPage({ onOpenInquiry, onSelectCategory }) {
  const pageRef = useRef(null);
  const [quote, setQuote] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    const items = pageRef.current?.querySelectorAll(".tb-in") ?? [];
    if (reduce) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const next = () => setQuote((i) => (i + 1) % testimonials.length);

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#0A0A0A] text-white"
    >
      <style>{`
        .tb-in { opacity: 0; transform: translateY(28px); transition: opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1); }
        .tb-in.is-in { opacity: 1; transform: none; }

        .tb-duo-img { filter: grayscale(1) contrast(1.15); transition: filter .6s ease, transform .85s cubic-bezier(.22,1,.36,1); }
        .tb-duo-tint { mix-blend-mode: multiply; opacity: .92; transition: opacity .6s ease; }
        .tb-duo:hover .tb-duo-img, .group:hover .tb-duo-img { filter: none; transform: scale(1.04); }
        .tb-duo:hover .tb-duo-tint, .group:hover .tb-duo-tint { opacity: 0; }

        .tb-marquee { display: flex; width: max-content; animation: tb-marquee 40s linear infinite; }
        .tb-marquee:hover { animation-play-state: paused; }
        @keyframes tb-marquee { to { transform: translateX(-50%); } }

        .tb-line { display: block; overflow: hidden; }
        .tb-line > span { display: block; transform: translateY(105%); animation: tb-rise .95s cubic-bezier(.22,1,.36,1) forwards; }
        @keyframes tb-rise { to { transform: none; } }

        .tb-bar { transform-origin: left; animation: tb-bar ${ROTATE_MS}ms linear forwards; }
        .tb-quote-wrap:hover .tb-bar { animation-play-state: paused; }
        @keyframes tb-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .tb-quote { animation: tb-quote .7s cubic-bezier(.22,1,.36,1) both; }
        @keyframes tb-quote { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }

        @media (prefers-reduced-motion: reduce) {
          .tb-in { opacity: 1; transform: none; transition: none; }
          .tb-line > span { transform: none; animation: none; }
          .tb-marquee { animation: none; flex-wrap: wrap; width: auto; }
          .tb-bar, .tb-quote { animation: none; }
          .tb-duo-img, .tb-duo-tint { transition: none; }
        }
      `}</style>

      {/* ======================================================= HERO */}
      <section className="px-5 pt-28 sm:px-12 sm:pt-36">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="font-display text-6xl font-black uppercase leading-[0.92] tracking-[-0.045em] sm:text-7xl lg:text-8xl">
              <span className="tb-line">
                <span>Book</span>
              </span>
              <span className="tb-line">
                <span style={{ animationDelay: "100ms" }}>verified</span>
              </span>
              <span className="tb-line">
                <span className="text-[#EC4899]" style={{ animationDelay: "200ms" }}>
                  talent.
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg">
              {INTRO_SUB}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onOpenInquiry?.(null)}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white"
              >
                Work with us <ArrowUpRight size={16} />
              </button>
              <a
                href={`mailto:${TALENT_EMAIL}`}
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
              >
                <Mail size={16} /> Email us
              </a>
            </div>
          </div>

          {/* Category index */}
          <nav aria-label="Talent categories">
            <p className="mb-3.5 text-xs font-bold uppercase tracking-widest text-[#EC4899]">
              Browse the roster
            </p>
            <ul className="border-b border-white/15">
              {categories.map((c) => (
                <li key={c.label} className="border-t border-white/15">
                  <CategoryItem
                    category={c}
                    onSelect={onSelectCategory}
                    onOpenInquiry={onOpenInquiry}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-all duration-300 hover:pl-2.5 sm:py-4"
                  >
                    <span className="text-xl font-bold tracking-tight transition-colors group-hover:text-[#EC4899] sm:text-2xl">
                      {c.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EC4899]" />
                  </CategoryItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Duotone strip */}
        <div className="mx-auto mt-14 grid max-w-[1400px] grid-cols-3 gap-3 sm:mt-20 sm:gap-4">
          {heroImages.map((src, i) => (
            <Duo
              key={src}
              src={src}
              className={`tb-in aspect-[4/5] max-h-[450px] w-full ${i === 1 ? "sm:mt-8" : ""}`}
            />
          ))}
        </div>
      </section>

      {/* ===================================================== INTRO */}
      <section className="px-5 py-20 sm:px-12 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <h2 className="tb-in font-display text-4xl font-black uppercase leading-[1.0] tracking-[-0.035em] sm:text-5xl lg:sticky lg:top-28 lg:self-start lg:text-6xl">
            {INTRO_TITLE}
            <span className="text-[#EC4899]">.</span>
          </h2>

          <div className="space-y-7">
            <p className="tb-in border-l-4 border-[#EC4899] pl-5 text-lg font-semibold leading-8 sm:text-xl">
              {INTRO_COPY[0]}
            </p>
            {INTRO_COPY.slice(1).map((p, i) => (
              <p key={i} className="tb-in text-base leading-8 text-white/70">
                {p}
              </p>
            ))}
            <Duo
              src={introImage}
              alt="Creative talent"
              className="tb-in aspect-[16/9] max-h-[430px] w-full"
            />
          </div>
        </div>
      </section>

      {/* ================================================= TALENT TYPES */}
      <section className="px-5 pb-20 sm:px-12 sm:pb-32">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tb-in font-display max-w-3xl text-4xl font-black uppercase leading-[1.0] tracking-[-0.035em] sm:text-6xl">
            Talent that moves brands forward
            <span className="text-[#EC4899]">.</span>
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-3 sm:gap-5">
            {talentTypes.map((t, i) => (
              <article
                key={t.title}
                className="tb-in group relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-black sm:min-h-[490px]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <Duo src={t.image} className="absolute inset-0" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="relative p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl">
                    {t.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-white/75">{t.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {t.links.map((l) => (
                      <li key={l.label}>
                        <CategoryItem
                          category={l}
                          onSelect={onSelectCategory}
                          onOpenInquiry={onOpenInquiry}
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#EC4899] px-3.5 py-1.5 text-xs font-bold text-[#EC4899] transition hover:bg-[#EC4899] hover:text-black"
                        >
                          {l.label} <ArrowUpRight size={13} />
                        </CategoryItem>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================= CREATIVE TICKER */}
      <section className="border-y border-white/15 bg-[#EC4899] py-5 text-black sm:py-6">
        <p className="sr-only">The creative minds we work with</p>
        <div className="overflow-hidden">
          <div className="tb-marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {creativeRoles.map((r) => (
                  <li key={`${copy}-${r.label}`} className="flex shrink-0 items-center">
                    <a
                      href={r.href}
                      tabIndex={copy === 1 ? -1 : 0}
                      className="whitespace-nowrap px-6 font-display text-3xl font-black uppercase tracking-tight transition hover:text-white sm:px-8 sm:text-4xl"
                    >
                      {r.label}
                    </a>
                    <span className="text-xl sm:text-3xl" aria-hidden="true">
                      +
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== DIRECTOR */}
      <section className="px-5 py-20 sm:px-12 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="tb-in relative mx-auto w-full max-w-[350px]">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 border border-[#EC4899]"
            />
            <Duo src={heroImages[1]} className="relative aspect-[4/5] w-full" />
          </div>

          <div className="tb-in">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EC4899]">
              {DIRECTOR.role}
            </p>
            <h2 className="font-display mt-2.5 text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
              {DIRECTOR.name}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
              {DIRECTOR.bio}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={DIRECTOR.href}
                className="inline-flex items-center gap-2 bg-[#EC4899] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white"
              >
                Explore work <ArrowUpRight size={16} />
              </a>
              <a
                href={`tel:${DIRECTOR.phone}`}
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
              >
                <Phone size={16} /> Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= WHY CHOOSE US */}
      <section className="bg-[#141414] px-5 py-20 sm:px-12 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="tb-in flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-black uppercase leading-[1.0] tracking-[-0.035em] sm:text-6xl">
                Trusted talent, real impact
                <span className="text-[#EC4899]">.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/65">
                We bridge the gap between brands and talent, delivering measurable results across campaigns, events, and digital platforms.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenInquiry?.(null)}
              className="inline-flex w-fit cursor-pointer items-center gap-2 bg-[#EC4899] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white"
            >
              Work with us <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item, i) => (
              <article
                key={item.title}
                className="tb-in border-t-2 border-[#EC4899] pt-5"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-white/65">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ FEATURED PROFILES */}
      <section className="px-5 py-20 sm:px-12 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tb-in font-display text-4xl font-black uppercase leading-[1.0] tracking-[-0.035em] sm:text-6xl">
            Discover our talent
            <span className="text-[#EC4899]">.</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {featuredProfiles.map((p, i) => {
              const Wrapper = p.href ? "a" : "div";
              return (
                <Wrapper
                  key={i}
                  {...(p.href ? { href: p.href } : {})}
                  className={`tb-in group relative block aspect-[3/4] max-h-[380px] w-full overflow-hidden ${
                    p.soon ? "border border-dashed border-[#EC4899]/40" : "bg-black"
                  }`}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  {p.soon ? (
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="font-display text-5xl font-black text-[#EC4899]/30" aria-hidden="true">
                        ?
                      </span>
                    </div>
                  ) : p.image ? (
                    <Duo src={p.image} alt={p.name} className="absolute inset-0" />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-[#EC4899]">
                      <span className="font-display text-7xl font-black leading-none text-black">
                        {p.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <div
                    className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 ${
                      p.soon ? "" : "bg-gradient-to-t from-black/85 to-transparent pt-12"
                    }`}
                  >
                    <div>
                      <h3
                        className={`text-lg font-bold tracking-tight ${
                          p.href && !p.image ? "text-black" : ""
                        }`}
                      >
                        {p.name}
                      </h3>
                      <p
                        className={`text-xs font-semibold ${
                          p.href && !p.image ? "text-black/75" : "text-[#EC4899]"
                        }`}
                      >
                        {p.tag}
                      </p>
                    </div>
                    {p.href && (
                      <span className="grid h-9 w-9 shrink-0 place-items-center bg-black text-[#EC4899] transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={15} />
                      </span>
                    )}
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================= TESTIMONIALS */}
      <section className="tb-quote-wrap border-t border-white/15 px-5 py-20 sm:px-12 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-xs font-bold uppercase tracking-widest text-[#EC4899]">
            What brands and creators say about us
          </p>

          <figure key={quote} className="tb-quote mt-7 max-w-5xl" aria-live="polite">
            <blockquote className="font-display text-3xl font-bold leading-snug tracking-tight sm:text-5xl">
              <span className="text-[#EC4899]">“</span>
              {testimonials[quote].quote}
              <span className="text-[#EC4899]">”</span>
            </blockquote>
            <figcaption className="mt-6 text-base">
              <span className="font-bold">{testimonials[quote].name}</span>
              <span className="text-white/55"> , {testimonials[quote].role}</span>
            </figcaption>
          </figure>

          <div className="mt-10 flex items-center gap-4">
            <div className="relative h-[2px] flex-1 bg-white/15">
              <div
                key={`bar-${quote}`}
                className="tb-bar absolute inset-0 bg-[#EC4899]"
                onAnimationEnd={next}
                style={still ? { animation: "none", transform: "scaleX(1)" } : undefined}
              />
            </div>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setQuote(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  className={`h-9 w-9 text-xs font-bold transition ${
                    i === quote
                      ? "bg-[#EC4899] text-black"
                      : "border border-white/25 hover:border-[#EC4899]"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ CTA */}
      <section className="bg-[#EC4899] px-5 py-20 text-black sm:px-12 sm:py-32">
        <div className="tb-in mx-auto max-w-[1400px]">
          <h2 className="font-display max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
            Write to us to book a model, talent or collaborate
          </h2>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${TALENT_EMAIL}`}
              className="inline-flex items-center gap-2 bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-black"
            >
              <Mail size={16} /> Email us
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-black px-7 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>

            <ul className="flex gap-2.5 sm:ml-auto">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center border-2 border-black transition hover:bg-black hover:text-[#EC4899]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}