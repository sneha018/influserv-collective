import { useEffect, useRef, useState } from "react";
import { ArrowUp, Mail, MessageCircle, Phone } from "lucide-react";

/* QUICK ACTIONS for the glass site. One drop of glass in the corner.
   - Its edge fills with light as you scroll down the page
   - Point at it, or tap it, and the same glass stretches up: WhatsApp, Call, Email and Back to top
   - It steps aside at the footer, where the same links are
   Same props as your old FloatingActions. Plain CSS, no Tailwind needed. All styles start with .fq. */

const WHATSAPP = "917025083904"; // from your footer. Digits only, with 91 in front.
const PHONE = "+917025083904"; // [CONFIRM] the same number as WhatsApp for now
const EMAIL = "talent@influservcollective.com"; // from your footer
const WHATSAPP_MSG = "Hi Influserv Collective, I'd like to know more.";

const CSS = `
.fq{--s:60px;--pk:#F2579A;--pu:#8A3FFC;--b1:#A83A92;--b2:#6A35CC;--e:cubic-bezier(.3,1.15,.4,1);position:fixed;z-index:50;right:calc(22px + env(safe-area-inset-right,0px));bottom:calc(22px + env(safe-area-inset-bottom,0px));width:var(--s);color:#fff;font:600 .9rem/1 'Plus Jakarta Sans',system-ui,sans-serif;transition:opacity .4s,transform .5s var(--e),visibility .4s}
.fq *{box-sizing:border-box;margin:0}.fq a{color:inherit;text-decoration:none}.fq button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.fq.hid{opacity:0;visibility:hidden;transform:translateY(24px) scale(.8)}
.fq :focus-visible{outline:3px solid #fff;outline-offset:3px;border-radius:99px}
/* the glass: round when closed, a tall drop when open */
.fq .gs{position:absolute;right:0;bottom:0;width:100%;height:var(--s);border-radius:calc(var(--s)/2);background:radial-gradient(circle at 32% 16px,rgba(255,255,255,.34),transparent 34px),linear-gradient(150deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 45%,rgba(138,63,252,.24)),rgba(8,2,16,.5);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 1px 1px rgba(255,255,255,.7),inset 0 -16px 28px -8px rgba(242,87,154,.6),inset 0 0 0 1px rgba(255,255,255,.14),0 18px 44px -12px rgba(0,0,0,.8);transition:height .6s var(--e)}
.fq.op .gs{height:calc(var(--s) + 4*54px + 6px)}
.fq ul{list-style:none;padding:0;position:absolute;left:0;right:0;bottom:var(--s);display:grid;justify-items:center;visibility:hidden;transition:visibility .3s}.fq.op ul{visibility:visible}
.fq li{height:54px;display:grid;place-items:center;opacity:0;transform:translateY(26px) scale(.6);transition:opacity .25s,transform .5s var(--e)}
.fq.op li{opacity:1;transform:none;transition-delay:calc(var(--i)*45ms + 60ms)}
.fq .it{position:relative;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;transition:background .3s}
.fq .it b{position:absolute;right:calc(100% + 14px);top:50%;transform:translate(10px,-50%);padding:11px 16px;border-radius:99px;font-weight:600;white-space:nowrap;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.05) 50%),rgba(8,2,16,.7);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12);opacity:0;transition:opacity .25s,transform .4s var(--e);pointer-events:none}
/* the drop itself, with the scroll ring */
.fq .dp{position:relative;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:50%}
.fq .dp .rg{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);transform:rotate(-90deg);pointer-events:none}.fq .rg circle{fill:none;stroke-width:3;stroke-linecap:round}
.fq .ic{position:relative;width:24px;height:24px}.fq .ic>*{position:absolute;inset:0;margin:auto;transition:opacity .3s,transform .5s var(--e)}
.fq .x{width:18px;height:18px;opacity:0;transform:rotate(-90deg) scale(.4)}.fq .x:before,.fq .x:after{content:"";position:absolute;left:0;right:0;top:8px;height:2.4px;border-radius:2px;background:#fff;transform:rotate(45deg)}.fq .x:after{transform:rotate(-45deg)}
.fq.op .x{opacity:1;transform:none}.fq.op .ic svg{opacity:0;transform:rotate(70deg) scale(.4)}
@media(hover:hover){.fq .it:hover{background:linear-gradient(140deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}.fq .it:hover b{opacity:1;transform:translate(0,-50%)}}
.fq .it:focus-visible b{opacity:1;transform:translate(0,-50%)}
@media(hover:none){.fq.op .it b{opacity:1;transform:translate(0,-50%);transition-delay:.22s}}
@media(max-width:700px){.fq{--s:54px;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px))}}
@media(prefers-reduced-motion:reduce){.fq,.fq *{transition-duration:.01s!important;transition-delay:0s!important}}
`;

