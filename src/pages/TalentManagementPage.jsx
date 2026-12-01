import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT — taken from "Influserv Social Ventures Company Profile"     */
/* (Influserv Talent Management = open-market casting & booking)        */
/* ------------------------------------------------------------------ */

const IMG = "https://influservcollective.com/profile/assets/images";
const heroImages = [
  `${IMG}/swarna.jpg`,
  `${IMG}/Crafted%20in%20soft%20pastels%20with%20flora.jpg`,
  `${IMG}/High.jpg`,
];

const TALENT_EMAIL = "talent@influservcollective.com";
const WHATSAPP = "https://wa.me/917025083904";

const HERO_SUB =
  "All-India casting, talent sourcing, and bookings for brands, advertising agencies, production houses, and event organisers.";

const clients = [
  { title: "Brands", text: "Campaign faces, creators, and celebrities for launches and advertising." },
  { title: "Advertising agencies", text: "Requirement-based shortlists that match the creative brief." },
  { title: "Production houses", text: "Models, actors, and artists for films, ads, and shoots." },
  { title: "Event organisers", text: "Talent and artists for shows, launches, and live events." },
];

const activities = [
  "All-India casting, talent sourcing, and shortlist development",
  "Model, actor, influencer, artist, and creative-professional bookings",
  "Freelancer and non-exclusive talent bookings",
  "Talent solutions for brand campaigns, advertising, productions, and events",
  "Talent database management and requirement-based shortlisting",
  "Client requirement analysis, talent matching, and availability coordination",
  "Commercial negotiations, booking coordination, and assignment fulfilment",
  "Celebrity and artist sourcing",
  "Brand pitching and business development for talent and influencer solutions",
];

const process = [
  { title: "Share your brief", text: "Send us your project or casting requirement." },
  { title: "We read the brief", text: "Our team analyses what the project actually needs." },
  { title: "We source talent", text: "We search our existing network and the open market." },
  { title: "You see the options", text: "We present relevant talent along with availability." },
  { title: "We negotiate and book", text: "Commercials and bookings are coordinated for you." },
  { title: "We support delivery", text: "We stay involved until the assignment is fulfilled." },
];

const sourced = [
  "Models",
  "Actors",
  "Influencers",
  "Artists",
  "Creative professionals",
  "Freelancers",
  "Celebrities",
];

const compare = [
  {
    area: "Primary role",
    talents: "Exclusive representation",
    management: "Open-market sourcing and booking",
    academy: "Training and development",
  },
  {
    area: "Works with",
    talents: "Exclusively signed talent",
    management: "Freelancers, independent and non-exclusive talent",
    academy: "Aspiring and developing talent",
  },
  {
    area: "Relationship",
    talents: "Long-term management agreement",
    management: "Assignment- or booking-based",
    academy: "Course, programme, or workshop-based",
  },
  {
    area: "Main outcome",
    talents: "Career growth and commercial representation",
    management: "Fulfilment of client talent requirements",
    academy: "Skills, grooming, and professional readiness",
  },
];

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form
 * - routes: where the other divisions live on your site
 * - socialHref: where campaign work is showcased (Influserv Social)
 */
