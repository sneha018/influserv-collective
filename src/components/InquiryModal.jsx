import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/* InquiryModal: the enquiry form that opens from the navbar's "Let's talk" button.
   Drop-in replacement for your old InquiryModal.jsx (same file name, same props: isOpen, selectedCreator, onClose).
   A three-step glass form, one question at a time: 1 What do you need? 2 Your details 3 Your message.
   No Tailwind, no lucide-react. Words follow the SEO & Content document (Contact page). All styles start with .iq.

   Props:
     isOpen           show or hide the form
     onClose          called when the form should close
     selectedCreator  optional { name, handle }. Skips step 1, selects "Hire talent" and fills the message with "I'd like to book <name> (<handle>)."
     type             optional: hire, influencer, event, roster, academy, other (booking, brand, talent also work). Skips step 1.

   Everything marked [CONFIRM] is left empty on purpose. */

const ENDPOINT = ""; // [CONFIRM] Formspree / Web3Forms URL (or your own backend that accepts JSON). The form sends `enquiry_type` and `team` so each type can go to its own inbox.
const REPLY = "";    // [CONFIRM] e.g. "one working day". Left empty, the form says "as soon as we can".
const WHATSAPP = "https://wa.me/917025083904";   // same as the footer, used only in the "could not send" message
const EMAIL = "talent@influservcollective.com";  // same as the footer, used only in the "could not send" message

const TYPES = [
  ["hire", "Hire talent", "Talent Management"],
  ["influencer", "Influencer campaign", "Influserv Social"],
  ["event", "Event, fashion show or ad film", "Influserv Experiences"],
  ["roster", "Join the roster", "Influserv Talents"],
  ["academy", "Academy enquiry", "Talent Academy"],
  ["other", "Something else", "Influserv"],
];
const ALIAS = { booking: "hire", brand: "influencer", talent: "roster" };
const known = (t) => TYPES.some((x) => x[0] === t) || !!ALIAS[t];
const norm = (t) => (TYPES.some((x) => x[0] === t) ? t : ALIAS[t] || "hire");
const creatorLabel = (c) => (c && typeof c === "object" ? (c.name || "") + (c.name && c.handle ? " (" + c.handle + ")" : "") : c || "");
const gtag = (...a) => { try { if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag(...a); } catch (e) {} };
const STEPS = ["What do you need?", "Your details", "Your message"];

