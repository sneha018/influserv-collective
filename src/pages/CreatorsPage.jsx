import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Plus, Minus, Search } from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA — same creators as your home page. `group` drives the filters. */
/* ------------------------------------------------------------------ */

const SITE = "https://influservcollective.com/assets/img/influencer";

const creators = [
  {
    name: "Alex Carter",
    group: "Fashion & Beauty",
    category: "Fashion Icon",
    location: "Mumbai, India",
    followers: "240K+",
    handle: "alexcarter",
    bio: "Fashion storyteller blending streetwear aesthetics with high-editorial brand campaigns.",
    image: `${SITE}/makeup.jpg`,
  },
  {
    name: "Pallavi",
    group: "Food & Travel",
    category: "Food Blogger",
    location: "Kochi, Kerala",
    followers: "180K+",
    handle: "pallavi",
    bio: "Exploring regional culinary gems, café culture, and visual food storytelling across South India.",
    image: `${SITE}/pallavi.jpg`,
  },
  {
    name: "Matin",
    group: "Fitness & Finance",
    category: "Fitness Guru",
    location: "Bengaluru, India",
    followers: "310K+",
    handle: "matin",
    bio: "Functional training coach and lifestyle creator inspiring high-energy wellness communities.",
    image: `${SITE}/matin.jpg`,
  },
  {
    name: "Ava Thompson",
    group: "Food & Travel",
    category: "Travel Blogger",
    location: "Goa & Global",
    followers: "420K+",
    handle: "avathompson",
    bio: "Capturing slow travel, boutique stays, and cinematic destination guides for modern explorers.",
    image: `${SITE}/travel.jpg`,
  },
  {
    name: "Rohan Nair",
    group: "Tech & Auto",
    category: "Tech & Gadgets",
    location: "Kochi, Kerala",
    followers: "150K+",
    handle: "rohannair",
    bio: "Breaking down consumer tech, creator gear, and AI workflows with crisp, honest reviews.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Meera Krishnan",
    group: "Fashion & Beauty",
    category: "Beauty & Skincare",
    location: "Chennai, India",
    followers: "290K+",
    handle: "meerakrishnan",
    bio: "Ingredient-first skincare educator and bridal beauty artist trusted by conscious shoppers.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Kabir Verma",
    group: "Entertainment & Art",
    category: "Lifestyle & Comedy",
    location: "Delhi, India",
    followers: "510K+",
    handle: "kabirverma",
    bio: "Relatable everyday humor and high-retention short-form sketches built for viral brand recall.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Diya Menon",
    group: "Entertainment & Art",
    category: "Art & Design",
    location: "Bengaluru, India",
    followers: "135K+",
    handle: "diyamenon",
    bio: "Visual artist and DIY design creator turning everyday spaces into vibrant aesthetic studios.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Arjun Menon",
    group: "Tech & Auto",
    category: "Automobile & Bikes",
    location: "Ernakulam, Kerala",
    followers: "215K+",
    handle: "arjunmenon",
    bio: "Automotive reviewer and highway touring creator covering performance bikes, road trips, and rider gear.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Ananya Sharma",
    group: "Entertainment & Art",
    category: "Dance & Reels",
    location: "Mumbai, India",
    followers: "460K+",
    handle: "ananyasharma",
    bio: "Choreographer and high-energy reel creator known for trending audio hooks and brand dance challenges.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Vikramaditya Rao",
    group: "Fitness & Finance",
    category: "Finance & Career",
    location: "Hyderabad, India",
    followers: "195K+",
    handle: "vikramrao",
    bio: "Simplifying personal finance, creator economy trends, and young-professional career moves in crisp reels.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Zoya Siddiqui",
    group: "Fashion & Beauty",
    category: "Modest Fashion",
    location: "Bengaluru, India",
    followers: "275K+",
    handle: "zoyasiddiqui",
    bio: "Curating chic everyday styling, capsule wardrobes, and festive edits with strong community engagement.",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=85",
  },
];

const tiers = [
  {
    title: "Micro influencers",
    range: "1k – 50k",
    text: "High-engagement, niche marketing. Best for authentic and targeted campaigns.",
  },
  {
    title: "Macro influencers",
    range: "50k – 500k",
    text: "Balance reach and relatability. Ideal for growing visibility at scale.",
  },
  {
    title: "Celebrity influencers",
    range: "500k+",
    text: "Star-powered campaigns perfect for big brand launches and events.",
  },
];

