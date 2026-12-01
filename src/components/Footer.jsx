import React, { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";

const HEADLINE = "Culture-first creators. Measurable brand impact.";
const WORDMARK = "INFLUSERV".split("");
const TAGLINES = ["Culture-first creators", "Measurable brand impact", "Let’s talk"];
const EMAIL = "hello@influservcollective.com";

// Same services as the Services section. Clicking one opens the inquiry form.
const serviceLinks = ["Talent Find", "Influencer Academy", "Creators"];

const exploreLinks = [
  { label: "Creators", href: "#roster" },
  { label: "Brands", href: "#brands" },
  { label: "Blog", href: "#news" }, // change to "/blog" if you have a blog page
  { label: "Talent Management", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// PLACEHOLDERS: replace "#" with the real profile links
const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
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
  {
    label: "X",
    href: "#",
    icon: (
      <>
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </>
    ),
  },
];

// Brand logo. Pass `logoSrc` (e.g. "/logo.svg") to use your real logo file;
// without it a simple placeholder mark + wordmark is shown.
function Logo({ logoSrc }) {
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt="Influserv Collective"
        className="h-10 w-auto sm:h-12"
      />
    );
  }

  return (
    <span className="ft-logo group inline-flex items-center gap-3">
      <svg
        viewBox="0 0 48 48"
        className="ft-logo-mark h-11 w-11 sm:h-12 sm:w-12"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="influserv-logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EC4899" />
            <stop offset="1" stopColor="#F472B6" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#influserv-logo-grad)" />
        <path d="M19 13h10v4h-3v14h3v4H19v-4h3V17h-3z" fill="#0A0A0A" />
        <path
          className="ft-logo-spark"
          d="M36 7l1.5 3.8L41.3 12.3 37.5 13.8 36 17.6l-1.5-3.8L30.7 12.3l3.8-1.5z"
          fill="#fff"
        />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-xl font-bold tracking-tight sm:text-2xl">
          Influserv
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] text-neutral-400">
          Collective
        </span>
      </span>
    </span>
  );
}

