import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

/* NAVBAR for the whole site, made for the glass home page and footer.
   One piece of glass floats at the top. When the menu opens, the same glass grows: five photo doors on a computer, a full-screen menu on a phone.
   Uses react-router-dom + lucide-react, like your old navbar. No Tailwind needed. Pass onOpenInquiry to open your inquiry modal.
   All styles start with .nv, so they cannot change your pages. */

const U = (id, w = 500) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const LOGO = "/videos/logos/Untitled-3-01.png";
const EMAIL = "talent@influservcollective.com"; // same as the footer
const WHATSAPP = "https://wa.me/917025083904"; // same as the footer
const INSTAGRAM = "https://www.instagram.com/influservcollective/";
const APP = "https://app.influserv.com/";

// [CONFIRM] Sample photos. Replace with your own.
const SERVICES = [
  ["Influserv Social", "/social", "Influencer marketing and digital media", U("1516321497487-e288fb19713f")],
  ["Influserv Talents", "/talent", "Exclusive, long-term artist management", U("1524504388940-b1c1722653e1")],
  ["Talent Management", "/talent-management", "Casting and bookings for brands and productions", U("1529626455594-4ff0802cfb7e")],
  ["Talent Academy", "/academy", "Modelling, grooming, pageant and acting classes", U("1517841905240-472988babdf9")],
  ["Influserv Experiences", "/experiences", "Fashion shows, ad films, brand events and photoshoots", U("1540575467063-178a50c2df87")],
];
const PAGES = [["Home", "/"], ["Creators", "/creators"], ["About", "/about"], ["Contact", "/contact"]];