const CSS = `
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.iq{--pk:#F2579A;--pu:#8A3FFC;--b1:#A83A92;--b2:#6A35CC;--tx:#DDB0F2;--disp:Unbounded,sans-serif;--e:cubic-bezier(.3,.9,.25,1);position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;color:#fff;font:500 .96rem/1.5 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased;animation:iq-bd .4s both}
:where(.iq) *{box-sizing:border-box;margin:0;padding:0}:where(.iq) a{color:inherit}:where(.iq) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.iq :focus-visible{outline:2px solid var(--tx);outline-offset:3px}
.iq .bd{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 100%,rgba(242,87,154,.28),transparent 70%),rgba(3,0,8,.74);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
@keyframes iq-bd{from{opacity:0}}
@keyframes iq-in{from{opacity:0;transform:translateY(26px) scale(.97)}}
@keyframes iq-st{from{opacity:0;transform:translateX(18px)}}
.iq .pn{position:relative;width:100%;max-width:960px;max-height:calc(100dvh - 32px);overflow:hidden;border-radius:40px;isolation:isolate;display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.3fr);animation:iq-in .6s var(--e) both}
.iq .pn:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0px),rgba(255,255,255,.14),transparent 70%),linear-gradient(120deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 34%,rgba(138,63,252,.16)),rgba(8,2,16,.84);-webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -26px 46px -26px rgba(242,87,154,.55)}
.iq .side{padding:clamp(26px,3.4vw,44px);display:flex;flex-direction:column;gap:22px;background:linear-gradient(160deg,rgba(242,87,154,.2),rgba(138,63,252,.14) 55%,transparent);box-shadow:inset -1px 0 0 rgba(255,255,255,.1)}
.iq h2{font:300 clamp(1.45rem,2.6vw,2.05rem)/1.12 var(--disp);letter-spacing:-.045em}
.iq .sub{color:rgba(255,255,255,.78);font-size:.93rem}
.iq .steps{list-style:none;display:grid;gap:4px;margin-top:auto}
.iq .steps li{display:flex;align-items:center;gap:12px;padding:8px 10px 8px 8px;border-radius:99px;color:rgba(255,255,255,.55);font-weight:600;font-size:.9rem;transition:color .3s,background .3s}
.iq .steps li i{font:600 .78rem/1 var(--disp);font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22)}
.iq .steps li.on{color:#fff;background:linear-gradient(140deg,rgba(255,255,255,.14),rgba(255,255,255,.03))}
.iq .steps li.on i{background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 22px -4px var(--pk)}
.iq .steps li.ok{color:rgba(255,255,255,.85)}.iq .steps li.ok i{background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}
.iq .to{font-size:.82rem;color:rgba(255,255,255,.7)}.iq .to b{color:#fff;display:block;font:400 .98rem var(--disp);letter-spacing:-.03em;margin-top:2px}
.iq .main{position:relative;padding:clamp(26px,3.4vw,44px);display:flex;flex-direction:column;min-height:0;max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;scrollbar-width:none}
.iq .main::-webkit-scrollbar{display:none}
.iq .x{position:absolute;top:16px;right:16px;z-index:2;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.14),inset 0 -8px 14px -8px var(--pk);transition:transform .4s var(--e)}
.iq .x svg{width:15px;height:15px}
.iq .st{display:flex;flex-direction:column;flex:1;animation:iq-st .5s var(--e) both}
.iq .q{font:300 clamp(1.2rem,2vw,1.55rem)/1.2 var(--disp);letter-spacing:-.04em;padding-right:52px}
.iq .hint{margin-top:6px;color:rgba(255,255,255,.65);font-size:.88rem}
.iq .opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:22px}
.iq .opt{position:relative;text-align:left;display:flex;flex-direction:column;gap:6px;min-height:104px;padding:16px 18px;border-radius:26px;background:radial-gradient(200px circle at var(--gx,50%) var(--gy,-30px),rgba(255,255,255,.14),transparent 70%),linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.02) 50%,rgba(138,63,252,.12));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -14px 24px -18px rgba(242,87,154,.5);transition:transform .35s var(--e),box-shadow .3s}
.iq .opt b{font-weight:700;font-size:1rem;line-height:1.25;padding-right:26px}
.iq .opt small{font-size:.8rem;color:var(--tx);margin-top:auto;font-weight:600}
.iq .opt:after{content:"→";position:absolute;top:14px;right:16px;opacity:.55;transition:transform .35s var(--e),opacity .3s}
.iq .opt[aria-pressed="true"]{background:linear-gradient(115deg,rgba(168,58,146,.9),rgba(106,53,204,.9));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.2),0 14px 34px -16px var(--b2)}
.iq .opt[aria-pressed="true"] small{color:#fff}
.iq .fs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:22px}
.iq .fl{position:relative;min-width:0}.iq .fl.w{grid-column:1/-1}
.iq .fl input,.iq .fl textarea{display:block;width:100%;height:62px;padding:24px 20px 6px;border-radius:22px;border:0;color:#fff;font:600 1rem 'Plus Jakarta Sans',sans-serif;background:radial-gradient(240px circle at var(--gx,50%) var(--gy,-40px),rgba(255,255,255,.14),transparent 70%),linear-gradient(120deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 38%,rgba(138,63,252,.14)),rgba(8,2,16,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -14px 24px -18px rgba(242,87,154,.5);transition:box-shadow .3s}
.iq .fl textarea{height:auto;min-height:170px;padding:30px 20px 14px;resize:none;line-height:1.55;border-radius:26px}
.iq .fl label{position:absolute;left:20px;top:20px;pointer-events:none;color:rgba(255,255,255,.62);font-weight:600;font-size:.95rem;transform-origin:left top;transition:transform .25s var(--e),color .25s}
.iq .fl input:focus+label,.iq .fl input:not(:placeholder-shown)+label,.iq .fl textarea:focus+label,.iq .fl textarea:not(:placeholder-shown)+label{transform:translateY(-12px) scale(.74);color:var(--tx)}
.iq .fl input::placeholder,.iq .fl textarea::placeholder{color:transparent}
.iq .fl input:focus,.iq .fl textarea:focus{outline:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 0 0 1.5px var(--tx),inset 0 -14px 24px -14px rgba(242,87,154,.8),0 0 30px -8px var(--pk)}
.iq .fl input.bad,.iq .fl textarea.bad{box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1.5px #ff7aa8,inset 0 -14px 24px -18px rgba(255,90,140,.7)}
.iq .opn{position:absolute;right:16px;top:20px;font-size:.72rem;color:rgba(255,255,255,.5);pointer-events:none}
.iq .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.iq .sum{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;font-size:.82rem}
.iq .sum span{padding:6px 14px;border-radius:99px;background:linear-gradient(140deg,rgba(255,255,255,.14),rgba(255,255,255,.03));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.1)}
.iq .err{margin-top:14px;padding:14px 18px;border-radius:18px;font-size:.9rem;background:rgba(255,90,140,.16);box-shadow:inset 0 0 0 1px rgba(255,122,168,.5)}.iq .err a{color:var(--tx);font-weight:700}
.iq .nav{display:flex;align-items:center;gap:12px;margin-top:auto;padding-top:22px}
.iq .go,.iq .gb{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:56px;padding:0 32px;border-radius:99px;font-weight:700;white-space:nowrap}
.iq .go{margin-left:auto;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 36px -16px var(--b2);transition:filter .3s}
.iq .go[disabled]{opacity:.6;cursor:progress}
.iq .gb{height:50px;padding:0 24px;background:linear-gradient(140deg,rgba(255,255,255,.18),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.14),inset 0 -10px 18px -10px var(--pk)}
.iq .done{display:grid;align-content:center;justify-items:start;gap:16px;flex:1;outline:0;animation:iq-st .5s var(--e) both}
.iq .done .ck{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;font-size:1.8rem;background:linear-gradient(135deg,var(--b1),var(--b2));box-shadow:0 14px 40px -10px var(--b2),inset 0 1px 0 rgba(255,255,255,.5)}
.iq .done p{color:rgba(255,255,255,.8);max-width:40ch}
@media(hover:hover){.iq .x:hover{transform:rotate(90deg)}.iq .opt:hover{transform:translateY(-3px)}.iq .opt:hover:after{opacity:1;transform:translateX(4px)}.iq .go:hover{filter:brightness(1.18)}}
@media(max-width:820px){.iq{padding:10px;place-items:end center}.iq .pn{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);max-height:calc(100dvh - 20px);border-radius:30px}
 .iq .side{padding:20px 20px 14px;gap:12px;box-shadow:inset 0 -1px 0 rgba(255,255,255,.1)}.iq .side .sub,.iq .side .to{display:none}.iq .side h2{font-size:1.25rem;padding-right:50px}
 .iq .steps{grid-auto-flow:column;grid-auto-columns:1fr;margin-top:0;gap:6px}.iq .steps li{padding:6px;font-size:0;gap:0;justify-content:center;border-radius:99px}.iq .steps li i{font-size:.78rem}.iq .steps li.on{font-size:.78rem;gap:8px;justify-content:flex-start}
 .iq .main{padding:20px 20px 22px;max-height:none}.iq .x{top:14px;right:14px}}
@media(max-width:520px){.iq .opts,.iq .fs{grid-template-columns:minmax(0,1fr)}.iq .opt{min-height:0;padding:14px 18px}.iq .opt small{margin-top:2px}.iq .go{padding:0 26px}.iq .q{padding-right:0}}
@media(prefers-reduced-motion:reduce){.iq,.iq .pn,.iq .st,.iq .done{animation:none}.iq *{transition-duration:.01s!important}}
`;

