import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT — "Influserv Talent Academy" section of the company profile  */
/* (no fees, durations, or dates are invented)                          */
/* ------------------------------------------------------------------ */

const IMG = "https://influservcollective.com/profile/assets/images";
const heroImages = [
  `${IMG}/swarna.jpg`,
  `${IMG}/Crafted%20in%20soft%20pastels%20with%20flora.jpg`,
  `${IMG}/High.jpg`,
];

const EMAIL = "talent@influservcollective.com"; // TODO: use your academy email
const WHATSAPP = "https://wa.me/917025083904";

const tracks = [
  {
    title: "Runway and pageants",
    items: [
      "Runway modelling and ramp-walk techniques",
      "Fashion choreography",
      "Beauty pageant preparation",
      "Grooming and stage presentation",
    ],
  },
  {
    title: "Acting and camera",
    items: ["Acting", "Expression", "Camera presence"],
  },
  {
    title: "Beauty and creative craft",
    items: ["Hair styling and makeup artistry", "Photography and creative training"],
  },
  {
    title: "Personal growth",
    items: [
      "Personality development",
      "Confidence and communication",
      "Professional etiquette",
    ],
  },
  {
    title: "Career readiness",
    items: [
      "Portfolio development",
      "Test shoots and Polaroid sessions",
      "Audition preparation",
      "Industry mentorship and career guidance",
    ],
  },
];

const formats = [
  { title: "Structured programmes", text: "Planned courses built around a clear skill path." },
  { title: "Workshops", text: "Hands-on sessions focused on one skill at a time." },
  { title: "Masterclasses", text: "Deep dives led by experienced professionals." },
  { title: "Industry-led sessions", text: "Practical demonstrations from people working in the field." },
];

const journey = [
  { title: "Train and groom", text: "Build practical skills in presentation, performance, and creative work." },
  { title: "Build your portfolio", text: "Develop your portfolio through test shoots and Polaroid sessions." },
  { title: "Get mentored", text: "Prepare for auditions with industry mentorship and career guidance." },
  { title: "Explore opportunities", text: "Where suitable, you may be introduced to Influserv’s talent divisions." },
];

const audience = [
  "Fashion",
  "Modelling",
  "Pageants",
  "Entertainment",
  "Media",
  "Creative industries",
];

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form
 * - routes: where the talent divisions live on your site
 */
