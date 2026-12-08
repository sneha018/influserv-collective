import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp, Instagram } from "lucide-react";

/* NEW FOOTER for the whole site. Same look as the pages (black / pink / white, Anton).
   - A pink call-to-action band
   - Brand, divisions, explore and contact columns, with a live India (IST) clock
   - A giant INFLUSERV wordmark whose letters rise and turn pink as your cursor passes
   - A rotating "back to top" button
   Same stack as your Navbar: react-router-dom + lucide-react. No Tailwind needed.
   Pass onOpenInquiry to open your inquiry modal. */

const EMAIL = "talent@influservcollective.com";      // from your live site; change if you have a general address
const WHATSAPP = "https://wa.me/917025083904";       // from your live site
const INSTAGRAM = "https://www.instagram.com/influservcollective/";

const divisions = [
  ["Influserv Social", "/social"],
  ["Influserv Talents", "/talent"],
  ["Influserv Talent Management", "/talent-management"],
  ["Influserv Talent Academy", "/academy"],
  ["Influserv Experiences", "/experiences"],
];
const explore = [["Home", "/"], ["About", "/about"], ["Creators", "/creators"], ["Contact", "/contact"]];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap');
.ft{--pk:#F2579A;--an:Anton,'Plus Jakarta Sans',sans-serif;background:#050505;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.6;overflow:hidden}
.ft *{box-sizing:border-box}.ft a{color:inherit;text-decoration:none}.ft button{font:inherit}
.ft :focus-visible{outline:3px solid #fff;outline-offset:3px}
.ft-pad{padding-inline:clamp(18px,4.5vw,64px)}

/* CTA band */
.ft-cta{background:var(--pk);color:#000;padding-block:70px;display:flex;justify-content:space-between;align-items:center;gap:30px;flex-wrap:wrap;position:relative;overflow:hidden}
.ft-cta h2{font:400 clamp(2.6rem,7vw,6rem)/.95 var(--an);text-transform:uppercase;max-width:11em}
.ft-cta p{max-width:38ch;font-weight:600;margin-top:14px}
.ft-btn{display:inline-flex;align-items:center;gap:12px;background:#000;color:#fff;border:0;border-radius:99px;padding:20px 38px;font-weight:800;font-size:1rem;cursor:pointer;transition:background .3s,color .3s,transform .3s}
.ft-btn:hover{background:#fff;color:#000;transform:translateY(-4px) rotate(-1deg)}.ft-btn svg{transition:transform .3s}.ft-btn:hover svg{transform:translate(4px,-4px)}
.ft-btn:focus-visible{outline-color:#000}

/* columns */
.ft-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:48px;padding-block:80px 40px}
.ft-brand img{height:44px;width:auto;object-fit:contain;margin-bottom:20px}
.ft-brand p{max-width:34ch;opacity:.75;font-size:.95rem}
.ft-so{display:flex;gap:10px;margin-top:24px}.ft-so a{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.35);display:grid;place-items:center;transition:.3s}.ft-so a:hover{background:var(--pk);border-color:var(--pk);transform:translateY(-3px)}
.ft h4{font-size:.68rem;font-weight:800;letter-spacing:.24em;text-transform:uppercase;color:var(--pk);margin:0 0 18px}
.ft ul{list-style:none;margin:0;padding:0}
.ft-lk{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.12);font-weight:600;font-size:.95rem;transition:padding .35s,color .3s}
.ft-lk svg{opacity:0;transform:translate(-6px,6px);transition:.3s;flex:none}
.ft-lk:hover,.ft-lk:focus-visible{padding-left:10px;color:var(--pk)}.ft-lk:hover svg,.ft-lk:focus-visible svg{opacity:1;transform:none}
.ft-ct a{display:block;font-weight:700;font-size:1.02rem;padding:6px 0;word-break:break-word;transition:color .3s}.ft-ct a:hover{color:var(--pk)}
.ft-ct small{display:block;font-size:.62rem;font-weight:800;letter-spacing:.2em;opacity:.5;margin-top:14px;text-transform:uppercase}
.ft-clock{display:inline-flex;align-items:center;gap:10px;margin-top:22px;border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:8px 16px;font:600 .74rem 'Courier New',monospace;letter-spacing:.14em}
.ft-clock i{width:8px;height:8px;border-radius:50%;background:var(--pk);box-shadow:0 0 10px var(--pk);animation:ftp 1.4s infinite}@keyframes ftp{50%{opacity:.25}}

/* wordmark */
.ft-wm{display:flex;justify-content:center;gap:.01em;font:400 clamp(4rem,19.5vw,22rem)/.82 var(--an);text-transform:uppercase;user-select:none;padding-top:20px;margin-bottom:-.06em;cursor:default}
.ft-wm span{display:block;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.4);transition:transform .25s ease-out,color .25s,-webkit-text-stroke-color .25s;will-change:transform}
@media(hover:none){.ft-wm span{animation:ftw 4.5s ease-in-out infinite;animation-delay:calc(var(--i) * .25s)}@keyframes ftw{0%,100%{transform:none}50%{transform:translateY(-4%);color:rgba(242,87,154,.5)}}}

/* bottom */
.ft-bt{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;padding-block:22px 28px;border-top:1px solid rgba(255,255,255,.14);font-size:.82rem;opacity:.9;position:relative;z-index:2;background:#050505}
.ft-bt span{opacity:.65}
.ft-top{position:relative;width:84px;height:84px;border-radius:50%;border:0;background:var(--pk);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .3s,background .3s;margin-top:-62px}
.ft-top:hover{transform:translateY(-6px);background:#fff;color:#000}
.ft-top svg.ro{position:absolute;inset:0;width:100%;height:100%;animation:ftr 14s linear infinite}@keyframes ftr{to{transform:rotate(360deg)}}
.ft-top text{font:800 8.6px 'Plus Jakarta Sans';letter-spacing:.2em;fill:currentColor}

@media(max-width:900px){.ft-grid{grid-template-columns:1fr 1fr;gap:36px}.ft-brand{grid-column:1/3}.ft-cta{padding-block:56px}}
@media(max-width:520px){.ft-grid{grid-template-columns:1fr}.ft-brand{grid-column:auto}.ft-wm{font-size:20vw}}
@media(prefers-reduced-motion:reduce){.ft *{animation:none!important;transition-duration:.01s!important}}
`;

function Clock() {
  const f = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
  const [t, setT] = useState(f());
  useEffect(() => { const i = setInterval(() => setT(f()), 1000); return () => clearInterval(i); }, []);
  return <>{t}</>;
}

export default function Footer({ onOpenInquiry = () => {} }) {
  const wm = useRef(null);

  // letters rise and turn pink near the cursor
  const move = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    wm.current.querySelectorAll("span").forEach((s) => {
      const r = s.getBoundingClientRect(), d = e.clientX - (r.left + r.width / 2), k = Math.exp(-(d * d) / (2 * 110 * 110));
      s.style.transform = `translateY(${-k * 16}%) scale(${1 + k * 0.05})`;
      s.style.color = `rgba(242,87,154,${k})`;
      s.style.webkitTextStrokeColor = `rgba(242,87,154,${0.4 + k * 0.6})`;
    });
  };
  const rest = () => wm.current.querySelectorAll("span").forEach((s) => { s.style.transform = ""; s.style.color = ""; s.style.webkitTextStrokeColor = ""; });

  return (
    <footer className="ft">
      <style>{CSS}</style>

      <div className="ft-cta ft-pad">
        <div>
          <h2>Have something in mind?</h2>
          <p>Brands, agencies, creators and aspiring talent: tell us what you're planning and the right division will reply.</p>
        </div>
        <button type="button" className="ft-btn" onClick={() => onOpenInquiry(null)}>Let&apos;s talk <ArrowUpRight size={20} /></button>
      </div>

      <div className="ft-grid ft-pad">
        <div className="ft-brand">
          <Link to="/" aria-label="Influserv Collective home"><img src="/videos/logos/Untitled-3-01.png" alt="Influserv Collective" /></Link>
          <p>Building India's talent, media and creative ecosystem. Five divisions, one connected team.</p>
          <div className="ft-so">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><Instagram size={18} /></a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" /></svg>
            </a>
          </div>
        </div>

        <nav aria-label="Divisions">
          <h4>Divisions</h4>
          <ul>{divisions.map(([n, to]) => <li key={n}><Link className="ft-lk" to={to}>{n}<ArrowUpRight size={16} /></Link></li>)}</ul>
        </nav>

        <nav aria-label="Explore">
          <h4>Explore</h4>
          <ul>{explore.map(([n, to]) => <li key={n}><Link className="ft-lk" to={to}>{n}<ArrowUpRight size={16} /></Link></li>)}</ul>
        </nav>

        <div className="ft-ct">
          <h4>Get in touch</h4>
          <small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <small>WhatsApp</small><a href={WHATSAPP} target="_blank" rel="noreferrer">Message us</a>
          <small>Instagram</small><a href={INSTAGRAM} target="_blank" rel="noreferrer">@influservcollective</a>
          <div className="ft-clock"><i />INDIA · IST <Clock /></div>
        </div>
      </div>

      <div className="ft-wm ft-pad" ref={wm} onPointerMove={move} onPointerLeave={rest} aria-hidden="true">
        {"INFLUSERV".split("").map((c, i) => <span key={i} style={{ "--i": i }}>{c}</span>)}
      </div>

      <div className="ft-bt ft-pad">
        <span>© {new Date().getFullYear()} Influserv Social Ventures Private Limited. All rights reserved.</span>
        <button type="button" className="ft-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
          <svg className="ro" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="ftc" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs><text><textPath href="#ftc">BACK TO TOP ✦ BACK TO TOP ✦ </textPath></text></svg>
          <ArrowUp size={22} />
        </button>
        <span>Building India's Talent, Media &amp; Creative Ecosystem</span>
      </div>
    </footer>
  );
}