import { useEffect, useRef } from "react";
import { ArrowUpRight, Instagram, Facebook, Youtube, Mail } from "lucide-react";

/* ------------------------------------------------------------------ */
/* CONTENT — "Influserv Social Ventures Company Profile", section 1:    */
/* Influserv Social. No follower counts or campaign results are made up.*/
/* ------------------------------------------------------------------ */

const EMAIL = "hello@influservcollective.com"; // TODO: your real email

const TICKER = [
  "Breaking news",
  "Live updates",
  "India & world",
  "Entertainment",
  "Fashion",
  "Lifestyle",
  "Business",
  "Tech",
  "Trending",
];

const coverage = [
  { title: "Breaking news & live updates", text: "Real-time updates as stories break." },
  { title: "India & international", text: "National and global stories for a wide audience." },
  { title: "Entertainment & fashion", text: "Screen, style, and cultural highlights." },
  { title: "Lifestyle", text: "Everyday trends and conversations." },
  { title: "Business & tech", text: "Updates across business, startups, and technology." },
  { title: "Trending topics", text: "What is driving attention right now." },
];

const formats = [
  "Digital content production",
  "Reels",
  "Short-form video",
  "Publishing",
];

const showcase = [
  "Influencer campaign work",
  "Creator collaborations",
  "Brand partnerships",
  "Completed activations",
];

/**
 * Props
 * - onOpenInquiry(label): opens your inquiry form
 * - channels: your Influserv Social profile links. Leave a link out (or null)
 *   and that platform button is hidden.
 * - campaigns: optional list of real campaigns to show in the portfolio
 *   section, e.g. [{ brand, title, text, image, href }]. If empty, the page
 *   shows a "see it on our channels" block instead.
 * - routes: where the other divisions live on your site
 */
