import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT — from "Influserv Social Ventures Company Profile",          */
/* section 5: Influserv Experiences                                     */
/* ------------------------------------------------------------------ */

const IMG = "https://influservcollective.com/profile/assets/images";
const heroImages = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
];
const EMAIL = "talent@influservcollective.com"; // TODO: use your projects / business email
const WHATSAPP = "https://wa.me/917025083904";

const HERO_SUB =
  "Brand solutions, creative concepts, and project management. We turn ideas into campaigns, events, and shoots, and see them through to delivery.";

const NICHES = [
  "Fashion shows",
  "Fashion week",
  "Corporate events",
  "Activations",
  "Ad films",
  "Photoshoots",
  "Brand launches",
  "Branded content",
];

const capabilities = [
  {
    title: "Events and fashion",
    text: "Live experiences, from the runway to the brand stage.",
    items: [
      "Fashion shows and fashion events",
      "Fashion week management",
      "Corporate events and brand experiences",
      "On-ground activations",
      "Brand launches and promotional events",
      "Experiential marketing",
    ],
  },
  {
    title: "Advertising and content",
    text: "Visual work made to carry your brand.",
    items: [
      "Advertising campaigns",
      "Ad films",
      "Branded content productions",
      "Fashion, lifestyle, and commercial photoshoots",
    ],
  },
  {
    title: "Creative and production",
    text: "The thinking and planning behind every project.",
    items: [
      "Creative campaign conceptualisation",
      "Proposal development",
      "Creative direction",
      "Production planning and shoot coordination",
    ],
  },
  {
    title: "Talent-led campaigns",
    text: "Faces and voices that make a campaign land.",
    items: [
      "Celebrity-led campaigns",
      "Model-led campaigns",
      "Influencer-led campaigns",
    ],
  },
];

const approach = [
  { title: "Understand the requirement", text: "We identify a brand or business opportunity and understand what you need." },
  { title: "Develop the concept", text: "We create a solution and a creative concept that fits the brief." },
  { title: "Present the proposal", text: "You receive the proposal, scope, and a commercial estimate." },
  { title: "Confirm scope and terms", text: "We negotiate and lock the project scope and terms with you." },
  { title: "Bring the team together", text: "We coordinate the creative, production, event, and talent resources." },
  { title: "Deliver", text: "We manage execution, client communication, and project delivery." },
];

const flow = [
  {
    title: "Influserv Experiences",
    text: "Develops the idea, plans the project, and manages delivery.",
    lead: true,
  },
  {
    title: "Influserv Talent Management",
    text: "Sources creators, models, and artists from the open market.",
    routeKey: "management",
  },
  {
    title: "Influserv Talents",
    text: "Brings in exclusively represented artists where relevant.",
    routeKey: "talents",
  },
  {
    title: "Influserv Social",
    text: "Documents and showcases the finished campaign.",
    routeKey: "social",
  },
];

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form
 * - routes: where the other divisions live on your site
 */