// Sample text, edit to match what you actually offer
const formats = [
  { title: "Reels and short videos", text: "Scroll-stopping vertical content made for the platforms your audience uses." },
  { title: "Product reviews", text: "Honest first-hand reviews that build trust before the purchase." },
  { title: "Store and event visits", text: "Creators visit your outlet or launch and share the experience live." },
  { title: "Brand ambassadorships", text: "Long-term partnerships where a creator becomes the face of your brand." },
  { title: "Giveaways and contests", text: "Interactive campaigns that grow followers and drive sign-ups." },
];

const steps = [
  { title: "Tell us your goal", text: "Share your brand, budget, audience, and what the campaign needs to achieve." },
  { title: "We shortlist creators", text: "We match you with verified creators by niche, location, and engagement." },
  { title: "Launch and track", text: "Finalise the collaboration and follow campaign progress in real time." },
];

/* ------------------------------------------------------------------ */
/* Derived values                                                       */
/* ------------------------------------------------------------------ */

// "240K+" -> 240000, "1.2M+" -> 1200000
const followersToNumber = (s) => {
  const n = parseFloat(String(s).replace(/[^0-9.]/g, ""));
  if (/m/i.test(s)) return n * 1_000_000;
  if (/k/i.test(s)) return n * 1_000;
  return n || 0;
};

const GROUPS = ["All", ...Array.from(new Set(creators.map((c) => c.group)))];
const NICHES = Array.from(new Set(creators.map((c) => c.category)));
const TOP_CREATOR = [...creators].sort(
  (a, b) => followersToNumber(b.followers) - followersToNumber(a.followers)
)[0];

/* ------------------------------------------------------------------ */
/* Pieces                                                               */
/* ------------------------------------------------------------------ */

// Black + pink duotone photo, full colour on hover. Falls back to initial.
function Duo({ src, alt, name }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="tc-duo absolute inset-0 overflow-hidden bg-black">
      {failed ? (
        <div className="absolute inset-0 grid place-items-center bg-[#EC4899]">
          <span className="font-display text-[9rem] font-black leading-none text-black">
            {name.charAt(0)}
          </span>
        </div>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="tc-duo-img h-full w-full object-cover"
          />
          <span className="tc-duo-tint pointer-events-none absolute inset-0 bg-[#EC4899]" />
        </>
      )}
    </div>
  );
}

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form
 * - joinHref: where "Join as a creator" should go (default: /academy)
 */
export default function CreatorsPage({ onOpenInquiry, joinHref = "/academy" }) {
  const pageRef = useRef(null);
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const [openName, setOpenName] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creators.filter((c) => {
      const inGroup = group === "All" || c.group === group;
      const inSearch =
        !q ||
        [c.name, c.category, c.location, c.handle].some((v) =>
          v.toLowerCase().includes(q)
        );
      return inGroup && inSearch;
    });
  }, [group, query]);

  // Reveal on scroll (re-runs when the list changes)
  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".tc-in:not(.is-in)") ?? [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visible]);

  const reset = () => {
    setGroup("All");
    setQuery("");
  };

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#0A0A0A] text-white"
    >
      <style>{`
        .tc-in { opacity: 0; transform: translateY(30px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); }
        .tc-in.is-in { opacity: 1; transform: none; }

        .tc-duo-img { filter: grayscale(1) contrast(1.15); transition: filter .6s ease, transform .9s cubic-bezier(.22,1,.36,1); }
        .tc-duo-tint { mix-blend-mode: multiply; opacity: .92; transition: opacity .6s ease; }
        .group:hover .tc-duo-img { filter: none; transform: scale(1.05); }
        .group:hover .tc-duo-tint { opacity: 0; }

        .tc-line { display: block; overflow: hidden; }
        .tc-line > span { display: block; transform: translateY(105%); animation: tc-rise 1s cubic-bezier(.22,1,.36,1) forwards; }
        @keyframes tc-rise { to { transform: none; } }

        .tc-marquee { display: flex; width: max-content; animation: tc-marquee 45s linear infinite; }
        .tc-marquee:hover { animation-play-state: paused; }
        @keyframes tc-marquee { to { transform: translateX(-50%); } }

        .tc-outline { -webkit-text-stroke: 1.5px rgb(255 255 255 / 45%); color: transparent; }

        .tc-row { position: relative; overflow: hidden; isolation: isolate; transition: color .3s ease; }
        .tc-row::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #ec4899; transform: scaleY(0); transform-origin: bottom; transition: transform .45s cubic-bezier(.22,1,.36,1); }
        .tc-row:hover::before, .tc-row:focus-visible::before { transform: scaleY(1); }
        .tc-row:hover, .tc-row:focus-visible { color: #000; }

        @media (prefers-reduced-motion: reduce) {
          .tc-in { opacity: 1; transform: none; transition: none; }
          .tc-line > span { transform: none; animation: none; }
          .tc-duo-img, .tc-duo-tint { transition: none; }
          .tc-marquee { animation: none; flex-wrap: wrap; width: auto; }
          .tc-row, .tc-row::before { transition: none; }
        }
      `}</style>

    {/* ============================================================ HERO */}
