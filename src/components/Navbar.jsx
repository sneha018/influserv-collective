import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Instagram, Newspaper, Crown, Briefcase, GraduationCap, Sparkles, AppWindow } from "lucide-react";

const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const pages = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Creators", to: "/creators" },
  { name: "Services", to: "/services", isServices: true },
  { name: "Contact", to: "/contact" },
  { name: "App", to: "https://app.influserv.com/", isApp: true },
];

const services = [
  { name: "Influserv Social", to: "/social", note: "Digital news, content & influencer activation showcase", Icon: Newspaper },
  { name: "Influserv Talents", to: "/talent", note: "Exclusive long-term talent representation & management", Icon: Crown },
  { name: "Influserv Talent Management", to: "/talent-management", note: "Open-market casting, talent sourcing & bookings", Icon: Briefcase },
  { name: "Influserv Talent Academy", to: "/academy", note: "Training, grooming & industry readiness", Icon: GraduationCap },
  { name: "Influserv Experiences", to: "/experiences", note: "Fashion shows, events, shoots & brand experiences", Icon: Sparkles },
];

const appInfo = {
  name: "Influserv App",
  href: "https://app.influserv.com/",
  note: "Launch the Influserv web application & platform workspace",
  Icon: AppWindow,
};

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/influservcollective/", icon: <Instagram className="h-4 w-4 sm:h-5 sm:w-5" /> },
  {
    name: "WhatsApp", href: "https://wa.me/919876543210",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
      </svg>
    ),
  },
];

function Socials() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      {socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" title={s.name} aria-label={s.name}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-[#EC4899] hover:bg-[#EC4899] sm:h-10 sm:w-10">
          {s.icon}
        </a>
      ))}
    </div>
  );
}