export default function ExperiencesPage({
  onOpenInquiry,
  routes = {
    management: "/talent",
    talents: "/profile",
    social: "https://www.instagram.com/influservcollective/",
  },
}) {
  const pageRef = useRef(null);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".ex-in") ?? [];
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
        .ex-in { opacity: 0; transform: translateY(30px); transition: opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1); }
        .ex-in.is-in { opacity: 1; transform: none; }

        .ex-duo-img { filter: grayscale(1) contrast(1.15); transition: filter .6s ease, transform .9s cubic-bezier(.22,1,.36,1); }
        .ex-duo-tint { mix-blend-mode: multiply; opacity: .92; transition: opacity .6s ease; }
        .ex-duo:hover .ex-duo-img { filter: none; transform: scale(1.05); }
        .ex-duo:hover .ex-duo-tint { opacity: 0; }

        .ex-line { display: block; overflow: hidden; }
        .ex-line > span { display: block; transform: translateY(105%); animation: ex-rise 1s cubic-bezier(.22,1,.36,1) forwards; }
        @keyframes ex-rise { to { transform: none; } }

        .ex-marquee { display: flex; width: max-content; animation: ex-marquee 40s linear infinite; }
        .ex-marquee:hover { animation-play-state: paused; }
        @keyframes ex-marquee { to { transform: translateX(-50%); } }
        .ex-outline { -webkit-text-stroke: 1.5px rgb(255 255 255 / 45%); color: transparent; }

        .ex-cap { transition: background-color .4s ease, color .4s ease, border-color .4s ease; }
        .ex-cap:hover { background-color: #ec4899; color: #000; border-color: #ec4899; }
        .ex-cap:hover .ex-cap-muted { color: rgb(0 0 0 / 75%); }
        .ex-cap:hover .ex-cap-dot { background-color: #000; }

        @media (prefers-reduced-motion: reduce) {
          .ex-in { opacity: 1; transform: none; transition: none; }
          .ex-line > span { transform: none; animation: none; }
          .ex-marquee { animation: none; flex-wrap: wrap; width: auto; }
          .ex-duo-img, .ex-duo-tint, .ex-cap { transition: none; }
        }
      `}</style>

      {/* ============================================================ HERO */}
      <section className="px-5 pt-32 sm:px-12 sm:pt-44">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold text-[#EC4899]">Influserv Experiences</p>
          <h1 className="mt-4 font-display text-[15vw] font-black uppercase leading-[0.88] tracking-[-0.05em] sm:text-[10vw] lg:text-[9rem]">
            <span className="ex-line">
              <span>We build</span>
            </span>
            <span className="ex-line">
              <span className="text-[#EC4899]" style={{ animationDelay: "120ms" }}>
                brand experiences.
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <p className="max-w-lg text-base leading-8 text-white/65 sm:text-lg">
              {HERO_SUB}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenInquiry?.("Experience project")}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
              >
                Start a project <ArrowUpRight size={16} />
              </button>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 border border-white/30 px-7 py-4 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
              >
                <Mail size={16} /> Email us
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl grid-cols-3 gap-2 sm:mt-20 sm:gap-3">
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`ex-in ex-duo relative aspect-[3/4] overflow-hidden bg-black sm:aspect-[4/5] ${
                i === 1 ? "sm:mt-10" : ""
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
                    className="ex-duo-img h-full w-full object-cover"
                  />
                  <span className="ex-duo-tint pointer-events-none absolute inset-0 bg-[#EC4899]" />
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ TICKER */}
      <section
        className="mt-20 overflow-hidden border-y border-white/15 py-5 sm:mt-28 sm:py-7"
        aria-label="What we create"
      >
        <div className="ex-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {NICHES.map((n, i) => (
                <li key={`${copy}-${n}`} className="flex shrink-0 items-center">
                  <span
                    className={`whitespace-nowrap px-5 font-display text-4xl font-black uppercase tracking-[-0.03em] sm:px-8 sm:text-6xl ${
                      i % 2 ? "ex-outline" : "text-white"
                    }`}
                  >
                    {n}
                  </span>
                  <span className="text-2xl text-[#EC4899] sm:text-4xl" aria-hidden="true">
                    +
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ============================================================ CAPABILITIES */}
      <section className="px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-7xl">
          <h2 className="ex-in max-w-3xl font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            What we create
            <span className="text-[#EC4899]">.</span>
          </h2>
          <p className="ex-in mt-5 max-w-xl text-base leading-8 text-white/65">
            Events, fashion, advertising, and creative solutions, planned and managed
            by one team.
          </p>

          <div className="mt-14 grid gap-3 sm:gap-4 md:grid-cols-2">
            {capabilities.map((c, i) => (
              <article
                key={c.title}
                className="ex-in ex-cap flex flex-col justify-between border border-white/20 p-7 sm:p-10"
                style={{ transitionDelay: `${(i % 2) * 90}ms` }}
              >
                <div>
                  <h3 className="font-display text-3xl font-black uppercase leading-[1] tracking-[-0.03em] sm:text-4xl">
                    {c.title}
                  </h3>
                  <p className="ex-cap-muted mt-3 max-w-sm text-sm leading-7 text-white/60">
                    {c.text}
                  </p>
                </div>
                <ul className="mt-8 space-y-3">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-bold sm:text-base">
                      <span
                        className="ex-cap-dot mt-2 h-2 w-2 shrink-0 bg-[#EC4899]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ APPROACH */}
      <section className="bg-[#141414] px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="ex-in lg:sticky lg:top-32 lg:self-start">
            <h2 className="font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              How a project runs
              <span className="text-[#EC4899]">.</span>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-8 text-white/65">
              A clear path from the first conversation to the final delivery.
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Experience project")}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              Start a project <ArrowUpRight size={16} />
            </button>
          </div>

          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-[2px] bg-[#EC4899]/40"
            />
            {approach.map((s, i) => (
              <li
                key={s.title}
                className="ex-in relative flex gap-6 pb-10 last:pb-0 sm:gap-8 sm:pb-14"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center bg-[#EC4899] text-sm font-black text-black">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-black tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-white/65 sm:text-base">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================================ ECOSYSTEM */}
      <section className="px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-7xl">
          <h2 className="ex-in max-w-3xl font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Backed by the Influserv ecosystem
            <span className="text-[#EC4899]">.</span>
          </h2>
          <p className="ex-in mt-5 max-w-xl text-base leading-8 text-white/65">
            A campaign from Influserv Experiences can draw on our other divisions, each
            with its own role.
          </p>

          <ol className="mt-14 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
            {flow.map((f, i) => {
              const href = f.routeKey ? routes[f.routeKey] : null;
              const body = (
                <>
                  <span
                    className={`font-display text-5xl font-black leading-none tracking-[-0.05em] ${
                      f.lead ? "text-black" : "text-[#EC4899]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="mt-10">
                    <h3 className="text-xl font-black leading-tight tracking-tight sm:text-2xl">
                      {f.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-7 ${
                        f.lead ? "text-black/80" : "text-white/65"
                      }`}
                    >
                      {f.text}
                    </p>
                    {href && (
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#EC4899]">
                        Learn more <ArrowUpRight size={14} />
                      </span>
                    )}
                  </div>
                </>
              );
              const cls = `ex-in flex min-h-[300px] flex-col justify-between p-7 ${
                f.lead ? "bg-[#EC4899] text-black" : "border border-white/20"
              }`;
              return (
                <li key={f.title} style={{ transitionDelay: `${i * 90}ms` }} className="contents">
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className={`${cls} transition hover:border-[#EC4899]`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ============================================================ CTA */}
      <section className="bg-[#EC4899] px-5 py-24 text-black sm:px-12 sm:py-40">
        <div className="ex-in mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-display text-5xl font-black uppercase leading-[0.92] tracking-[-0.05em] sm:text-8xl">
            Got a brief or an idea?
          </h2>
          <p className="mt-6 max-w-lg text-base font-semibold leading-8 sm:text-lg">
            Tell us what you want to achieve. We will come back with a concept, a
            scope, and a commercial estimate.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Experience project")}
              className="inline-flex cursor-pointer items-center gap-2 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-black"
            >
              Start a project <ArrowUpRight size={16} />
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 border-2 border-black px-8 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              <Mail size={16} /> Email
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-black px-8 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}