export default function InquiryModal({ isOpen, selectedCreator = null, onClose, type = null }) {
  if (typeof document === "undefined" || !isOpen) return null;
  return createPortal(<Inner onClose={onClose} type={type} creator={selectedCreator} />, document.body);
}

function Inner({ onClose, type, creator }) {
  const pre = !!creator || known(type);
  const [t, setT] = useState(() => (creator ? "hire" : norm(type)));
  const [step, setStep] = useState(pre ? 1 : 0);
  const [v, setV] = useState({ name: "", phone: "", email: "", company: "", hp: "", message: creator ? "I'd like to book " + creatorLabel(creator) + "." : "" });
  const [bad, setBad] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [first, setFirst] = useState("");
  const pn = useRef(null), stRef = useRef(null), back = useRef(null), mounted = useRef(false);
  const cur = TYPES.find((x) => x[0] === t) || TYPES[0];
  const reply = REPLY ? "within " + REPLY : "as soon as we can";
  const set = (k) => (e) => { setV((o) => ({ ...o, [k]: e.target.value })); if (bad[k]) setBad((b) => ({ ...b, [k]: false })); };

  // lock the page behind, keep the keyboard inside, close with Escape, give focus back
  useEffect(() => {
    back.current = document.activeElement;
    const body = document.body.style, was = body.overflow; body.overflow = "hidden";
    const key = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose && onClose(); }
      if (e.key === "Tab" && pn.current) {
        const all = [...pn.current.querySelectorAll("a[href],button:not([disabled]),input:not([tabindex='-1']),textarea")].filter((n) => n.offsetParent);
        if (!all.length) return; const a = all[0], z = all[all.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => { body.overflow = was; document.removeEventListener("keydown", key); back.current && back.current.focus && back.current.focus({ preventScroll: true }); };
  }, []);
  // each step: move focus to its first field
  useEffect(() => {
    const el = stRef.current && (stRef.current.querySelector("input:not([tabindex='-1']),textarea") || (state === "done" ? stRef.current : null));
    if (el) el.focus({ preventScroll: true });
    mounted.current = true;
  }, [step, state]);

  const light = (e) => {
    const g = e.target.closest ? e.target.closest(".pn,.opt,.fl input,.fl textarea") : null;
    [pn.current, g].forEach((n) => { if (n) { const r = n.getBoundingClientRect(); n.style.setProperty("--gx", e.clientX - r.left + "px"); n.style.setProperty("--gy", e.clientY - r.top + "px"); } });
  };

  const pick = (k) => { setT(k); setStep(1); };
  const check = (names) => {
    const form = stRef.current; const nb = {}; let first = null;
    names.forEach((n) => { const el = form.querySelector('[name="' + n + '"]'); if (el && !el.checkValidity()) { nb[n] = true; if (!first) first = el; } });
    setBad(nb); if (first) { first.focus(); return false; } return true;
  };
  const next = () => { if (check(["name", "phone", "email"])) setStep(2); };

  async function send(e) {
    e.preventDefault();
    if (!check(["message"])) return;
    if (v.hp) { setFirst("there"); setState("done"); return; } // spam trap (hidden field)
    const name = v.name.trim();
    setState("sending");
    try {
      if (!ENDPOINT) throw new Error("form endpoint not set");
      const res = await fetch(ENDPOINT, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Website enquiry: " + cur[1], enquiry_type: cur[1], team: cur[2], name, phone: v.phone, email: v.email, company: v.company, message: v.message, page: window.location.href }),
      });
      if (!res.ok) throw new Error("send failed");
      setFirst(name.split(/\s+/)[0] || "there"); setState("done");
      gtag("event", "generate_lead", { enquiry_type: cur[1] });
    } catch (err) { setState("error"); }
  }

  const onDone = state === "done";
  return (
    <div className="iq" role="presentation">
      <style>{CSS}</style>
      <div className="bd" onClick={onClose} aria-hidden="true" />
      <div className="pn" ref={pn} role="dialog" aria-modal="true" aria-labelledby="iq-h" onPointerMove={light}>
        <aside className="side">
          <div>
            <h2 id="iq-h">{onDone ? "Thanks, " + first + "." : "Send us an enquiry"}</h2>
            {!onDone && <p className="sub" style={{ marginTop: 10 }}>Tell us what you need and the right Influserv team will reply{REPLY ? " within " + REPLY : ""}.</p>}
          </div>
          <ol className="steps" aria-label="Progress">
            {STEPS.map((s, i) => <li key={s} className={onDone || i < step ? "ok" : i === step ? "on" : ""} aria-current={!onDone && i === step ? "step" : undefined}><i>{onDone || i < step ? "✓" : i + 1}</i>{s}</li>)}
          </ol>
          {step > 0 && <p className="to">Goes to<b>{cur[2]}</b></p>}
        </aside>
        <div className="main">
          <button type="button" className="x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg></button>
          {onDone ? (
            <div className="done" role="status" tabIndex={-1} ref={stRef}>
              <span className="ck" aria-hidden="true">✓</span>
              <p>Your enquiry has reached our {cur[2]} team, and we'll reply {reply}.</p>
              <button type="button" className="gb" onClick={onClose}>Close</button>
            </div>
          ) : step === 0 ? (
            <div className="st" key="s0" ref={stRef}>
              <h3 className="q" id="iq-q">What do you need?</h3>
              <div className="opts" role="group" aria-labelledby="iq-q">
                {TYPES.map(([k, label, team]) => <button key={k} type="button" className="opt" aria-pressed={t === k} onClick={() => pick(k)}><b>{label}</b><small>{team}</small></button>)}
              </div>
            </div>
          ) : step === 1 ? (
            <div className="st" key="s1" ref={stRef}>
              <h3 className="q">Your details</h3>
              <p className="hint">{cur[1]}</p>
              <div className="fs">
                <div className="fl"><input id="iq-name" name="name" type="text" placeholder="Name" autoComplete="name" required value={v.name} onChange={set("name")} className={bad.name ? "bad" : ""} /><label htmlFor="iq-name">Name</label></div>
                <div className="fl"><input id="iq-phone" name="phone" type="tel" inputMode="tel" placeholder="Phone (WhatsApp)" autoComplete="tel" required pattern="[0-9+\s\-()]{7,}" title="Enter a phone number, for example +91 98XXXXXXXX" value={v.phone} onChange={set("phone")} className={bad.phone ? "bad" : ""} /><label htmlFor="iq-phone">Phone (WhatsApp)</label></div>
                <div className="fl w"><input id="iq-email" name="email" type="email" placeholder="Email" autoComplete="email" required value={v.email} onChange={set("email")} className={bad.email ? "bad" : ""} /><label htmlFor="iq-email">Email</label></div>
                <div className="fl w"><input id="iq-co" name="company" type="text" placeholder="Company or brand" autoComplete="organization" value={v.company} onChange={set("company")} /><label htmlFor="iq-co">Company or brand</label>{!v.company && <span className="opn" aria-hidden="true">optional</span>}</div>
              </div>
              <div className="nav">
                <button type="button" className="gb" onClick={() => setStep(0)}>← Back</button>
                <button type="button" className="go" onClick={next}>Next →</button>
              </div>
            </div>
          ) : (
            <form className="st" key="s2" ref={stRef} onSubmit={send} noValidate aria-busy={state === "sending"}>
              <h3 className="q">Your message</h3>
              <div className="sum" aria-label="Your details"><span>{cur[1]}</span><span>{v.name}</span><span>{v.phone}</span></div>
              <div className="fs" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
                <div className="fl"><textarea id="iq-msg" name="message" placeholder="Message" required value={v.message} onChange={set("message")} className={bad.message ? "bad" : ""} /><label htmlFor="iq-msg">Message</label></div>
              </div>
              <div className="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={v.hp} onChange={set("hp")} /></label></div>
              {state === "error" && <p className="err" role="alert">Sorry, we couldn't send your enquiry just now. Please try again or <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => gtag("event", "whatsapp_click")}>message us on WhatsApp</a>, or email <a href={"mailto:" + EMAIL}>{EMAIL}</a>.</p>}
              <div className="nav">
                <button type="button" className="gb" onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className="go" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}