export default function TalentManagementPage({
  onOpenInquiry,
  routes = { talents: "/profile", academy: "/academy" },
  socialHref = "https://www.instagram.com/influservcollective/",
}) {
  const pageRef = useRef(null);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".tm-in") ?? [];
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#0A0A0A] text-white"
    >
      <style>{`
        .tm-in { opacity: 0; transform: translateY(22px); transition: opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1); }
        .tm-in.is-in { opacity: 1; transform: none; }

        .tm-duo-img { filter: grayscale(1) contrast(1.15); transition: filter .6s ease, transform .9s cubic-bezier(.22,1,.36,1); }
        .tm-duo-tint { mix-blend-mode: multiply; opacity: .92; transition: opacity .6s ease; }
        .tm-duo:hover .tm-duo-img { filter: none; transform: scale(1.05); }
        .tm-duo:hover .tm-duo-tint { opacity: 0; }

        .tm-line { display: block; overflow: hidden; }
        .tm-line > span { display: block; transform: translateY(105%); animation: tm-rise 1s cubic-bezier(.22,1,.36,1) forwards; }
        @keyframes tm-rise { to { transform: none; } }

        .tm-marquee { display: flex; width: max-content; animation: tm-marquee 36s linear infinite; }
        .tm-marquee:hover { animation-play-state: paused; }
        @keyframes tm-marquee { to { transform: translateX(-50%); } }

        @media (prefers-reduced-motion: reduce) {
          .tm-in { opacity: 1; transform: none; transition: none; }
          .tm-line > span { transform: none; animation: none; }
          .tm-marquee { animation: none; flex-wrap: wrap; width: auto; }
          .tm-duo-img, .tm-duo-tint { transition: none; }
        }
      `}</style>

      {/* ============================================================ HERO */}
      <section className="px-5 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#EC4899]">
            Influserv Talent Management
          </p>
          <h1 className="mt-3 font-display text-3xl font-black uppercase leading-[0.96] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            <span className="tm-line">
              <span>The right</span>
            </span>
            <span className="tm-line">
              <span className="text-[#EC4899]" style={{ animationDelay: "120ms" }}>
                talent, booked.
              </span>
            </span>
          </h1>

          <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <p className="max-w-lg text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              {HERO_SUB}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenInquiry?.("Talent requirement")}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-5 py-3 text-xs font-bold text-black transition hover:bg-white sm:px-6"
              >
                Share your requirement <ArrowUpRight size={14} />
              </button>
              <a
                href={`mailto:${TALENT_EMAIL}`}
                className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-xs font-bold transition hover:border-[#EC4899] hover:text-[#EC4899] sm:px-6"
              >
                <Mail size={14} /> Email us
              </a>
            </div>
          </div>
        </div>

        {/* duotone strip */}
        <div className="mx-auto mt-10 grid max-w-[1400px] grid-cols-3 gap-2 sm:mt-14 sm:gap-3">
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`tm-in tm-duo relative aspect-[3/4] overflow-hidden bg-black sm:aspect-[4/5] ${
                i === 1 ? "sm:mt-8" : ""
              }`}
            >
              {failed[src] ? (
                <div className="absolute inset-0 bg-[#EC4899]" />
              ) : (
                <>
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    onError={() => setFailed((f) => ({ ...f, [src]: true }))}
                    className="tm-duo-img h-full w-full object-cover"
                  />
                  <span className="tm-duo-tint pointer-events-none absolute inset-0 bg-[#EC4899]" />
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================== WHO WE SOURCE */}
      <section
        className="mt-16 overflow-hidden bg-[#EC4899] py-3.5 text-black sm:mt-20 sm:py-4"
        aria-label="Talent we source"
      >
        <div className="tm-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {sourced.map((s) => (
                <li key={`${copy}-${s}`} className="flex shrink-0 items-center">
                  <span className="whitespace-nowrap px-5 font-display text-xl font-black uppercase tracking-[-0.02em] sm:px-7 sm:text-3xl">
                    {s}
                  </span>
                  <span className="text-base sm:text-xl" aria-hidden="true">
                    +
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ====================================================== WHO WE WORK WITH */}
      <section className="px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tm-in max-w-2xl font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">
            Built for teams that need talent fast
            <span className="text-[#EC4899]">.</span>
          </h2>
          <p className="tm-in mt-3 max-w-xl text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
            Not limited to signed artists. We work with freelancers, independent
            professionals, and talent from the wider market, across India and, where
            required, other markets.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c, i) => (
              <article
                key={c.title}
                className="tm-in border-t-2 border-[#EC4899] pt-4"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h3 className="text-sm font-bold tracking-tight sm:text-base">{c.title}</h3>
                <p className="mt-2 text-xs leading-6 text-white/65">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================== WHAT WE HANDLE */}
      <section className="bg-[#141414] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="tm-in lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">
              What we handle
              <span className="text-[#EC4899]">.</span>
            </h2>
            <p className="mt-3 max-w-sm text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              From the first brief to the final booking, one team manages sourcing,
              negotiation, and coordination.
            </p>
          </div>

          <ul className="border-b border-white/15">
            {activities.map((a, i) => (
              <li
                key={a}
                className="tm-in flex items-start gap-4 border-t border-white/15 py-3.5 sm:gap-5 sm:py-4"
                style={{ transitionDelay: `${(i % 5) * 50}ms` }}
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 bg-[#EC4899]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold leading-snug tracking-tight sm:text-base">
                  {a}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================================================== PROCESS */}
      <section className="px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tm-in max-w-2xl font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">
            From brief to booking
            <span className="text-[#EC4899]">.</span>
          </h2>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <li
                key={p.title}
                className="tm-in border-t-2 border-[#EC4899] pt-4"
                style={{ transitionDelay: `${(i % 3) * 90}ms` }}
              >
                <span className="font-display text-xl font-black leading-none text-[#EC4899] sm:text-2xl">
                  0{i + 1}
                </span>
                <h3 className="mt-2.5 text-sm font-bold tracking-tight sm:text-base">{p.title}</h3>
                <p className="mt-1.5 max-w-xs text-xs leading-6 text-white/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ====================================================== COMPARE */}
      <section className="border-t border-white/15 px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tm-in max-w-2xl font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">
            Which Influserv team do you need
            <span className="text-[#EC4899]">?</span>
          </h2>
          <p className="tm-in mt-3 max-w-xl text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
            Our talent divisions have different roles. Here is how they differ.
          </p>

          <div className="tm-in mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr>
                  <th className="w-36 border-b border-white/20 p-3" />
                  <th className="border-b border-white/20 p-3 text-xs font-bold text-white/60 sm:text-sm">
                    Influserv Talents
                  </th>
                  <th className="border-b border-[#EC4899] bg-[#EC4899] p-3 text-xs font-black text-black sm:text-sm">
                    Influserv Talent Management
                  </th>
                  <th className="border-b border-white/20 p-3 text-xs font-bold text-white/60 sm:text-sm">
                    Influserv Talent Academy
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.area}>
                    <th className="border-b border-white/15 p-3 text-xs font-bold text-[#EC4899] sm:text-sm">
                      {r.area}
                    </th>
                    <td className="border-b border-white/15 p-3 text-xs leading-6 text-white/70 sm:text-sm">
                      {r.talents}
                    </td>
                    <td className="border-b border-[#EC4899]/40 bg-[#EC4899]/10 p-3 text-xs font-semibold leading-6 sm:text-sm">
                      {r.management}
                    </td>
                    <td className="border-b border-white/15 p-3 text-xs leading-6 text-white/70 sm:text-sm">
                      {r.academy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tm-in mt-7 flex flex-wrap gap-3">
            <a
              href={routes.talents}
              className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-xs font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
            >
              Explore Influserv Talents <ArrowUpRight size={14} />
            </a>
            <a
              href={routes.academy}
              className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-xs font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
            >
              Explore Talent Academy <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================== PITCHING + PORTFOLIO */}
      <section className="bg-[#141414] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-2 lg:gap-12">
          <article className="tm-in border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0 lg:pr-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EC4899]">
              Brand pitching
            </p>
            <h2 className="mt-2 font-display text-xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl">
              Talent-led ideas for your brand
            </h2>
            <p className="mt-3 max-w-md text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              Influserv Talent Management also supports business development and
              pitching for talent-led and influencer solutions, so your brand can
              start with an idea, not only a casting call.
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Brand pitch")}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-5 py-3 text-xs font-bold text-black transition hover:bg-white"
            >
              Talk to our team <ArrowUpRight size={14} />
            </button>
          </article>

          <article className="tm-in border-t border-white/15 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EC4899]">
              Our work
            </p>
            <h2 className="mt-2 font-display text-xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-3xl">
              See completed campaigns
            </h2>
            <p className="mt-3 max-w-md text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              Campaign work, creator collaborations, and completed activations are
              showcased through Influserv Social, our main portfolio destination.
            </p>
            <a
              href={socialHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-xs font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
            >
              View on Influserv Social <ArrowUpRight size={14} />
            </a>
          </article>
        </div>
      </section>

      {/* ====================================================== CTA */}
      <section className="bg-[#EC4899] px-5 py-16 text-black sm:px-10 sm:py-20">
        <div className="tm-in mx-auto max-w-[1400px]">
          <h2 className="max-w-3xl font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Tell us who you need
          </h2>
          <p className="mt-3 max-w-lg text-xs font-semibold leading-6 sm:text-sm sm:leading-7">
            Share your brief, dates, and budget. We will come back with relevant talent options.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Talent requirement")}
              className="inline-flex cursor-pointer items-center gap-2 bg-black px-5 py-3 text-xs font-bold text-white transition hover:bg-white hover:text-black"
            >
              Share your requirement <ArrowUpRight size={14} />
            </button>
            <a
              href={`mailto:${TALENT_EMAIL}`}
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-2.5 text-xs font-bold transition hover:bg-black hover:text-white"
            >
              <Mail size={14} /> Email
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-2.5 text-xs font-bold transition hover:bg-black hover:text-white"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}