const CSS = `
.ic-bd{position:fixed;inset:0;z-index:55;background:rgba(8,4,14,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .5s,visibility 0s linear .5s}
.ic-bd.on{opacity:1;visibility:visible;transition-delay:0s}
.ic-mp{position:fixed;z-index:60;top:78px;left:50%;translate:-50% 0;width:min(1180px,calc(100% - 24px));max-height:calc(100dvh - 94px);overflow-y:auto;overflow-x:hidden;border-radius:28px;color:#fff;
  background:linear-gradient(160deg,#1c1130,#120B1E 55%);border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 100px -20px rgba(0,0,0,.85);scrollbar-width:none;
  clip-path:inset(0 0 100% 0 round 28px);opacity:0;visibility:hidden;transition:clip-path .8s cubic-bezier(.77,0,.18,1),opacity .3s,visibility 0s linear .8s}
.ic-mp::-webkit-scrollbar{display:none}
.ic-mp.open{clip-path:inset(0 0 0 0 round 28px);opacity:1;visibility:visible;transition-delay:0s}
.ic-glow{position:absolute;right:-140px;top:-140px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(236,72,153,.38),transparent 65%);pointer-events:none;animation:icg 9s ease-in-out infinite alternate}
@keyframes icg{to{transform:translate(-120px,80px) scale(1.2)}}
.ic-cols{position:relative;display:grid;grid-template-columns:.95fr 1.3fr .95fr;gap:38px;padding:34px 36px 26px}
.ic-h{margin:0 0 14px;font-size:.68rem;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:#EC4899}
.ic-mp .it{opacity:0;transform:translateY(20px);transition:opacity .5s,transform .7s cubic-bezier(.2,.7,.2,1)}
.ic-mp.open .it{opacity:1;transform:none;transition-delay:calc(.3s + var(--i) * 55ms)}
.ic-ul{list-style:none;margin:0;padding:0}

/* pages */
.ic-pg{display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.1);color:#fff;text-decoration:none;background:transparent;border-left:0;border-right:0;border-top:0;width:100%;text-align:left;cursor:pointer;font-family:inherit;font-size:clamp(1.75rem,2.8vw,2.5rem);font-weight:900;letter-spacing:-.035em;line-height:1.05;transition:padding .35s,color .3s}
.ic-pg small{font-size:.68rem;font-weight:800;letter-spacing:.18em;color:#EC4899;width:2em;flex:none}
.ic-pg svg{margin-left:auto;opacity:0;transform:translate(-8px,8px);transition:.3s;flex:none}
.ic-pg:hover,.ic-pg:focus-visible{padding-left:12px;color:#EC4899;outline:none}.ic-pg:hover svg,.ic-pg:focus-visible svg{opacity:1;transform:none}
.ic-pg.cur{color:#EC4899}.ic-pg.cur:after{content:"You are here";margin-left:auto;font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;font-weight:800;border:1px solid #EC4899;border-radius:99px;padding:4px 10px;color:#fff;order:2;flex:none}
.ic-pg.cur svg{display:none}
.ic-pg.svc-active{color:#EC4899}

/* services */
.ic-sc{position:relative;display:flex;align-items:center;gap:14px;padding:12px 15px;margin-bottom:8px;border-radius:18px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#fff;text-decoration:none;overflow:hidden;transition:border-color .3s,transform .35s}
.ic-sc:last-child{margin-bottom:0}
.ic-sc:before{content:"";position:absolute;inset:0;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(236,72,153,.32),transparent 70%);opacity:0;transition:opacity .3s}
.ic-sc:hover,.ic-sc:focus-visible{border-color:#EC4899;transform:translateX(5px);outline:none}.ic-sc:hover:before,.ic-sc:focus-visible:before{opacity:1}
.ic-sc>*{position:relative}
.ic-ic{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;background:rgba(236,72,153,.18);color:#EC4899;flex:none;transition:background .3s,color .3s}
.ic-sc:hover .ic-ic{background:#EC4899;color:#fff}
.ic-tx{flex:1;min-width:0}.ic-tx b{display:block;font-size:.95rem;line-height:1.2}.ic-tx span{display:block;font-size:.73rem;color:rgba(255,255,255,.6);margin-top:3px;line-height:1.35}
.ic-sc>svg{flex:none;opacity:.5;transition:.3s}.ic-sc:hover>svg{opacity:1;transform:translate(3px,-3px);color:#EC4899}

/* quick-action cards */
.ic-c3{display:flex;flex-direction:column;gap:12px}
.ic-fc{position:relative;flex:1;min-height:185px;display:flex;flex-direction:column;justify-content:flex-end;border-radius:22px;overflow:hidden;color:#fff;text-decoration:none;padding:18px;text-align:left;border:0;cursor:pointer;font-family:inherit}
.ic-fc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.3s cubic-bezier(.2,.7,.2,1)}
.ic-fc:hover img{transform:scale(1.08)}
.ic-fc.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(18,11,30,.92),rgba(18,11,30,.1) 70%)}
.ic-fc>*:not(img){position:relative;z-index:2}
.ic-fc.br{background:#EC4899;transition:background .3s,color .3s}.ic-fc.br:hover{background:#fff;color:#120B1E}
.ic-pill{align-self:flex-start;font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;background:#fff;color:#120B1E;border-radius:99px;padding:4px 10px;margin-bottom:10px;display:inline-flex;align-items:center;gap:6px}
.ic-pill i{width:6px;height:6px;border-radius:50%;background:#EC4899;animation:icp 1.4s infinite}@keyframes icp{50%{transform:scale(1.8);opacity:.4}}
.ic-fc b{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:1.2rem;line-height:1.15;letter-spacing:-.02em}
.ic-fc span.d{display:block;font-size:.76rem;opacity:.82;margin-top:5px;max-width:30ch}

.ic-bt{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 36px;border-top:1px solid rgba(255,255,255,.1)}
.ic-bt p{margin:0;font-weight:700;font-size:.9rem;max-width:36ch;line-height:1.3}

@media(max-width:900px){
 .ic-mp{top:64px;left:10px;right:10px;bottom:10px;translate:none;width:auto;max-height:none;border-radius:22px;clip-path:inset(0 0 100% 0 round 22px)}
 .ic-mp.open{clip-path:inset(0 0 0 0 round 22px)}
 .ic-cols{grid-template-columns:1fr;gap:22px;padding:20px 16px 14px}
 .ic-c3{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ic-fc{min-height:148px;padding:14px;border-radius:18px}
 .ic-fc b{font-size:1.02rem}
 .ic-pg{font-size:1.65rem;padding:10px 0}
 .ic-pg.cur:after{font-size:.52rem;padding:3px 8px}
 .ic-sc{padding:11px 12px;gap:11px;border-radius:15px}
 .ic-tx b{font-size:.88rem}
 .ic-tx span{font-size:.7rem}
 .ic-bt{padding:14px 16px}
}
@media(max-width:520px){
 .ic-mp{top:60px;left:8px;right:8px;bottom:8px;border-radius:18px}
 .ic-cols{gap:20px;padding:16px 14px 12px}
 .ic-c3{grid-template-columns:1fr;gap:10px}
 .ic-fc{min-height:124px;padding:14px}
 .ic-pg{font-size:1.45rem;gap:10px}
 .ic-bt{flex-direction:column;align-items:flex-start;gap:10px;padding:12px 14px}
}
@media(prefers-reduced-motion:reduce){.ic-mp,.ic-bd,.ic-mp .it{transition-duration:.01s!important;transition-delay:0s!important}.ic-glow,.ic-pill i{animation:none}}
`;

