import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Instagram, ChevronDown } from "lucide-react";

const menuLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Creators", to: "/creators" },
  { name: "Services", isDropdown: true },
  { name: "Contact", to: "/contact" },
];

const services = [
  {
    name: "Influserv Social",
    to: "/social",
    note: "Digital news, content & influencer activation showcase",
  },
  {
    name: "Influserv Talents",
    to: "/talent",
    note: "Exclusive long-term talent representation & management",
  },
  {
    name: "Influserv Talent Management",
    to: "/talent-management",
    note: "Open-market casting, talent sourcing & bookings",
  },
  {
    name: "Influserv Talent Academy",
    to: "/academy",
    note: "Training, grooming & industry readiness",
  },
  {
    name: "Influserv Experiences",
    to: "/experiences",
    note: "Fashion shows, events, shoots & brand experiences",
  },
];

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/influservcollective/",
    icon: <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919876543210",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
];

function Socials({ tone = "light" }) {
  const cls =
    tone === "light"
      ? "border-white/50 text-white hover:bg-white hover:text-[#EC4899]"
      : "border-[#EC4899]/40 text-[#EC4899] hover:bg-[#EC4899] hover:text-white";
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          title={s.name}
          aria-label={s.name}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${cls}`}
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

export default function Navbar({ onOpenInquiry = () => {} }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const close = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const inquiry = () => {
    close();
    onOpenInquiry(null);
  };

  const ease = "cubic-bezier(.77,0,.18,1)";

  return (
    <>
      {/* ═════ TOP BAR: menu | logo | CTA ═════ */}
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
          scrolled && !open
            ? "border-b border-white/10 bg-black/60 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-3.5 py-3.5 sm:px-6 md:px-10 md:py-5">
          {/* Left: menu trigger */}
          <div className="flex">
            <button
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="ic-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`group flex cursor-pointer items-center gap-2 rounded-full border py-2 pl-3 pr-3.5 text-xs font-semibold backdrop-blur-md transition sm:gap-3 sm:pl-4 sm:pr-5 sm:text-sm ${
                open
                  ? "border-white/40 bg-[#120B1E]/25 text-white"
                  : "border-white/25 bg-[#120B1E]/40 text-white hover:border-[#EC4899]"
              }`}
            >
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                {[0, 1, 2, 3].map((d) => (
                  <span
                    key={d}
                    className={`block h-[4px] w-[4px] rounded-full transition-all duration-300 sm:h-[5px] sm:w-[5px] ${
                      open
                        ? "scale-125 bg-white lg:bg-[#EC4899]"
                        : "bg-white group-hover:bg-[#EC4899]"
                    }`}
                  />
                ))}
              </span>
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>

          {/* Center: logo */}
          <Link
            to="/"
            onClick={close}
            aria-label="Influserv Collective home"
            className="flex items-center justify-center"
          >
            <img
              src="/videos/logos/Untitled-3-01.png"
              alt="Influserv Collective"
              className="h-7 w-auto object-contain sm:h-9 md:h-10"
            />
          </Link>

          {/* Right: CTA */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={inquiry}
              className={`group inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-xs font-bold transition sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm md:px-6 ${
                open
                  ? "bg-[#120B1E] text-white hover:bg-white hover:text-[#120B1E] lg:bg-[#EC4899]"
                  : "bg-[#EC4899] text-white hover:bg-white hover:text-[#120B1E]"
              }`}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[15px] sm:w-[15px]"
              />
            </button>
          </div>
        </nav>
      </header>

      {/* ═════ SPLIT CURTAIN MENU ═════ */}
      <div
        id="ic-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className="fixed inset-0 z-[60] grid h-[100dvh] lg:grid-cols-2"
        style={{
          visibility: open ? "visible" : "hidden",
          transition: `visibility 0s linear ${open ? "0s" : ".8s"}`,
        }}
      >
        {/* LEFT PANEL (pink): main links */}
        <section
          className="flex h-full min-h-0 flex-col justify-between bg-[#EC4899] px-5 pb-6 pt-24 text-white motion-reduce:!transition-none sm:px-8 md:px-14 lg:pb-8 lg:pt-32"
          style={{
            transform: open ? "translateX(0)" : "translateX(-100%)",
            transition: `transform .8s ${ease}`,
          }}
        >
          <ul
            className="my-auto min-h-0 space-y-1.5 overflow-y-auto py-2 sm:space-y-2"
            style={{ scrollbarWidth: "none" }}
          >
            {menuLinks.map((link, i) => {
              const active = !link.isDropdown && link.to === pathname;
              const text = `font-display text-4xl font-black leading-[1.12] tracking-tight transition-all duration-300 sm:text-6xl lg:text-7xl ${
                active ? "italic text-[#120B1E]" : "text-white hover:translate-x-2 hover:text-[#120B1E]"
              }`;
              const style = {
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(24px)",
                transition: `opacity .6s ease ${open ? 300 + i * 55 : 0}ms, transform .6s ease ${
                  open ? 300 + i * 55 : 0
                }ms`,
              };

              if (link.isDropdown) {
                return (
                  <li key={link.name} style={style}>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                      className={`flex w-full cursor-pointer items-center justify-between text-left lg:pointer-events-none lg:justify-start lg:gap-3 ${text}`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-6 w-6 shrink-0 transition-transform duration-300 sm:h-7 sm:w-7 lg:hidden ${
                          servicesOpen ? "rotate-180 text-[#120B1E]" : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Services Submenu */}
                    {servicesOpen && (
                      <div className="my-2.5 grid grid-cols-1 gap-2 rounded-2xl bg-[#120B1E]/15 p-2.5 backdrop-blur-sm sm:grid-cols-2 lg:hidden">
                        {services.map((s) => {
                          const subActive = s.to === pathname;
                          return (
                            <Link
                              key={s.name}
                              to={s.to}
                              onClick={close}
                              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 transition ${
                                subActive
                                  ? "bg-[#120B1E] text-white"
                                  : "bg-white/15 text-white active:bg-[#120B1E]"
                              }`}
                            >
                              <div>
                                <span className="block text-sm font-bold leading-tight">
                                  {s.name}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-white/75">
                                  {s.note}
                                </span>
                              </div>
                              <ArrowUpRight size={15} className="shrink-0 opacity-80" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={link.name} style={style}>
                  <Link to={link.to} onClick={close} className={`block py-0.5 ${text}`}>
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Bottom Footer */}
          <div className="flex items-center justify-between border-t border-white/20 pt-4 lg:hidden">
            <button
              type="button"
              onClick={inquiry}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#120B1E] px-4 py-2 text-xs font-bold text-white"
            >
              Partner with us <ArrowUpRight size={14} />
            </button>
            <Socials tone="light" />
          </div>
        </section>

        {/* RIGHT PANEL (dark): services + contact — desktop only */}
        <section
          className="hidden min-h-0 flex-col justify-between bg-[#120B1E] px-14 pb-10 pt-32 text-white motion-reduce:!transition-none lg:flex"
          style={{
            transform: open ? "translateX(0)" : "translateX(100%)",
            transition: `transform .8s ${ease}`,
          }}
        >
          <div
            style={{
              opacity: open ? 1 : 0,
              transition: `opacity .6s ease ${open ? 600 : 0}ms`,
            }}
          >
            <p className="text-sm font-semibold text-[#EC4899]">What we do</p>
            <ul className="mt-5">
              {services.map((s) => {
                const active = s.to === pathname;
                return (
                  <li key={s.name} className="border-b border-white/10">
                    <Link
                      to={s.to}
                      onClick={close}
                      className="group flex items-center justify-between gap-6 py-4"
                    >
                      <span>
                        <span
                          className={`block text-xl font-bold tracking-tight transition-colors ${
                            active ? "text-[#EC4899]" : "text-white group-hover:text-[#EC4899]"
                          }`}
                        >
                          {s.name}
                        </span>
                        <span className="mt-1 block text-xs text-white/50 sm:text-sm">{s.note}</span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EC4899]"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className="flex items-end justify-between gap-6"
            style={{
              opacity: open ? 1 : 0,
              transition: `opacity .6s ease ${open ? 750 : 0}ms`,
            }}
          >
            <div>
              <p className="max-w-xs text-lg font-bold leading-snug">
                Culture-first creators. Measurable brand impact.
              </p>
              <button
                type="button"
                onClick={inquiry}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EC4899] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#120B1E]"
              >
                Partner with us <ArrowUpRight size={15} />
              </button>
            </div>
            <Socials tone="pink" />
          </div>
        </section>
      </div>
    </>
  );
}