const WhatsAppIcon = () => <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" /></svg>;

export default function FloatingActions({ phone = PHONE, email = EMAIL, whatsapp = WHATSAPP, message = WHATSAPP_MSG }) {
  const root = useRef(null), ring = useRef(null), drop = useRef(null), timer = useRef(0), opened = useRef(0);
  const [open, setOpen] = useState(false), [hidden, setHidden] = useState(true);

  // the ring follows the page; the drop shows after the first scroll and steps aside at the footer
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0; const all = document.documentElement.scrollHeight - innerHeight, y = scrollY;
      if (ring.current) ring.current.style.strokeDashoffset = 1 - (all > 0 ? Math.min(1, y / all) : 0);
      const away = y < 160 || (all > 900 && all - y < 320); setHidden(away); if (away) setOpen(false);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); drop.current?.focus(); } };
    const out = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    addEventListener("keydown", key); document.addEventListener("pointerdown", out); document.addEventListener("focusin", out);
    return () => { removeEventListener("keydown", key); document.removeEventListener("pointerdown", out); document.removeEventListener("focusin", out); };
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // a mouse opens it by pointing; a finger opens it by tapping
  const enter = (e) => { if (e.pointerType !== "mouse") return; clearTimeout(timer.current); timer.current = setTimeout(() => { opened.current = performance.now(); setOpen(true); }, 70); };
  const leave = (e) => { if (e.pointerType !== "mouse") return; clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 320); };
  const toggle = () => { clearTimeout(timer.current); if (open && performance.now() - opened.current < 600) return; setOpen(!open); };
  const top = () => { setOpen(false); scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  const count = () => { if (window.gtag) window.gtag("event", "whatsapp_click"); }; // Step 5 of the SEO document, works once Google Analytics is installed

  return (
    <aside className={"fq" + (open ? " op" : "") + (hidden ? " hid" : "")} ref={root} aria-label="Quick actions" onPointerEnter={enter} onPointerLeave={leave}>
      <style>{CSS}</style>
      <div className="gs" aria-hidden="true" />
      <button type="button" className="dp" ref={drop} onClick={toggle} aria-expanded={open} aria-controls="fq-list" aria-label={open ? "Close quick actions" : "Contact us"}>
        <svg className="rg" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="fq-g" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8A3FFC" /><stop offset=".7" stopColor="#F2579A" /><stop offset="1" stopColor="#fff" /></linearGradient></defs><circle cx="50" cy="50" r="47" stroke="rgba(255,255,255,.12)" /><circle ref={ring} cx="50" cy="50" r="47" stroke="url(#fq-g)" pathLength="1" strokeDasharray="1" strokeDashoffset="1" /></svg>
        <span className="ic" aria-hidden="true"><MessageCircle size={23} strokeWidth={1.9} /><i className="x" /></span>
      </button>
      <ul id="fq-list">
        <li style={{ "--i": 3 }}><button type="button" className="it" onClick={top}><ArrowUp size={20} aria-hidden="true" /><b>Back to top</b></button></li>
        <li style={{ "--i": 2 }}><a className="it" href={`mailto:${email}`}><Mail size={19} aria-hidden="true" /><b>Email</b></a></li>
        <li style={{ "--i": 1 }}><a className="it" href={`tel:${phone}`}><Phone size={19} aria-hidden="true" /><b>Call</b></a></li>
        <li style={{ "--i": 0 }}><a className="it" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={count}><WhatsAppIcon /><b>WhatsApp</b></a></li>
      </ul>
    </aside>
  );
}