const CSS = `
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.nv{--pk:#F2579A;--pu:#8A3FFC;--b1:#A83A92;--b2:#6A35CC;--tx:#DDB0F2;--disp:Unbounded,sans-serif;--h:66px;--e:cubic-bezier(.3,.9,.25,1);position:fixed;z-index:70;top:14px;left:0;right:0;display:flex;justify-content:center;padding-inline:14px;pointer-events:none;color:#fff;font:500 .96rem/1.5 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.nv) *{box-sizing:border-box;margin:0;padding:0}:where(.nv) a{color:inherit;text-decoration:none}:where(.nv) ul{list-style:none}:where(.nv) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.nv :focus-visible{outline:3px solid #fff;outline-offset:2px;border-radius:99px}
/* the one piece of glass */
.nv .gs{pointer-events:auto;position:relative;width:100%;max-width:1240px;border-radius:calc(var(--h)/2);overflow:hidden;isolation:isolate;transition:max-width .7s var(--e),border-radius .5s}
.nv .gs:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(300px circle at var(--gx,50%) var(--gy,0px),rgba(255,255,255,.14),transparent 70%),linear-gradient(120deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 34%,rgba(138,63,252,.16)),rgba(8,2,16,.5);-webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -22px 40px -24px rgba(242,87,154,.55);transition:background-color .5s}
.nv.sm .gs{max-width:1080px}.nv.op .gs{max-width:1240px;border-radius:33px}.nv.op .gs:before{background-color:rgba(8,2,16,.84)}
.nv .br{display:flex;align-items:center;justify-content:space-between;gap:18px;height:var(--h);padding:0 8px 0 26px}
.nv .lg{display:flex;align-items:center;flex:none;height:100%}.nv .lg img{height:34px;width:auto;object-fit:contain}.nv .lg span{display:none;font:400 1.12rem/1 var(--disp);letter-spacing:-.05em}
/* links, with a lens that slides to the one you point at */
.nv .ln{position:relative;display:flex;align-items:center}
.nv .ln>a,.nv .ln>button{position:relative;z-index:1;display:flex;align-items:center;gap:6px;height:46px;padding:0 19px;border-radius:99px;font-weight:600}
.nv .ln>button svg{transition:transform .4s}.nv.op .ln>button svg{transform:rotate(180deg)}
.nv .lens{position:absolute;z-index:0;left:0;top:0;width:1px;height:46px;opacity:0;pointer-events:none;transform-origin:0 50%;transition:transform .45s var(--e),width .45s var(--e),opacity .25s;border-radius:99px;background:linear-gradient(140deg,rgba(255,255,255,.3),rgba(255,255,255,.06) 60%);box-shadow:inset 0 1px 1px rgba(255,255,255,.75),inset 0 -8px 14px -6px var(--pk),inset 0 0 0 1px rgba(255,255,255,.14)}
.nv .rt{display:flex;align-items:center;gap:8px;flex:none}
.nv .cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:50px;padding:0 26px;border-radius:99px;font-weight:700;white-space:nowrap;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28);transition:filter .3s}
.nv .bg{display:none;position:relative;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.nv .bg i{position:absolute;left:14px;right:14px;top:22px;height:2px;border-radius:2px;background:#fff;transition:transform .45s var(--e)}.nv .bg i:first-child{transform:translateY(-4px)}.nv .bg i:last-child{transform:translateY(4px)}
.nv.op .bg i:first-child{transform:rotate(45deg)}.nv.op .bg i:last-child{transform:rotate(-45deg)}
/* the part that opens */
.nv .dr{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .65s var(--e),visibility .65s}.nv.op .dr{grid-template-rows:1fr;visibility:visible}
.nv .dr>div{min-height:0;overflow:hidden}
.nv .sv{display:flex;gap:10px;padding:8px 12px 12px;height:min(52vh,370px)}
.nv .sv li{flex:1;min-width:0;opacity:0;transform:translateY(22px);transition:flex .65s var(--e),opacity .35s,transform .6s var(--e)}.nv.op .sv li{opacity:1;transform:none;transition-delay:0s,calc(.12s + var(--i)*50ms),calc(.12s + var(--i)*50ms)}
.nv .sv a{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:100%;padding:20px;border-radius:24px;overflow:hidden;isolation:isolate;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}.nv .sv a:focus-visible{outline-offset:-3px;border-radius:24px}
.nv .sv img{position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(13px) brightness(.8) saturate(.8);transform:scale(1.14);transition:filter .6s,transform .9s var(--e)}
.nv .sv a:before{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(150deg,rgba(255,255,255,.26),transparent 45%,rgba(242,87,154,.34)),rgba(138,63,252,.26);transition:opacity .6s}
.nv .sv a:after{content:"";position:absolute;z-index:-1;inset:30% 0 0;background:linear-gradient(0deg,rgba(5,1,10,.94),rgba(5,1,10,.55) 50%,transparent)}
.nv .sv .tx{display:flex;flex-direction:column}.nv .sv b{font:400 clamp(.98rem,1.25vw,1.18rem)/1.28 var(--disp);letter-spacing:-.035em}.nv .sv small{font-size:.86rem;line-height:1.42;color:rgba(255,255,255,.82);margin-top:7px;min-height:3.7em}
.nv .sv [aria-current] b{color:var(--tx)}
.nv .mo{display:none}
.nv-bd{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);opacity:0;visibility:hidden;transition:opacity .5s,visibility .5s}.nv-bd.on{opacity:1;visibility:visible}
@media(hover:hover){.nv .cta:hover{filter:brightness(1.18)}.nv .sv li:hover{flex:1.75}.nv .sv a:hover img{filter:none;transform:scale(1.03)}.nv .sv a:hover:before{opacity:0}}
.nv .sv a:focus-visible img{filter:none;transform:scale(1.03)}.nv .sv a:focus-visible:before{opacity:0}

@media(max-width:999px){
 .nv{--h:58px;top:10px;padding-inline:10px}.nv .br{padding:0 6px 0 20px}.nv .lg img{height:29px}.nv .ln{display:none}.nv .bg{display:block}.nv .cta{height:44px;padding:0 20px;font-size:.9rem}
 .nv .gs,.nv.sm .gs,.nv.op .gs{max-width:none}.nv.op .gs{border-radius:30px}
 .nv .in{display:flex;flex-direction:column;height:calc(100vh - 20px - var(--h));height:calc(100dvh - 20px - var(--h));overflow-y:auto;overscroll-behavior:contain;padding:8px 12px 14px;scrollbar-width:none}.nv .in::-webkit-scrollbar{display:none}
 .nv .sv{flex-direction:column;flex:1 0 auto;height:auto;gap:8px;padding:0}.nv .sv li{flex:1 0 68px}
 .nv .sv a{flex-direction:row;align-items:center;justify-content:space-between;gap:14px;padding:10px 18px;border-radius:20px;min-height:68px}.nv .sv a>span{display:block;min-width:0}.nv .sv b{display:block;font-size:1.06rem}.nv .sv small{display:block;min-height:0;margin-top:2px;font-size:.8rem}
 .nv .sv img{left:auto;width:48%;filter:brightness(.92);transform:none}.nv .sv a:before{background:linear-gradient(90deg,#140a22 52%,rgba(20,10,34,.6) 72%,rgba(168,58,146,.28))}.nv .sv a:after{display:none}
 .nv .mo{display:block;flex:none;margin-top:18px;opacity:0;transform:translateY(18px);transition:opacity .4s,transform .6s var(--e)}.nv.op .mo{opacity:1;transform:none;transition-delay:.38s}
 .nv .pg{display:grid;grid-template-columns:1fr 1fr;gap:0 22px;padding-inline:8px}.nv .pg a{display:block;padding:10px 0;font:300 clamp(1.3rem,6.2vw,1.8rem)/1.25 var(--disp);letter-spacing:-.045em;border-bottom:1px solid rgba(255,255,255,.16)}.nv .pg [aria-current]{color:var(--tx)}
 .nv .ct{display:flex;flex-wrap:wrap;gap:2px 22px;padding:16px 8px 4px;font-weight:600}.nv .ct a{padding:6px 0}
}
@media(min-width:600px) and (max-width:999px){.nv .sv b{font-size:1.3rem}.nv .sv small{font-size:.95rem}}
@media(max-width:999px) and (max-height:640px){.nv .sv li{flex-basis:56px}.nv .sv a{min-height:56px;padding-block:6px}.nv .mo{margin-top:8px}.nv .pg a{padding:7px 0;font-size:1.15rem}.nv .ct{padding-top:8px}}
@media(prefers-reduced-motion:reduce){.nv *,.nv .gs:before{transition-duration:.01s!important;transition-delay:0s!important}}
`;