function FooterLink({ href, onClick, children }) {
  const className =
    "group inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white";
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        size={14}
        className="-translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      />
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

function ColumnTitle({ children }) {
  return (
    <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
      {children}
    </p>
  );
}

export default function Footer({ onOpenInquiry, logoSrc }) {
  const footerRef = useRef(null);
  const magnetRef = useRef(null);
  const buttonRef = useRef(null);

  // Reveal on scroll
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const items = footer.querySelectorAll(".ft-reveal");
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
      { threshold: 0.2 }
    );
    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Soft pink glow follows the cursor across the footer
  const handleFooterMove = (event) => {
    if (event.pointerType !== "mouse" || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    footerRef.current.style.setProperty("--gx", `${event.clientX - rect.left}px`);
    footerRef.current.style.setProperty("--gy", `${event.clientY - rect.top}px`);
  };

  // Button is pulled toward the cursor
  const handleMagnetMove = (event) => {
    if (event.pointerType !== "mouse" || !magnetRef.current || !buttonRef.current)
      return;
    const rect = magnetRef.current.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    buttonRef.current.style.setProperty("--tx", `${x * 0.35}px`);
    buttonRef.current.style.setProperty("--ty", `${y * 0.35}px`);
  };

  const handleMagnetLeave = () => {
    if (!buttonRef.current) return;
    buttonRef.current.style.setProperty("--tx", "0px");
    buttonRef.current.style.setProperty("--ty", "0px");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      onPointerMove={handleFooterMove}
      className="relative isolate overflow-hidden rounded-t-[32px] bg-[#0A0A0A] text-white sm:rounded-t-[48px]"
    >
      <style>{`
        footer#contact {
          --gx: -600px;
          --gy: -600px;
        }

        .ft-glow {
          background: radial-gradient(
            520px circle at var(--gx) var(--gy),
            rgb(236 72 153 / 16%),
            transparent 62%
          );
        }

        .ft-reveal {
          opacity: 0;
          transform: translateY(36px);
          transition:
            opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ft-reveal.is-visible {
          opacity: 1;
          transform: none;
        }

        /* Logo */
        .ft-logo-mark {
          transition: transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .ft-logo:hover .ft-logo-mark {
          transform: rotate(-10deg) scale(1.08);
        }
        .ft-logo-spark {
          transform-box: fill-box;
          transform-origin: center;
          animation: ft-twinkle 2.8s ease-in-out infinite;
        }
        @keyframes ft-twinkle {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
          50% { transform: scale(0.55) rotate(45deg); opacity: 0.6; }
        }

        /* Headline words rise out of a mask */
        .ft-word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-bottom: 0.08em;
        }
        .ft-word {
          display: inline-block;
          transform: translateY(110%);
          transition: transform 850ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ft-reveal.is-visible .ft-word {
          transform: none;
        }

        /* Magnetic button */
        .ft-magnet-btn {
          --tx: 0px;
          --ty: 0px;
          transform: translate3d(var(--tx), var(--ty), 0);
          transition:
            transform 450ms cubic-bezier(0.22, 1, 0.36, 1),
            background-color 300ms ease,
            color 300ms ease;
        }

        /* Tagline marquee */
        .ft-marquee-track {
          display: flex;
          width: max-content;
          animation: ft-marquee 40s linear infinite;
        }
        .ft-marquee:hover .ft-marquee-track {
          animation-play-state: paused;
        }
        @keyframes ft-marquee {
          to { transform: translateX(-50%); }
        }

        /* Social icons pop in one after another */
        .ft-social {
          opacity: 0;
          transform: translateY(14px) scale(0.85);
          transition:
            opacity 500ms ease,
            transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 250ms ease,
            border-color 250ms ease,
            color 250ms ease;
        }
        .ft-reveal.is-visible .ft-social {
          opacity: 1;
          transform: none;
        }
        .ft-reveal.is-visible .ft-social:hover {
          transform: translateY(-5px) rotate(-6deg);
          border-color: #ec4899;
          background-color: #ec4899;
          color: #fff;
        }

        /* Giant wordmark: outlined letters that rise in and fill on hover */
        .ft-letter-mask {
          display: inline-block;
          overflow: hidden;
          padding: 0.04em 0.01em 0.1em;
        }
        .ft-letter {
          display: inline-block;
          color: transparent;
          -webkit-text-stroke: 2px rgb(255 255 255 / 22%);
          transform: translateY(105%);
          transition:
            transform 900ms cubic-bezier(0.22, 1, 0.36, 1),
            color 300ms ease,
            -webkit-text-stroke-color 300ms ease;
        }
        .ft-reveal.is-visible .ft-letter {
          transform: none;
        }
        .ft-letter:hover {
          color: #ec4899;
          -webkit-text-stroke-color: #ec4899;
        }

        @media (prefers-reduced-motion: reduce) {
          .ft-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .ft-word,
          .ft-letter,
          .ft-social {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .ft-marquee-track,
          .ft-logo-spark {
            animation: none;
          }
          .ft-magnet-btn,
          .ft-logo-mark {
            transition: none;
          }
        }
      `}</style>

      {/* Cursor glow */}
      <div
        aria-hidden="true"
        className="ft-glow pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-12 sm:pt-24">
        {/* Headline + magnetic CTA */}
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="ft-reveal max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-neutral-400">
              Influserv Collective
            </span>
            <h2 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {HEADLINE.split(" ").map((word, index) => (
                <span key={index} className="ft-word-mask">
                  <span
                    className="ft-word"
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    {word}&nbsp;
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div
            ref={magnetRef}
            onPointerMove={handleMagnetMove}
            onPointerLeave={handleMagnetLeave}
            className="grid h-56 w-56 shrink-0 place-items-center self-center sm:h-72 sm:w-72 lg:self-auto"
          >
            <button
              ref={buttonRef}
              type="button"
              onClick={() => onOpenInquiry?.(null)}
              className="ft-magnet-btn flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full bg-[#EC4899] text-center text-xs font-bold uppercase leading-tight tracking-wider text-white hover:bg-white hover:text-[#EC4899] sm:h-44 sm:w-44"
            >
              Partner
              <br />
              with us
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tagline marquee */}
        <div
          className="ft-marquee mt-14 overflow-hidden border-y border-white/10 py-5 sm:mt-20"
          aria-hidden="true"
        >
          <div className="ft-marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {[...TAGLINES, ...TAGLINES].map((text, index) => (
                  <li
                    key={`${copy}-${index}`}
                    className="flex shrink-0 items-center"
                  >
                    <span className="whitespace-nowrap px-6 text-2xl font-black tracking-tight text-white/80 sm:px-10 sm:text-4xl">
                      {text}
                    </span>
                    <span className="text-xl text-[#EC4899] sm:text-3xl">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <div className="ft-reveal grid gap-12 py-14 sm:grid-cols-2 sm:py-20 lg:grid-cols-[1.35fr_1fr_1fr_1.55fr] lg:gap-10">
          {/* Brand + social */}
          <div className="max-w-xs">
            <Logo logoSrc={logoSrc} />
            <p className="mt-5 text-sm leading-7 text-neutral-400">
              We connect brands with creators their audience already loves,
              and help those creators grow.
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ft-social grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80"
                    style={{ transitionDelay: `${index * 90 + 200}ms` }}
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
                      {social.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <ColumnTitle>Services</ColumnTitle>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <FooterLink onClick={() => onOpenInquiry?.(service)}>
                    {service}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <ColumnTitle>Explore</ColumnTitle>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColumnTitle>Say hello</ColumnTitle>
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-3 text-base font-bold tracking-tight transition-colors hover:text-[#EC4899] sm:text-lg"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-[#EC4899] group-hover:text-white">
                <Mail size={16} />
              </span>
              <span className="whitespace-nowrap">{EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry?.(null)}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-wider transition hover:bg-white hover:text-[#0A0A0A]"
            >
              Send an inquiry <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div
        className="ft-reveal mx-auto flex max-w-[1350px] select-none justify-center overflow-visible px-5 sm:px-12"
        aria-hidden="true"
      >
        <div className="font-display flex w-full items-center justify-between whitespace-nowrap text-[10.2vw] font-black leading-[0.85] tracking-[-0.03em] sm:text-[9.2vw] lg:text-[118px]">
          {WORDMARK.map((letter, index) => (
            <span key={index} className="ft-letter-mask">
              <span
                className="ft-letter"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                {letter}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-[1350px] px-5 pb-8 pt-6 sm:px-12">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Influserv Collective. All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-3 font-semibold uppercase tracking-wider transition-colors hover:text-white"
          >
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#EC4899] group-hover:bg-[#EC4899] group-hover:text-white">
              <ArrowUp size={16} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}