export default function SocialPage({
  onOpenInquiry,
  channels = {
    instagram: "https://www.instagram.com/influservcollective/",
    facebook: null, // TODO: add your Facebook page link
    youtube: null, // TODO: add your YouTube channel link
  },
  campaigns = [],
  routes = { management: "/talent-management", experiences: "/experiences" },
}) {
  const pageRef = useRef(null);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const items = pageRef.current?.querySelectorAll(".so-in") ?? [];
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

  const platforms = [
    { key: "instagram", label: "Instagram", Icon: Instagram, href: channels.instagram },
    { key: "facebook", label: "Facebook", Icon: Facebook, href: channels.facebook },
    { key: "youtube", label: "YouTube", Icon: Youtube, href: channels.youtube },
  ].filter((p) => p.href);

  return (
    <div
      ref={pageRef}
      className="relative isolate w-full overflow-x-clip bg-[#0A0A0A] text-white"
    >
      <style>{`
        .so-in { opacity: 0; transform: translateY(30px); transition: opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1); }
        .so-in.is-in { opacity: 1; transform: none; }

        .so-line { display: block; overflow: hidden; }
        .so-line > span { display: block; transform: translateY(105%); animation: so-rise 1s cubic-bezier(.22,1,.36,1) forwards; }
        @keyframes so-rise { to { transform: none; } }

        .so-live { animation: so-live 1.6s ease-in-out infinite; }
        @keyframes so-live { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }

        .so-marquee { display: flex; width: max-content; animation: so-marquee 32s linear infinite; }
        .so-marquee:hover { animation-play-state: paused; }
        @keyframes so-marquee { to { transform: translateX(-50%); } }

        .so-tile { transition: background-color .35s ease, color .35s ease, border-color .35s ease; }
        .so-tile:hover { background-color: #ec4899; color: #000; border-color: #ec4899; }
        .so-tile:hover .so-muted { color: rgb(0 0 0 / 75%); }

        @media (prefers-reduced-motion: reduce) {
          .so-in { opacity: 1; transform: none; transition: none; }
          .so-line > span { transform: none; animation: none; }
          .so-live { animation: none; }
          .so-marquee { animation: none; flex-wrap: wrap; width: auto; }
          .so-tile { transition: none; }
        }
      `}</style>
{/* ============================================================ HERO */}
      <section className="flex min-h-[calc(100dvh-5rem)] flex-col justify-between px-5 pb-10 pt-8 sm:px-10 sm:pb-12 sm:pt-12">
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/15 pb-3 text-xs font-semibold sm:text-sm">
            <span className="flex items-center gap-2 text-[#EC4899]">
              <span className="so-live h-2 w-2 rounded-full bg-[#EC4899]" aria-hidden="true" />
              Influserv Social
            </span>
          </div>

          <div className="my-auto py-8">
            <h1 className="font-display text-[11vw] font-black uppercase leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              <span className="so-line">
                <span>News, culture</span>
              </span>
              <span className="so-line">
                <span className="text-[#EC4899]" style={{ animationDelay: "120ms" }}>
                  and campaigns.
                </span>
              </span>
            </h1>

            <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <p className="max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                Digital content and news across Instagram, Facebook, and YouTube.
                Updates, live stories, and culture from India and beyond.
              </p>

              <div className="flex flex-wrap gap-3">
                {platforms.map(({ key, label, Icon, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#EC4899] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white"
                  >
                    <Icon size={16} /> {label}
                  </a>
                ))}
                {platforms.length === 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenInquiry?.("Influserv Social")}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-7 py-3.5 text-sm font-bold text-black transition hover:bg-white"
                  >
                    Get in touch <ArrowUpRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="hidden h-1 sm:block" aria-hidden="true" />
        </div>
      </section>

      {/* ============================================================ TICKER */}
      <section
        className="mt-16 overflow-hidden bg-[#EC4899] py-4 text-black sm:mt-24 sm:py-5"
        aria-label="What we cover"
      >
        <div className="so-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {TICKER.map((t) => (
                <li key={`${copy}-${t}`} className="flex shrink-0 items-center">
                  <span className="whitespace-nowrap px-5 font-display text-2xl font-black uppercase tracking-[-0.02em] sm:px-8 sm:text-4xl">
                    {t}
                  </span>
                  <span className="text-xl sm:text-3xl" aria-hidden="true">
                    +
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ============================================================ COVERAGE */}
      <section className="px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="so-in max-w-3xl font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            What we cover
            <span className="text-[#EC4899]">.</span>
          </h2>

          <div className="mt-14 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {coverage.map((c, i) => (
              <article
                key={c.title}
                className="so-in so-tile flex min-h-[220px] flex-col justify-between border border-white/20 p-7 sm:p-8"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <span className="font-display text-4xl font-black leading-none tracking-[-0.05em] text-[#EC4899]">
                  +
                </span>
                <div>
                  <h3 className="text-xl font-black leading-tight tracking-tight sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="so-muted mt-3 text-sm leading-7 text-white/60">{c.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="so-in mt-10 flex flex-wrap items-center gap-3">
            <p className="mr-2 text-sm font-semibold text-[#EC4899]">How we publish</p>
            {formats.map((f) => (
              <span key={f} className="border border-white/25 px-4 py-2.5 text-sm font-bold">
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ PORTFOLIO */}
      <section className="bg-[#141414] px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="so-in lg:sticky lg:top-32 lg:self-start">
              <p className="text-sm font-semibold text-[#EC4899]">Our portfolio</p>
              <h2 className="mt-3 font-display text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] sm:text-6xl">
                Where our campaigns live
                <span className="text-[#EC4899]">.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-white/65">
                Public showcase for influencer activations and completed campaigns across
                Influserv.
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry?.("Influencer campaign")}
                className="mt-8 inline-flex cursor-pointer items-center gap-2 bg-[#EC4899] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
              >
                Plan a campaign <ArrowUpRight size={16} />
              </button>
            </div>

            <div>
              <ul className="border-b border-white/15">
                {showcase.map((s, i) => (
                  <li
                    key={s}
                    className="so-in flex items-center gap-5 border-t border-white/15 py-5 sm:py-6"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 bg-[#EC4899]" aria-hidden="true" />
                    <span className="text-xl font-bold tracking-tight sm:text-3xl">{s}</span>
                  </li>
                ))}
              </ul>

              {/* Real campaigns, if you pass them in */}
              {campaigns.length > 0 && (
                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {campaigns.map((c, i) => {
                    const Wrapper = c.href ? "a" : "div";
                    return (
                      <Wrapper
                        key={`${c.brand}-${i}`}
                        {...(c.href ? { href: c.href, target: "_blank", rel: "noreferrer" } : {})}
                        className="so-in so-tile group block border border-white/20"
                      >
                        {c.image && (
                          <img
                            src={c.image}
                            alt=""
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                        )}
                        <div className="p-5">
                          <p className="so-muted text-xs font-bold text-[#EC4899]">{c.brand}</p>
                          <h3 className="mt-1 text-lg font-black tracking-tight">{c.title}</h3>
                          {c.text && <p className="so-muted mt-2 text-sm leading-7 text-white/60">{c.text}</p>}
                        </div>
                      </Wrapper>
                    );
                  })}
                </div>
              )}

              {campaigns.length === 0 && platforms.length > 0 && (
                <div className="so-in mt-10 border border-dashed border-[#EC4899]/60 p-7">
                  <p className="text-lg font-bold leading-snug">
                    Latest campaigns and collaborations on our channels.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {platforms.map(({ key, label, Icon, href }) => (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
                      >
                        <Icon size={15} /> {label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ ECOSYSTEM */}
      <section className="px-5 py-24 sm:px-12 sm:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-px bg-white/15 md:grid-cols-2">
          <article className="so-in bg-[#0A0A0A] py-4 md:py-0 md:pr-12">
            <p className="text-sm font-semibold text-[#EC4899]">Pitching</p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-[1] tracking-[-0.03em] sm:text-5xl">
              Brand pitching &amp; talent
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-white/65">
              Talent Management pitches and runs influencer work; finished campaigns
              appear on Influserv Social.
            </p>
            <a
              href={routes.management}
              className="mt-7 inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
            >
              Talent Management <ArrowUpRight size={15} />
            </a>
          </article>

          <article className="so-in bg-[#0A0A0A] py-4 md:py-0 md:pl-12">
            <p className="text-sm font-semibold text-[#EC4899]">Experiences</p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-[1] tracking-[-0.03em] sm:text-5xl">
              Campaigns, events &amp; shoots
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-white/65">
              Influserv Experiences delivers events and shoots; completed work can be
              showcased on Influserv Social.
            </p>
            <a
              href={routes.experiences}
              className="mt-7 inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-bold transition hover:border-[#EC4899] hover:text-[#EC4899]"
            >
              Influserv Experiences <ArrowUpRight size={15} />
            </a>
          </article>
        </div>
      </section>

      {/* ============================================================ CTA */}
      <section className="bg-[#EC4899] px-5 py-24 text-black sm:px-12 sm:py-40">
        <div className="so-in mx-auto max-w-[1400px]">
          <h2 className="max-w-5xl font-display text-5xl font-black uppercase leading-[0.92] tracking-[-0.05em] sm:text-8xl">
            Follow us. Work with us.
          </h2>
          <p className="mt-6 max-w-lg text-base font-semibold leading-8 sm:text-lg">
            Follow our channels or share your campaign brief.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenInquiry?.("Influencer campaign")}
              className="inline-flex cursor-pointer items-center gap-2 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-black"
            >
              Start a campaign <ArrowUpRight size={16} />
            </button>
            {platforms.map(({ key, label, Icon, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex items-center gap-2 border-2 border-black px-6 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white"
              >
                <Icon size={16} /> {label}
              </a>
            ))}
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 border-2 border-black px-6 py-3.5 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}