export default function Navbar({ onOpenInquiry }) {
  const root = useRef(null), links = useRef(null), lens = useRef(null), burger = useRef(null), hover = useRef({ t: 0, at: 0 });
  const [open, setOpen] = useState(false), [small, setSmall] = useState(false);
  const { pathname } = useLocation();
  const inServices = SERVICES.some((s) => s[1] === pathname);

  const close = () => { clearTimeout(hover.current.t); setOpen(false); };
  useEffect(close, [pathname]);

  // the lens rests on the page you are on and slides to the link you point at
  const rest = () => focusLens(links.current?.querySelector("[data-on]"));
  const focusLens = (n) => { const l = lens.current; if (!l) return; if (!n || !n.offsetWidth) { l.style.opacity = 0; return; } l.style.opacity = 1; l.style.width = n.offsetWidth + "px"; l.style.transform = `translateX(${n.offsetLeft}px)`; };
  useEffect(() => { rest(); document.fonts?.ready.then(rest); addEventListener("resize", rest); return () => removeEventListener("resize", rest); }, [pathname]);

  useEffect(() => {
    const f = () => setSmall(scrollY > 60); f();
    addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!open) return;
    const phone = matchMedia("(max-width:999px)").matches, y = scrollY, body = document.body.style, was = body.overflow;
    if (phone) body.overflow = "hidden"; // the page behind stays still on phones
    const key = (e) => {
      if (e.key === "Escape") { close(); (phone ? burger.current : links.current.querySelector("button"))?.focus(); }
      if (e.key === "Tab" && phone) { // keep the keyboard inside the open menu
        const all = [...root.current.querySelectorAll("a,button")].filter((n) => n.offsetParent), a = all[0], z = all[all.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    const scroll = () => { if (!phone && Math.abs(scrollY - y) > 90) close(); };
    const out = (e) => { if (!phone && !root.current.contains(e.target)) close(); };
    addEventListener("keydown", key); addEventListener("scroll", scroll, { passive: true }); document.addEventListener("focusin", out); addEventListener("resize", close);
    return () => { body.overflow = was; removeEventListener("keydown", key); removeEventListener("scroll", scroll); document.removeEventListener("focusin", out); removeEventListener("resize", close); };
  }, [open]);

  // mouse only: pointing at Services opens it, leaving the glass closes it
  const enter = (e) => { focusLens(e.currentTarget); if (e.pointerType !== "mouse") return; clearTimeout(hover.current.t); hover.current.t = setTimeout(() => { hover.current.at = performance.now(); setOpen(true); }, 110); };
  const other = (e) => { focusLens(e.currentTarget); if (e.pointerType !== "mouse") return; clearTimeout(hover.current.t); hover.current.t = setTimeout(() => setOpen(false), 160); };
  const leave = (e) => { rest(); if (e.pointerType !== "mouse" || matchMedia("(max-width:999px)").matches) return; clearTimeout(hover.current.t); hover.current.t = setTimeout(() => setOpen(false), 260); };
  const stay = () => clearTimeout(hover.current.t);
  const toggle = () => { stay(); if (open && performance.now() - hover.current.at < 600) return; setOpen(!open); };
  const light = (e) => { const g = e.currentTarget, r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); };
  const ask = (e) => { close(); if (onOpenInquiry) { e.preventDefault(); onOpenInquiry(null); } };
  const now = (to) => (pathname === to ? { "aria-current": "page", "data-on": "" } : {});

  return (
    <>
      <style>{CSS}</style>
      <div className={"nv-bd" + (open ? " on" : "")} onClick={close} aria-hidden="true" />
      <header className={"nv" + (open ? " op" : "") + (small ? " sm" : "")} ref={root}>
        <div className="gs" onPointerMove={light} onPointerLeave={leave}>
          <div className="br">
            <Link className="lg" to="/" onClick={close} aria-label="Influserv Collective home"><img src={LOGO} alt="Influserv Collective" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} /><span>Influserv</span></Link>

            <nav className="ln" aria-label="Main" ref={links}>
              <span className="lens" ref={lens} aria-hidden="true" />
              <Link to="/" onPointerEnter={other} {...now("/")}>Home</Link>
              <button type="button" onPointerEnter={enter} onClick={toggle} aria-expanded={open} aria-controls="nv-menu" data-on={inServices ? "" : undefined}>Services<ChevronDown size={16} aria-hidden="true" /></button>
              {PAGES.slice(1).map(([n, to]) => <Link key={to} to={to} onPointerEnter={other} {...now(to)}>{n}</Link>)}
              <a href={APP} target="_blank" rel="noopener noreferrer" onPointerEnter={other}>App<ArrowUpRight size={15} aria-hidden="true" /></a>
            </nav>

            <div className="rt">
              <Link className="cta" to="/contact" onClick={ask}>Let's talk</Link>
              <button type="button" className="bg" ref={burger} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nv-menu" aria-label={open ? "Close menu" : "Open menu"}><i /><i /></button>
            </div>
          </div>

          <div className="dr" id="nv-menu" onPointerEnter={stay}><div className="wr"><div className="in">
            <nav aria-label="Services" style={{ display: "contents" }}><ul className="sv">{SERVICES.map(([n, to, note, img], i) => (
              <li key={to} style={{ "--i": i }}><Link to={to} onClick={close} aria-current={pathname === to ? "page" : undefined}><img src={img} alt="" width="500" height="620" loading="lazy" /><span className="tx"><b>{n}</b><small>{note}</small></span></Link></li>
            ))}</ul></nav>
            <div className="mo">
              <nav className="pg" aria-label="Pages">{PAGES.map(([n, to]) => <Link key={to} to={to} onClick={close} aria-current={pathname === to ? "page" : undefined}>{n}</Link>)}</nav>
              <div className="ct"><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href={INSTAGRAM} target="_blank" rel="me noopener noreferrer">Instagram</a><a href={`mailto:${EMAIL}`}>Email</a><a href={APP} target="_blank" rel="noopener noreferrer">Influserv App</a></div>
            </div>
          </div></div></div>
        </div>
      </header>
    </>
  );
}