<section className="px-5 pb-10 pt-28 sm:px-12 sm:pb-14 sm:pt-36">
  <div className="mx-auto max-w-[1400px]">
    <h1 className="font-display text-6xl font-black uppercase leading-[0.92] tracking-[-0.045em] sm:text-7xl lg:text-8xl">
      <span className="tc-line">
        <span>Our</span>
      </span>
      <span className="tc-line">
        <span className="text-[#EC4899]" style={{ animationDelay: "120ms" }}>
          creators.
        </span>
      </span>
    </h1>

    <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <p className="max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
        Verified voices across fashion, food, tech, travel, and more. Find the
        creator your audience already trusts.
      </p>
      <button
        type="button"
        onClick={() => onOpenInquiry?.("Creator campaign")}
        className="inline-flex w-fit cursor-pointer items-center gap-2 bg-[#EC4899] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white sm:text-sm"
      >
        Start a campaign <ArrowUpRight size={16} />
      </button>
    </div>
  </div>
</section>

{/* ======================================================= NICHES */}
<section
  className="overflow-hidden border-y border-white/15 py-4 sm:py-5"
  aria-label="Niches we cover"
>
  <div className="tc-marquee">
    {[0, 1].map((copy) => (
      <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
        {NICHES.map((n, i) => (
          <li key={`${copy}-${n}`} className="flex shrink-0 items-center">
            <span
              className={`whitespace-nowrap px-5 font-display text-2xl font-black uppercase tracking-tight sm:px-7 sm:text-4xl ${
                i % 2 ? "tc-outline" : "text-white"
              }`}
            >
              {n}
            </span>
            <span className="text-lg text-[#EC4899] sm:text-2xl" aria-hidden="true">
              +
            </span>
          </li>
        ))}
      </ul>
    ))}
  </div>
</section>