export default function AcademyPage({
  onOpenInquiry,
  routes = { talents: "/profile", management: "/talent" },
}) {
  const pageRef = useRef(null);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".as-in") ?? [];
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

  const skins = [
    "bg-[#EC4899] text-black",
    "bg-[#1A1A1A] text-white border border-white/10",
    "bg-white text-black",
    "bg-[#1A1A1A] text-white border border-white/10",
    "bg-[#EC4899] text-black",
  ];

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#0A0A0A] text-white"
    >
      <style>{`
        .as-in { opacity: 0; transform: translateY(28px); transition: opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1); }
        .as-in.is-in { opacity: 1; transform: none; }

        .as-duo-img { filter: grayscale(1) contrast(1.15); transition: filter .6s ease, transform .9s cubic-bezier(.22,1,.36,1); }
        .as-duo-tint { mix-blend-mode: multiply; opacity: .92; transition: opacity .6s ease; }
        .as-duo:hover .as-duo-img { filter: none; transform: scale(1.06); }
        .as-duo:hover .as-duo-tint { opacity: 0; }

        .as-pop { animation: as-pop 1s cubic-bezier(.22,1,.36,1) both; transform-origin: bottom; }
        @keyframes as-pop { from { opacity: 0; transform: translateY(48px) scale(.95); } to { opacity: 1; transform: none; } }

        .as-fade { animation: as-fade .9s cubic-bezier(.22,1,.36,1) both; }
        @keyframes as-fade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }

        .as-tile { transition: transform .45s cubic-bezier(.34,1.4,.64,1), background-color .3s ease, color .3s ease; }
        @media (hover: hover) {
          .as-tile:hover { transform: translateY(-8px) rotate(-1deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .as-in { opacity: 1; transform: none; transition: none; }
          .as-pop, .as-fade { animation: none; }
          .as-duo-img, .as-duo-tint, .as-tile { transition: none; }
        }
      `}</style>

      {/* ============================================================ HERO (centered) */}
      <section className="relative overflow-hidden px-4 pb-0 pt-24 text-center sm:px-10 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-20 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-[#EC4899]/25 blur-[110px] sm:h-[34rem] sm:w-[34rem] sm:blur-[130px]"
        />
        <div className="mx-auto max-w-[1400px]">
          <p className="as-fade inline-block rounded-full border border-[#EC4899]/60 px-4 py-1.5 text-xs font-semibold text-[#EC4899] sm:px-5 sm:py-2 sm:text-sm">
            Influserv Talent Academy
          </p>
          <h1
            className="as-fade mx-auto mt-5 max-w-5xl font-display text-4xl font-black leading-[0.98] tracking-[-0.035em] sm:mt-6 sm:text-6xl lg:text-8xl"
            style={{ animationDelay: "100ms" }}
          >
            Where talent gets ready for the spotlight.
          </h1>
          <p
            className="as-fade mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            Practical training, grooming, and professional preparation for fashion,
            modelling, pageants, entertainment, media, and the creative industries.
          </p>
          <div
            className="as-fade mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: "300ms" }}
          >
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Academy enquiry")}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white sm:w-auto sm:px-8 sm:py-4"
            >
              Enquire about programmes <ArrowUpRight size={16} />
            </button>
            <a
              href="#tracks"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899] sm:w-auto sm:px-8 sm:py-4"
            >
              See what you will learn
            </a>
          </div>
        </div>

        {/* capsule photos */}
        <div className="mx-auto mt-12 flex max-w-[1400px] items-end justify-center gap-2.5 sm:mt-20 sm:gap-5">
          {heroImages.map((src, i) => {
            const heights = ["h-44 sm:h-72 lg:h-80", "h-56 sm:h-96 lg:h-[26rem]", "h-36 sm:h-60 lg:h-64"];
            return (
              <div
                key={src}
                className={`as-pop as-duo relative min-w-0 flex-1 max-w-[14rem] overflow-hidden rounded-t-[999px] bg-black ${heights[i]}`}
                style={{ animationDelay: `${400 + i * 130}ms` }}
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
                      className="as-duo-img h-full w-full object-cover"
                    />
                    <span className="as-duo-tint pointer-events-none absolute inset-0 bg-[#EC4899]" />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ STATEMENT */}
      <section className="bg-[#EC4899] px-4 py-16 text-black sm:px-10 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px]">
          <p className="as-in mx-auto max-w-5xl text-center font-display text-2xl font-black leading-[1.18] tracking-[-0.025em] sm:text-4xl lg:text-6xl">
            Built for the talent industry. Centred on presentation, performance,
            creative skills, and professional readiness. Not a digital marketing
            centre.
          </p>
          <p className="as-in mx-auto mt-6 max-w-xl text-center text-sm font-semibold leading-7 sm:mt-8 sm:text-base sm:leading-8 lg:text-lg">
            Our goal is to identify, train, groom, and prepare aspiring talent for
            opportunities across entertainment and the creative industries.
          </p>
        </div>
      </section>

      {/* ============================================================ STACKING TRACKS */}
      <section id="tracks" className="px-4 pb-12 pt-16 sm:px-10 sm:pb-16 sm:pt-28 lg:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="as-in max-w-3xl font-display text-3xl font-black leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            What you will learn<span className="text-[#EC4899]">.</span>
          </h2>

          <div className="mt-10 sm:mt-14">
            {tracks.map((t, i) => (
              <article
                key={t.title}
                className={`sticky mb-5 flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-[0_-12px_40px_rgba(0,0,0,0.35)] sm:mb-6 sm:min-h-[380px] sm:rounded-[36px] sm:p-10 lg:p-12 ${skins[i]}`}
                style={{ top: `${72 + i * 14}px` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 font-display text-2xl font-black leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-6xl">
                    {t.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-display text-4xl font-black leading-none tracking-[-0.05em] opacity-30 sm:text-7xl lg:text-9xl"
                  >
                    {i + 1}
                  </span>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10">
                  {t.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-current/40 px-3.5 py-2 text-xs font-bold sm:px-4 sm:py-2.5 sm:text-sm lg:text-base"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ FORMATS */}
      <section className="px-4 py-16 sm:px-10 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="as-in max-w-3xl font-display text-3xl font-black leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Learn the way that suits the skill
            <span className="text-[#EC4899]">.</span>
          </h2>

          <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
            {formats.map((f, i) => (
              <article
                key={f.title}
                className={`as-in as-tile flex min-h-[190px] flex-col justify-between rounded-3xl p-6 sm:min-h-[220px] sm:p-9 ${
                  i % 3 === 0
                    ? "bg-[#EC4899] text-black"
                    : "border border-white/20"
                }`}
                style={{ transitionDelay: `${(i % 2) * 90}ms` }}
              >
                <h3 className="font-display text-2xl font-black leading-[1.05] tracking-[-0.025em] sm:text-3xl lg:text-4xl">
                  {f.title}
                </h3>
                <p
                  className={`mt-5 max-w-xs text-sm leading-7 ${
                    i % 3 === 0 ? "text-black/80" : "text-white/65"
                  }`}
                >
                  {f.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ JOURNEY */}
      <section className="bg-[#141414] px-4 py-16 sm:px-10 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="as-in text-center font-display text-3xl font-black leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Your journey<span className="text-[#EC4899]">.</span>
          </h2>

          <ol className="relative mt-12 grid gap-8 sm:mt-16 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-6 hidden border-t-2 border-dashed border-[#EC4899]/50 md:block"
            />
            {journey.map((j, i) => (
              <li
                key={j.title}
                className="as-in relative text-center"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="relative z-10 mx-auto grid h-11 w-11 place-items-center rounded-full bg-[#EC4899] text-base font-black text-black sm:h-12 sm:w-12 sm:text-lg">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-black tracking-tight sm:mt-5 sm:text-xl lg:text-2xl">
                  {j.title}
                </h3>
                <p className="mx-auto mt-2.5 max-w-[18rem] text-sm leading-7 text-white/65 sm:mt-3 sm:max-w-[16rem]">
                  {j.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================================ WHO + GOOD TO KNOW */}
      <section className="px-4 py-16 sm:px-10 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-5 lg:grid-cols-2">
          <div className="as-in rounded-3xl border border-white/20 p-6 sm:rounded-[36px] sm:p-10 lg:p-12">
            <h2 className="font-display text-2xl font-black leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Who it is for
            </h2>
            <p className="mt-3.5 max-w-sm text-sm leading-7 text-white/65 sm:mt-4 sm:text-base sm:leading-8">
              Aspiring and developing talent who want a career in:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {audience.map((a) => (
                <li
                  key={a}
                  className="rounded-full bg-[#EC4899] px-3.5 py-2 text-xs font-bold text-black sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="as-in rounded-3xl bg-white p-6 text-black sm:rounded-[36px] sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EC4899] sm:text-sm">
              Good to know
            </p>
            <h2 className="mt-2 font-display text-2xl font-black leading-[1.05] tracking-[-0.03em] sm:text-3xl lg:text-4xl">
              Training is separate from representation
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/70 sm:mt-5 sm:text-base sm:leading-8">
              Completing a course does not automatically create an exclusive
              representation agreement, and it does not guarantee bookings. Where
              appropriate, and subject to suitability, consent, and separate
              selection or representation terms, participants may be introduced to
              opportunities through our talent divisions.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-2">
              <a
                href={routes.talents}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-[#EC4899] hover:text-black"
              >
                Influserv Talents <ArrowUpRight size={14} />
              </a>
              <a
                href={routes.management}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/30 px-5 py-3 text-sm font-bold transition hover:bg-black hover:text-white"
              >
                Talent Management <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ CTA */}
      <section className="px-4 pb-8 sm:px-10 sm:pb-12">
        <div className="as-in mx-auto max-w-[1400px] rounded-3xl bg-[#EC4899] px-5 py-14 text-center text-black sm:rounded-[48px] sm:px-10 sm:py-24 lg:py-32">
          <h2 className="mx-auto max-w-4xl font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
            Ready to begin?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm font-semibold leading-7 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            Ask us about programmes, workshops, and masterclasses at the Academy.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Academy enquiry")}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-black sm:w-auto sm:px-8 sm:py-4"
            >
              Enquire now <ArrowUpRight size={16} />
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-black px-6 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white sm:w-auto sm:px-8"
            >
              <Mail size={16} /> Email
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-black px-6 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white sm:w-auto sm:px-8"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}