const serviceRoutes = new Set(services.map((s) => s.to));
const AppIcon = appInfo.Icon;

export default function Navbar({ onOpenInquiry = () => {} }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServices, setShowServices] = useState(true);
  const [showApp, setShowApp] = useState(false);
  const { pathname } = useLocation();
  const first = useRef(null);

  const close = () => setOpen(false);
  useEffect(() => {
    close();
    setShowApp(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      setShowServices(true);
      setShowApp(false);
    }
  }, [open]);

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
    const t = setTimeout(() => first.current?.focus(), 350);
    return () => { clearTimeout(t); document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const inquiry = () => { close(); onOpenInquiry(null); };
  const spot = (e) => {
    const el = e.target.closest?.(".ic-sc");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ═════ TOP BAR: menu | logo | CTA ═════ */}
      <header className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${scrolled && !open ? "border-b border-white/10 bg-black/60 backdrop-blur-md" : "bg-transparent"}`}>
        <nav className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-3.5 py-3.5 sm:px-6 md:px-10 md:py-5">
          <div className="flex">
            <button
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="ic-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`group flex cursor-pointer items-center gap-2 rounded-full border py-2 pl-3 pr-3.5 text-xs font-semibold backdrop-blur-md transition sm:gap-3 sm:pl-4 sm:pr-5 sm:text-sm ${
                open ? "border-white/40 bg-[#120B1E]/25 text-white" : "border-white/25 bg-[#120B1E]/40 text-white hover:border-[#EC4899]"
              }`}
            >
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                {[0, 1, 2, 3].map((d) => (
                  <span key={d} className={`block h-[4px] w-[4px] rounded-full transition-all duration-300 sm:h-[5px] sm:w-[5px] ${open ? "scale-125 bg-[#EC4899]" : "bg-white group-hover:bg-[#EC4899]"}`} />
                ))}
              </span>
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>

          <Link to="/" onClick={close} aria-label="Influserv Collective home" className="flex items-center justify-center">
            <img src="/videos/logos/Untitled-3-01.png" alt="Influserv Collective" className="h-7 w-auto object-contain sm:h-9 md:h-10" />
          </Link>

          <div className="flex justify-end">
            <button type="button" onClick={inquiry}
              className="group inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EC4899] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-[#120B1E] sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm md:px-6">
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[15px] sm:w-[15px]" />
            </button>
          </div>
        </nav>
      </header>

      {/* ═════ NEW MENU: mega panel ═════ */}
      <div className={"ic-bd" + (open ? " on" : "")} onClick={close} aria-hidden="true" />
      <div id="ic-menu" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open} className={"ic-mp" + (open ? " open" : "")} onMouseMove={spot}>
        <div className="ic-glow" aria-hidden="true" />
        <div className="ic-cols">
          <nav aria-label="Pages">
            <p className="ic-h it" style={{ "--i": 0 }}>Explore</p>
            <ul className="ic-ul">
              {pages.map((p, i) => {
                const isCurrent = p.isServices ? serviceRoutes.has(pathname) : p.to === pathname;
                return (
                  <li key={p.name} className="it" style={{ "--i": i + 1 }}>
                    {p.isServices ? (
                      <button
                        ref={i === 0 ? first : null}
                        type="button"
                        onClick={() => { setShowServices(true); setShowApp(false); }}
                        onMouseEnter={() => { setShowServices(true); setShowApp(false); }}
                        aria-expanded={showServices && !showApp}
                        className={"ic-pg" + (isCurrent ? " cur" : "") + (showServices && !showApp ? " svc-active" : "")}
                      >
                        <small>0{i + 1}</small>{p.name}<ArrowUpRight size={22} />
                      </button>
                    ) : p.isApp ? (
                      <button
                        ref={i === 0 ? first : null}
                        type="button"
                        onClick={() => setShowApp((prev) => !prev)}
                        onMouseEnter={() => setShowApp(true)}
                        aria-expanded={showApp}
                        className={"ic-pg" + (showApp ? " svc-active" : "")}
                      >
                        <small>0{i + 1}</small>{p.name}<ArrowUpRight size={22} />
                      </button>
                    ) : (
                      <Link
                        ref={i === 0 ? first : null}
                        to={p.to}
                        onClick={() => { setShowServices(false); setShowApp(false); close(); }}
                        onMouseEnter={() => { setShowServices(false); setShowApp(false); }}
                        className={"ic-pg" + (isCurrent ? " cur" : "")}
                      >
                        <small>0{i + 1}</small>{p.name}<ArrowUpRight size={22} />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div>
            <p className="ic-h it" style={{ "--i": 0 }}>{showApp ? "Web App" : "What we do"}</p>
            {showApp ? (
              <ul className="ic-ul">
                <li className="it" style={{ "--i": 1 }}>
                  <a
                    href={appInfo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className="ic-sc"
                  >
                    <span className="ic-ic"><AppIcon size={20} /></span>
                    <span className="ic-tx">
                      <b>{appInfo.name}</b>
                      <span>{appInfo.note}</span>
                    </span>
                    <ArrowUpRight size={18} />
                  </a>
                </li>
              </ul>
            ) : showServices ? (
              <ul className="ic-ul">
                {services.map(({ name, to, note, Icon }, i) => (
                  <li key={name} className="it" style={{ "--i": i + 1 }}>
                    <Link to={to} onClick={close} className="ic-sc" aria-current={to === pathname ? "page" : undefined}>
                      <span className="ic-ic"><Icon size={20} /></span>
                      <span className="ic-tx"><b>{name}</b><span>{note}</span></span>
                      <ArrowUpRight size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="ic-sc it" style={{ "--i": 1 }}>
                <span className="ic-ic"><Sparkles size={20} /></span>
                <span className="ic-tx">
                  <b>Explore Influserv Collective</b>
                  <span>Select Services on the left to view all 5 divisions and specializations.</span>
                </span>
              </div>
            )}
          </div>

          <div className="ic-c3">
            <Link to="/talent" onClick={close} className="ic-fc ph it" style={{ "--i": 2 }}>
              <img src={U("1524504388940-b1c1722653e1")} alt="" loading="lazy" />
              <span className="ic-pill"><i />For creators</span>
              <b>Join the roster <ArrowUpRight size={20} /></b>
              <span className="d">Sign with Influserv Talents or train at the Academy.</span>
            </Link>
            <button type="button" onClick={inquiry} className="ic-fc br it" style={{ "--i": 3 }}>
              <span className="ic-pill"><i />For brands</span>
              <b>Start a project <ArrowUpRight size={20} /></b>
              <span className="d">Tell us what you're planning. We'll take it from brief to delivery.</span>
            </button>
          </div>
        </div>

        <div className="ic-bt">
          <p>Culture-first creators. Measurable brand impact.</p>
          <Socials />
        </div>
      </div>
    </>
  );
}