{/* ============================================ FILTERS + ROSTER */}
<section className="px-5 py-14 sm:px-12 sm:py-20">
  <div className="mx-auto max-w-[1400px]">
    {/* Filter bar */}
    <div className="flex flex-col gap-4 border-y border-white/15 py-4 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="tablist"
        aria-label="Filter creators by niche"
        className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
        style={{ scrollbarWidth: "none" }}
      >
        {GROUPS.map((g) => {
          const on = group === g;
          return (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setGroup(g)}
              className={`shrink-0 cursor-pointer px-4 py-2 text-xs font-bold uppercase tracking-wider transition sm:text-sm ${
                on
                  ? "bg-[#EC4899] text-black"
                  : "border border-white/25 text-white/80 hover:border-[#EC4899] hover:text-[#EC4899]"
              }`}
            >
              {g}
            </button>
          );
        })}
      </div>

      <label className="relative block w-full lg:w-72">
        <span className="sr-only">Search creators</span>
        <Search
          size={15}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, niche, city"
          className="w-full border border-white/25 bg-transparent py-2.5 pl-10 pr-4 text-sm font-medium text-white outline-none transition placeholder:text-white/40 focus:border-[#EC4899]"
        />
      </label>
    </div>

    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/55" aria-live="polite">
      Showing {visible.length} of {creators.length} creators
    </p>

    {/* Grid */}
    {visible.length > 0 ? (
      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {visible.map((c, i) => {
          const isOpen = openName === c.name;
          const handle = c.handle.replace(/[^a-z0-9._]/gi, "").toLowerCase();
          return (
            <article
              key={c.name}
              className="tc-in group relative aspect-[3/4] overflow-hidden bg-black"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <Duo src={c.image} alt={c.name} name={c.name} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

              <span className="absolute left-3 top-3 bg-black px-2.5 py-1 text-[11px] font-bold text-[#EC4899]">
                {c.followers} followers
              </span>

              {/* default info */}
              <div
                className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2 transition-all duration-300 sm:inset-x-4 sm:bottom-4"
                style={{
                  opacity: isOpen ? 0 : 1,
                  transform: isOpen ? "translateY(8px)" : "none",
                  pointerEvents: isOpen ? "none" : "auto",
                }}
              >
                <div>
                  <h3 className="text-base font-bold leading-tight tracking-tight sm:text-lg">
                    {c.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#EC4899]">
                    {c.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenName(c.name)}
                  aria-label={`Open ${c.name} details`}
                  className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center bg-[#EC4899] text-black transition hover:bg-white sm:h-9 sm:w-9"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* details panel */}
              <div
                className="absolute inset-0 z-10 flex flex-col justify-between bg-[#EC4899] p-4 text-black sm:p-5"
                style={{
                  transform: isOpen ? "translateY(0)" : "translateY(101%)",
                  transition: "transform .5s cubic-bezier(.22,1,.36,1)",
                  pointerEvents: isOpen ? "auto" : "none",
                }}
                aria-hidden={!isOpen}
              >
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider">
                    {c.location}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-black leading-tight tracking-tight sm:text-2xl">
                    {c.name}
                  </h3>
                  <p className="mt-2.5 text-xs font-semibold leading-6 sm:text-sm">
                    {c.bio}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <a
                      href={`https://instagram.com/${handle}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${c.name} on Instagram`}
                      tabIndex={isOpen ? 0 : -1}
                      className="grid h-9 w-9 place-items-center border-2 border-black transition hover:bg-black hover:text-[#EC4899]"
                    >
                      <Instagram size={15} />
                    </a>
                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => onOpenInquiry?.(c.name)}
                      className="inline-flex cursor-pointer items-center gap-1 bg-black px-3 text-xs font-bold text-white transition hover:bg-white hover:text-black"
                    >
                      Collaborate <ArrowUpRight size={13} />
                    </button>
                  </div>
                  <button
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => setOpenName(null)}
                    aria-label={`Close ${c.name} details`}
                    className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center bg-black text-[#EC4899]"
                  >
                    <Minus size={16} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    ) : (
      <div className="mt-8 border border-dashed border-[#EC4899]/50 px-6 py-16 text-center">
        <p className="font-display text-2xl font-black uppercase tracking-tight sm:text-4xl">
          No creators found
        </p>
        <p className="mx-auto mt-2.5 max-w-sm text-sm leading-7 text-white/60">
          Try a different niche or search word, or clear the filters.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 cursor-pointer bg-[#EC4899] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white sm:text-sm"
        >
          Clear filters
        </button>
      </div>
    )}
  </div>
</section>

{/* ===================================================== SPOTLIGHT */}
<section className="bg-[#141414] px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
    <div className="tc-in group relative mx-auto w-full max-w-[360px]">
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-x-3.5 translate-y-3.5 border border-[#EC4899]"
      />
      <div className="relative aspect-[4/5] w-full">
        <Duo src={TOP_CREATOR.image} alt={TOP_CREATOR.name} name={TOP_CREATOR.name} />
      </div>
    </div>

    <div className="tc-in">
      <p className="text-xs font-bold uppercase tracking-widest text-[#EC4899]">
        Most followed on our roster
      </p>
      <h2 className="font-display mt-2 text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
        {TOP_CREATOR.name}
      </h2>
      <p className="mt-2.5 text-sm font-bold sm:text-base">
        {TOP_CREATOR.category}
        <span className="text-white/55"> , {TOP_CREATOR.location}</span>
      </p>

      <p className="mt-6 font-display text-4xl font-black leading-none tracking-tight text-[#EC4899] sm:text-6xl">
        {TOP_CREATOR.followers}
      </p>
      <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-white/60">
        followers
      </p>

      <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
        {TOP_CREATOR.bio}
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onOpenInquiry?.(TOP_CREATOR.name)}
          className="inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white sm:text-sm"
        >
          Collaborate <ArrowUpRight size={15} />
        </button>
        <a
          href={`https://instagram.com/${TOP_CREATOR.handle}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-wider transition hover:border-[#EC4899] hover:text-[#EC4899] sm:text-sm"
        >
          <Instagram size={15} /> Instagram
        </a>
      </div>
    </div>
  </div>
</section>

{/* =================================================== REACH TIERS */}
<section className="px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto max-w-[1400px]">
    <h2 className="tc-in font-display max-w-2xl text-3xl font-black uppercase leading-[1.02] tracking-[-0.03em] sm:text-5xl">
      Pick your reach
      <span className="text-[#EC4899]">.</span>
    </h2>

    <div className="mt-8 grid items-end gap-4 lg:grid-cols-3">
      {tiers.map((t, i) => {
        const featured = i === 1;
        const heights = ["lg:min-h-[280px]", "lg:min-h-[340px]", "lg:min-h-[400px]"];
        return (
          <article
            key={t.title}
            className={`tc-in flex min-h-[240px] flex-col justify-between p-6 sm:p-7 ${heights[i]} ${
              featured ? "bg-[#EC4899] text-black" : "border border-white/20"
            }`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <h3
              className={`text-xs font-bold uppercase tracking-wider ${
                featured ? "text-black/75" : "text-[#EC4899]"
              }`}
            >
              {t.title}
            </h3>
            <div>
              <p className="font-display text-4xl font-black leading-none tracking-tight sm:text-5xl">
                {t.range}
              </p>
              <p
                className={`mt-3 max-w-xs text-xs leading-6 sm:text-sm ${
                  featured ? "text-black/80" : "text-white/70"
                }`}
              >
                {t.text}
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry?.(t.title)}
                className={`mt-5 inline-flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  featured
                    ? "bg-black text-white hover:bg-white hover:text-black"
                    : "bg-[#EC4899] text-black hover:bg-white"
                }`}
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

{/* ========================================== WAYS TO COLLABORATE */}
<section className="border-t border-white/15 px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
    <div className="tc-in lg:sticky lg:top-28 lg:self-start">
      <h2 className="font-display text-3xl font-black uppercase leading-[1.02] tracking-[-0.03em] sm:text-5xl">
        Ways to work together
        <span className="text-[#EC4899]">.</span>
      </h2>
      <p className="mt-4 max-w-sm text-sm leading-7 text-white/65 sm:text-base">
        Pick one format or mix a few. We shape the campaign around your goal.
      </p>
      <button
        type="button"
        onClick={() => onOpenInquiry?.("Creator campaign")}
        className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white sm:text-sm"
      >
        Plan a campaign <ArrowUpRight size={15} />
      </button>
    </div>

    <ul className="border-b border-white/15">
      {formats.map((f, i) => (
        <li key={f.title} className="tc-in" style={{ transitionDelay: `${i * 60}ms` }}>
          <button
            type="button"
            onClick={() => onOpenInquiry?.(f.title)}
            className="tc-row flex w-full cursor-pointer items-start justify-between gap-5 border-t border-white/15 px-1 py-4 text-left sm:px-3 sm:py-5"
          >
            <span>
              <span className="block text-xl font-bold tracking-tight sm:text-2xl">
                {f.title}
              </span>
              <span className="mt-1 block max-w-md text-xs leading-6 opacity-70 sm:text-sm">
                {f.text}
              </span>
            </span>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0" />
          </button>
        </li>
      ))}
    </ul>
  </div>
</section>

{/* ============================================ HOW TO COLLABORATE */}
<section className="bg-[#141414] px-5 py-16 sm:px-12 sm:py-24">
  <div className="mx-auto max-w-[1400px]">
    <h2 className="tc-in font-display max-w-2xl text-3xl font-black uppercase leading-[1.02] tracking-[-0.03em] sm:text-5xl">
      Working with creators is simple
      <span className="text-[#EC4899]">.</span>
    </h2>

    <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-7">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="tc-in border-t-2 border-[#EC4899] pt-4"
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          <span className="font-display text-3xl font-black leading-none tracking-tight text-[#EC4899] sm:text-4xl">
            {i + 1}
          </span>
          <h3 className="mt-3 text-lg font-bold tracking-tight sm:text-xl">{s.title}</h3>
          <p className="mt-2 max-w-xs text-xs leading-6 text-white/65 sm:text-sm">{s.text}</p>
        </li>
      ))}
    </ol>
  </div>
</section>

      {/* ======================================================= CTA */}
   <section className="bg-[#EC4899] px-5 py-16 text-black sm:px-12 sm:py-24">
  <div className="tc-in mx-auto max-w-[1400px]">
    <h2 className="font-display max-w-3xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
      Are you a creator? Join the collective
    </h2>
    <p className="mt-4 max-w-lg text-sm font-semibold leading-7 sm:text-base">
      Get discovered by brands, grow your craft, and work on campaigns that fit your style.
    </p>
    <div className="mt-7 flex flex-wrap gap-3">
      <a
        href={joinHref}
        className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black sm:text-sm"
      >
        Join as a creator <ArrowUpRight size={15} />
      </a>
      <button
        type="button"
        onClick={() => onOpenInquiry?.("Creator campaign")}
        className="inline-flex cursor-pointer items-center gap-2 border-2 border-black px-6 py-3 text-xs font-bold uppercase tracking-wider transition hover:bg-black hover:text-white sm:text-sm"
      >
        Hire a creator
      </button>
    </div>
  </div>
</section>
    </div>
  );
}