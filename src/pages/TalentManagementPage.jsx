import { useEffect, useRef, useState } from "react";

/* INFLUSERV TALENTS page content only (no header / footer).
   Same family as the Home and Social pages: black / pink / white, Anton + Plus Jakarta.
   Plain React, no extra libraries. Pass onOpenInquiry to open your inquiry modal. */
/* ── SEO for /talent ("Influserv Collective Website SEO & Content Changes", Part 2 §2 + Steps 3, 4, 6) ──
   If the shared <Seo path="/talent" /> component from src/seo.ts exists, use it instead of the
   <title>/<meta>/<link> tags rendered below, so nothing is duplicated. React 19 moves these tags into <head>
   automatically; on React 18, wrap them in <Helmet> from react-helmet-async.
   Primary keyword: modelling agency · Secondary: modelling agency in Kerala, artist management company.
   Nothing marked [CONFIRM] may go live: replace it with the real fact, or remove that sentence. */
const DOMAIN = "https://influservcollective.com"; // [CONFIRM] final domain (same as the Talent Management page)
const PAGE = {
  path: "/talent",
  title: "Modelling Agency & Artist Management in Kerala | Influserv",
  description: "Influserv Talents gives models, actors, influencers and artists exclusive long-term management: branding, brand endorsements and career growth.",
  image: "/og/default.jpg", // 1200 × 630 JPG under 200 KB in public/og/
};
const PAGE_URL = DOMAIN + PAGE.path;
const APPLY_URL = "/contact?type=talent"; // PDF destination for every "Apply" button

/* "What artist management includes" (shown on the agreement paper) */
const INCLUDES = [
  ["Personal branding", "positioning, bio, social media direction and a consistent look."],
  ["Portfolio", "professional shoots and a model or actor portfolio that casting teams want to see."],
  ["Brand endorsements", "we pitch our talent to brands and agencies, and negotiate fees and contracts."],
  ["Career planning", "a 6–12 month plan for the work, platforms and partnerships that move each career forward."],
  ["Visibility", "features on Influserv Social's news and reels channels, and places in our fashion shows and events."],
];

/* "How signing with our modelling agency works" */
const STEPS = [
  ["Apply", "Send your photos, social links and a short note through the contact form."],
  ["Meet", "If there's a fit, we invite you to meet our team in Kochi or online [CONFIRM]."],
  ["Agree", "We agree the terms of an exclusive management agreement, including duration and commission [CONFIRM]."],
  ["Grow", "Your manager builds your plan, portfolio and brand pitches, and reviews progress with you regularly."],
];

/* FAQs: same array drives the visible FAQ and the FAQPage schema */
const FAQS = [
  { q: "How do I join a modelling agency in Kerala?", a: "Apply through Influserv Talents' contact form with recent photos, your height and measurements for modelling, and your social media links. If your profile fits, we invite you to a meeting before offering a management agreement." },
  // [CONFIRM the joining-fee policy] The PDF gives this as a suggested answer, only if it is true. Change or remove it before launch.
  { q: "Do you charge models a fee to sign?", a: "[CONFIRM] No. Influserv Talents does not charge a joining fee. We earn a commission on the work we secure for you, agreed in writing before you sign." },
  { q: "What is the difference between a modelling agency and artist management?", a: "A modelling agency mainly finds bookings for models. Artist management goes further: it builds a person's brand, plans their career and handles endorsements across modelling, acting and social media. Influserv Talents does both." },
  { q: "Do I need a portfolio before applying?", a: "No. Clear, recent photos taken on a phone in natural light are enough to apply. If we sign you, we help you build a professional portfolio." },
];

/* Schema (Step 6): Service, BreadcrumbList, FAQPage.
   No Organization @id exists in this codebase yet, so the provider is named inline.
   When the shared Organization schema (Step 6a) is added, switch provider to { "@id": DOMAIN + "/#org" }. */
const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Model and artist management",
    description: "Exclusive long-term management for models, actors, influencers and artists.",
    url: PAGE_URL,
    provider: { "@type": "Organization", name: "Influserv Collective", url: DOMAIN + "/" },
    areaServed: ["Kerala", "India"],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" },
      { "@type": "ListItem", position: 2, name: "Influserv Talents", item: PAGE_URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap');
:root{--pk:#F2579A;--bl:#FFDCEA;--an:Anton,'Plus Jakarta Sans',sans-serif;--sf:'Instrument Serif',serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:#050505;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}button{font:inherit}
:focus-visible{outline:3px solid var(--pk);outline-offset:3px}
.pad{padding-inline:clamp(18px,4.5vw,64px)}.sx{padding-block:110px}
h1.an,h2.an{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:99px;background:var(--pk);color:#fff;font-weight:700;font-size:.9rem;border:2px solid var(--pk);transition:.3s;cursor:pointer}
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}@keyframes fy{50%{translate:0 -12px}}@keyframes sp{to{rotate:360deg}}

/* hero */
.th{position:relative;min-height:100vh;display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center;overflow:hidden;background:radial-gradient(50% 55% at 72% 50%,rgba(242,87,154,.35),transparent 70%),#050505;padding-block:110px 80px}
.th .tx{position:relative;z-index:3}.th h1{margin-bottom:22px}.th p{max-width:46ch;opacity:.78;margin-bottom:30px}.th .row{display:flex;gap:12px;flex-wrap:wrap}
.stg{position:relative;display:grid;place-items:center}
.arch{position:relative;width:min(100%,420px);aspect-ratio:3/4;border-radius:999px 999px 24px 24px;overflow:hidden;border:2px solid rgba(255,255,255,.85);box-shadow:0 40px 90px -20px rgba(242,87,154,.65);transform:perspective(1000px) rotateY(calc(var(--mx,0) * 10deg)) rotateX(calc(var(--my,0) * -8deg));transition:transform .25s ease-out}
.arch img{width:100%;height:100%;object-fit:cover}
.bdg{position:absolute;left:2%;bottom:6%;width:132px;height:132px;z-index:4}
.bdg svg{width:100%;height:100%;animation:sp 18s linear infinite;transform-origin:50% 50%}.bdg text{font:800 10.5px 'Plus Jakarta Sans';letter-spacing:.2em;fill:#fff}
.bdg b{position:absolute;inset:0;display:grid;place-items:center;font:400 1.9rem var(--an);color:#fff}
.tg2{position:absolute;z-index:4;background:#fff;color:#000;border-radius:14px;padding:9px 15px;font-size:.72rem;font-weight:800;box-shadow:5px 5px 0 var(--pk);animation:fy 6s ease-in-out infinite}

/* comp cards */
.cmp{background:#f4efea;color:#0f0b12}
.cmp .g{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;margin-top:30px}
.fan{position:relative;height:min(600px,74vh)}
.cd2{all:unset;box-sizing:border-box;position:absolute;left:50%;top:50%;width:clamp(210px,24vw,290px);background:#fff;padding:10px;box-shadow:0 24px 50px -16px rgba(15,11,18,.5);cursor:pointer;display:flex;flex-direction:column;gap:6px;transition:transform .75s cubic-bezier(.2,.8,.2,1),opacity .5s}
.cd2:focus-visible{outline:3px solid var(--pk)}
.cd2 .m{aspect-ratio:4/5;overflow:hidden}.cd2 .m img{width:100%;height:100%;object-fit:cover}
.cd2 .s{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.cd2 .s img{aspect-ratio:1/1;object-fit:cover;width:100%}
.cd2 .c{display:flex;justify-content:space-between;align-items:baseline;padding:4px 2px 2px;gap:6px}.cd2 .c b{font:400 1.5rem var(--an);text-transform:uppercase}.cd2 .c span{font-size:.54rem;font-weight:800;letter-spacing:.12em;color:#c2185b;text-align:right}
.dt h3{font:400 clamp(2.6rem,5.4vw,4.6rem)/.95 var(--an);text-transform:uppercase;margin-bottom:14px}.dt p.d{max-width:46ch;opacity:.72}
.dt ul{list-style:none;margin:24px 0 28px}.dt li{padding:13px 0;border-top:1px solid rgba(15,11,18,.2);font-weight:600;display:flex;gap:14px}.dt li:last-child{border-bottom:1px solid rgba(15,11,18,.2)}.dt li:before{content:"+";color:var(--pk);font-weight:800}
.dt .ar{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.dt .ar button{all:unset;cursor:pointer;width:46px;height:46px;border-radius:50%;border:2px solid #0f0b12;display:grid;place-items:center;font-weight:800;transition:.3s}.dt .ar button:hover{background:#0f0b12;color:#fff}.dt .ar button:focus-visible{outline:3px solid var(--pk)}
.dt .ar .btn{margin-left:10px}

/* how we work: words fill with photos */
.opm{background:#050505}
.opm .row{display:flex;align-items:center;justify-content:space-between;gap:24px;border-top:1px solid rgba(255,255,255,.2)}.opm .row:last-of-type{border-bottom:1px solid rgba(255,255,255,.2)}
.wd{position:relative;display:inline-block;font:400 clamp(4rem,16vw,14rem)/1.02 var(--an);text-transform:uppercase;cursor:default}
.wd .o{-webkit-text-stroke:2px rgba(255,255,255,.7);color:transparent;display:block}
.wd .f{position:absolute;left:0;top:0;display:block;background-size:cover;background-position:center 30%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;clip-path:inset(0 100% 0 0);transition:clip-path .9s cubic-bezier(.7,0,.2,1)}
.row.on .f{clip-path:inset(0 0 0 0)}
.opm .mt{max-width:30ch;text-align:right;opacity:.85}.opm .mt b{display:block;font:italic 400 clamp(1.1rem,2vw,1.6rem) var(--sf);color:var(--pk);margin-bottom:4px}.opm .mt span{font-size:.88rem}

/* long game */
.bnd{background:var(--pk);color:#000}
.bnd .g{display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:center}
.bnd .big{font:400 clamp(8rem,26vw,22rem)/.8 var(--an)}.bnd .big small{font:400 clamp(2rem,6vw,5rem) var(--an)}
.bnd p{max-width:44ch;font-weight:600;font-size:1.05rem}.bnd .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.bnd .chips span{border:2px solid #000;border-radius:99px;padding:8px 18px;font-weight:800;font-size:.82rem}

/* contract */
.ctr{background:#050505}
.paper{max-width:780px;margin:50px auto 0;background:#fbf8f3;color:#0f0b12;border-radius:6px;padding:clamp(26px,5vw,58px);box-shadow:0 40px 90px -20px rgba(242,87,154,.4);transform:rotate(-1deg)}
.paper h3{font:italic 400 clamp(1.8rem,3.4vw,2.6rem) var(--sf);margin-bottom:6px}.paper .sb{font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;font-weight:800;opacity:.5;margin-bottom:24px}
.cl{display:grid;grid-template-columns:42px 1fr 30px;gap:14px;align-items:center;padding:16px 0;border-top:1px solid rgba(15,11,18,.16)}
.cl .nn{font:400 1.3rem var(--an);color:#c2185b}.cl p{font-weight:600}
.cl .tk{width:26px;height:26px;border-radius:50%;border:2px solid #0f0b12;display:grid;place-items:center;font-size:.8rem;color:transparent;transition:.5s .3s}.cl.in .tk{background:var(--pk);border-color:var(--pk);color:#fff}
.sig{display:flex;justify-content:space-between;align-items:flex-end;margin-top:26px;border-top:2px solid #0f0b12;padding-top:16px;gap:20px;flex-wrap:wrap}
.sig svg{width:min(260px,58%);height:70px;overflow:visible}.sig path{fill:none;stroke:var(--pk);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.2s cubic-bezier(.5,0,.2,1)}.sig.in path{stroke-dashoffset:0}
.stamp{font:400 2rem var(--an);letter-spacing:.06em;color:var(--pk);border:3px solid var(--pk);padding:2px 14px;border-radius:6px;transform:rotate(-8deg) scale(2.2);opacity:0;transition:transform .5s cubic-bezier(.3,1.6,.5,1) 2.1s,opacity .2s 2.1s}.sig.in .stamp{transform:rotate(-8deg);opacity:1}
.ctr .note{max-width:780px;margin:22px auto 0;font-size:.78rem;opacity:.55;text-align:center}

/* ways in */
.wy{background:#fff;color:#0f0b12}
.wy .g{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:44px}
.wc{border:2px solid #0f0b12;border-radius:22px;padding:34px;display:flex;flex-direction:column;gap:16px;justify-content:space-between;min-height:290px;transition:.4s}.wc:hover{background:#0f0b12;color:#fff;transform:translateY(-6px)}
.wc .n{font:400 4rem/.8 var(--an);color:var(--pk)}.wc h3{font:400 2rem var(--an);text-transform:uppercase;margin-bottom:8px}.wc p{opacity:.8;max-width:44ch;font-size:.95rem}
.cpr{margin-top:70px;display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #0f0b12}
.cpr a{padding:26px 26px 10px 0;display:block;transition:color .3s}.cpr a+a{padding-left:26px;border-left:1px solid rgba(15,11,18,.2)}.cpr a:hover{color:var(--pk)}
.cpr small{font-size:.62rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#c2185b}.cpr b{display:block;font:400 1.9rem var(--an);text-transform:uppercase;margin:6px 0 12px}.cpr dl{font-size:.84rem;display:grid;grid-template-columns:82px 1fr;gap:5px 10px}.cpr dt{opacity:.5;font-weight:700}.cpr dd{font-weight:600}
.cpr .here{display:inline-block;background:#0f0b12;color:#fff;font-size:.6rem;letter-spacing:.14em;padding:4px 10px;border-radius:99px;margin-left:8px;vertical-align:middle}

/* cta */
.ct{background:#050505;text-align:center;padding-block:130px}
.ct h2{max-width:11em;margin:0 auto 26px}.ct p{max-width:48ch;margin:0 auto 30px;opacity:.78}.ct .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.ct .sm{margin-top:26px;font-size:.9rem;opacity:.7}.ct .sm a{border-bottom:1.5px solid var(--pk);font-weight:700}

@media(max-width:900px){
 .th{grid-template-columns:1fr;padding-block:100px 70px}.arch{width:min(76%,340px)}.bdg{width:104px;height:104px}
 .cmp .g,.wy .g,.bnd .g{grid-template-columns:1fr}.fan{height:430px}.cpr{grid-template-columns:1fr}.cpr a+a{padding-left:0;border-left:0;border-top:1px solid rgba(15,11,18,.2)}
 .opm .mt{display:none}.cl{grid-template-columns:34px 1fr 26px}
}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tg2,.bdg svg{animation:none}}

/* ── added for SEO content: new elements only, existing rules above are unchanged ── */
.th .bcr{position:absolute;z-index:4;top:clamp(78px,11vh,96px);left:clamp(18px,4.5vw,64px);font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.bcr ol{list-style:none;display:flex;gap:10px;align-items:center}.bcr li+li:before{content:"›";margin-right:10px;color:var(--pk)}.bcr a{opacity:.7;transition:opacity .3s}.bcr a:hover{opacity:1}
.th .slg{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em;margin-bottom:22px}
.cmp .intro{max-width:52ch;opacity:.72;margin-top:16px}
.ctr .intro{max-width:52ch;margin:18px auto 0;text-align:center;opacity:.78}
.cl p b{font-weight:800}
.sgn{background:#f4efea;color:#0f0b12}
.sgn .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap}
.stp4{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:50px;counter-reset:s}
.stp4 li{position:relative;background:#fff;border:2px solid #0f0b12;border-radius:24px;padding:28px 24px 26px;transition:transform .4s,background .4s,color .4s}
.stp4 li:hover{background:#0f0b12;color:#fff;transform:translateY(-6px)}
.stp4 li:not(:last-child):after{content:"→";position:absolute;right:-14px;top:30px;z-index:2;width:26px;height:26px;border-radius:50%;background:var(--pk);color:#fff;display:grid;place-items:center;font-weight:800;font-size:.8rem}
.stp4 .n{font:400 3.6rem/.8 var(--an);color:var(--pk)}.stp4 b{display:block;font:400 1.8rem var(--an);text-transform:uppercase;margin:16px 0 8px}.stp4 p{font-size:.9rem;opacity:.8}
.wy .vs{margin-top:90px;display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:end}.wy .vs p{max-width:52ch;opacity:.8}
.ftd{background:#050505}
.ftd .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap}
.ftd .note{margin-top:18px;max-width:60ch;font-size:.82rem;opacity:.55}
.fqs{background:#fff;color:#0f0b12}
.fq{margin-top:40px;border-top:1px solid rgba(15,11,18,.2)}
.fq details{border-bottom:1px solid rgba(15,11,18,.2)}
.fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0}
.fq summary::-webkit-details-marker{display:none}
.fq summary h3{font:400 clamp(1.3rem,2.4vw,1.9rem)/1.1 var(--an);text-transform:uppercase}
.fq summary:after{content:"+";flex:none;font:800 1.5rem/1 'Plus Jakarta Sans',sans-serif;color:var(--pk);transition:transform .3s}
.fq details[open] summary:after{transform:rotate(45deg)}
.fq details p{max-width:62ch;padding-bottom:22px;opacity:.75}
@media(max-width:900px){.stp4{grid-template-columns:1fr 1fr}.stp4 li:after{display:none}.wy .vs{grid-template-columns:1fr;gap:16px;margin-top:60px}}
@media(max-width:520px){.stp4{grid-template-columns:1fr}}
`;

// "Who we represent": the PDF's four kinds of talent (descriptions = PDF copy). Bullet points are the page's existing ones.
// [CONFIRM] Images are samples; replace them with photos of signed talent, with each person's consent.
const TYPES = [
  { n: "Models", ap: "a model", imgs: [IM.hero, IM.k, IM.b, IM.i], d: "Fashion, commercial, print and runway models, including new faces developed through our Talent Academy.", pts: ["Personal branding and public image", "Brand endorsements and paid opportunities", "Booking, negotiation and contracting"] },
  { n: "Actors", ap: "an actor", imgs: [IM.g, IM.f, IM.j, IM.h], d: "Film, web series and ad film actors looking for roles and brand work.", pts: ["Career planning and talent development", "Identifying suitable opportunities", "Booking enquiries and coordination"] },
  { n: "Influencers and creators", ap: "a creator", imgs: [IM.b, IM.a, IM.i, IM.d], d: "Instagram and YouTube creators in fashion, beauty, lifestyle, food, travel, tech and comedy, including Malayalam creators.", pts: ["Social media strategy", "Brand endorsements", "Negotiations and contracting"] },
  { n: "Artists", ap: "an artist", imgs: [IM.e, IM.d, IM.h, IM.g], d: "Anchors, hosts, dancers, musicians and performers for events and campaigns.", pts: ["Professional positioning", "Talent development", "Paid opportunities and coordination"] },
];
const OP = [
  ["Build", "A sustainable professional profile", "Personal branding, positioning and public image.", IM.hero],
  ["Find", "The right opportunities", "Identified for each person, not pulled from a list.", IM.c],
  ["Negotiate", "Commercial engagements", "Endorsements, partnerships and contracts.", IM.d],
  ["Manage", "Agreed parts of your career", "Day to day, through a long-term relationship.", IM.k],
];

export default function InfluservTalents({ onOpenInquiry }) {
  const root = useRef(null);
  const [ti, setTi] = useState(0), [cn, setCn] = useState(0);

  useEffect(() => {
    const el = root.current, qa = (s) => [...el.querySelectorAll(s)];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.35 });
    qa(".rv,.cl,.sig").forEach((n) => io.observe(n));
    const rows = qa(".opm .row"); let raf = 0, lc = -1;
    const tick = () => { raf = 0; const vh = innerHeight; let best = 0, bd = 1e9; rows.forEach((r, i) => { const b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh / 2); if (d < bd) { bd = d; best = i; } }); if (best !== lc) { lc = best; setCn(best); } };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const mv = (e) => { const r = e.currentTarget.getBoundingClientRect(); root.current.style.setProperty("--mx", (e.clientX - r.left) / r.width - 0.5); root.current.style.setProperty("--my", (e.clientY - r.top) / r.height - 0.5); };
  const talk = () => (onOpenInquiry ? onOpenInquiry("Influserv Talents") : (location.href = "mailto:hello@influserv.com"));
  // "Apply" buttons are real links to /contact?type=talent (crawlable, per the PDF).
  // If the inquiry modal is passed in, it opens instead and the link is not followed.
  const apply = (e) => { if (onOpenInquiry) { e.preventDefault(); talk(); } };
  const T = TYPES[ti], n = TYPES.length;

  return (
    <div ref={root}>
      {/* SEO head tags (Step 3) */}
      <title>{PAGE.title}</title>
      <meta name="description" content={PAGE.description} />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Influserv Collective" />
      <meta property="og:title" content={PAGE.title} />
      <meta property="og:description" content={PAGE.description} />
      <meta property="og:url" content={PAGE_URL} />
      <meta property="og:image" content={DOMAIN + PAGE.image} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      {SCHEMA.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <style>{CSS}</style>
      <main>
        {/* HERO */}
        <section className="th pad">
          <nav className="bcr" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Influserv Talents</li></ol></nav>
          <div className="tx">
            <h1 className="lab" style={{ margin: "0 0 14px" }}>Modelling Agency and Artist Management in Kerala</h1>
            <div className="slg">Represented. Not just listed.</div>
            <p>Influserv Talents is the modelling agency and artist management division of Influserv Collective. We give models, actors, influencers and artists exclusive, long-term management from our base in Kochi, Kerala [CONFIRM], and represent them to brands across India. Our job is to build careers, not just fill bookings: we shape each person's brand, find the right endorsements and plan the next step.</p>
            <div className="row"><a className="btn" href={APPLY_URL} onClick={apply}>Apply to join Influserv Talents →</a><a className="btn o" href="/creators">Hiring talent? See our roster →</a></div>
          </div>
          <div className="stg" onMouseMove={mv}>
            <div className="arch"><img src={U(IM.hero, 1000)} alt="Model represented by Influserv Talents" /></div>
            <div className="bdg" aria-hidden="true">
              <svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="64" fill="#F2579A" /><defs><path id="cp" d="M65,65 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs><text><textPath href="#cp">EXCLUSIVE ✦ LONG-TERM ✦ MANAGED ✦ </textPath></text></svg>
              <b>2yr+</b>
            </div>
            {[["Models", "4%", "16%"], ["Actors", "78%", "8%"], ["Creators", "84%", "46%"], ["Influencers", "2%", "46%"], ["Artists", "70%", "84%"]].map(([t, x, y], i) => <span className="tg2" key={t} style={{ left: x, top: y, animationDelay: -i * 1.1 + "s" }}>{t}</span>)}
          </div>
        </section>

        {/* WHO: comp cards */}
        <section className="sx pad cmp" id="types">
          <h2 className="an rv">Who we represent</h2>
          <p className="intro">We manage four kinds of talent, each with a dedicated manager [CONFIRM].</p>
          <div className="g">
            <div className="fan">
              {TYPES.map((t, i) => {
                const d = i - ti;
                return (
                  <button className="cd2" key={t.n} aria-label={t.n} aria-pressed={i === ti} onClick={() => setTi(i)}
                    style={{ transform: `translate(-50%,-50%) translateX(${d * 76}px) rotate(${d * 8}deg) scale(${1 - Math.abs(d) * 0.06})`, zIndex: 10 - Math.abs(d), opacity: Math.abs(d) > 2 ? 0 : 1 }}>
                    <span className="m"><img src={U(t.imgs[0], 600)} alt="" loading="lazy" /></span>
                    <span className="s">{t.imgs.slice(1).map((im, k) => <img key={k} src={U(im, 200)} alt="" loading="lazy" />)}</span>
                    <span className="c"><b>{t.n}</b><span>INFLUSERV TALENTS</span></span>
                  </button>
                );
              })}
            </div>
            <div className="dt" key={ti}>
              <h3>{T.n}</h3>
              <p className="d">{T.d}</p>
              <ul>{T.pts.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="ar"><button aria-label="Previous" onClick={() => setTi((ti + n - 1) % n)}>←</button><button aria-label="Next" onClick={() => setTi((ti + 1) % n)}>→</button><button className="btn" style={{ all: "unset" }} />
                <a className="btn" href={APPLY_URL} onClick={apply}>Apply as {T.ap} →</a></div>
            </div>
          </div>
        </section>

        {/* HOW WE WORK: words fill with photos */}
        <section className="sx pad opm" id="how">
          <span className="lab">How we work with each signed talent</span>
          <h2 className="an rv" style={{ marginBottom: 40 }}>One person at a time</h2>
          <div>{OP.map(([w, h, d, im], i) => (
            <div className={"row" + (cn === i ? " on" : "")} key={w} onMouseEnter={() => setCn(i)}>
              <span className="wd"><span className="o" aria-hidden="true">{w}</span><span className="f" aria-hidden="true" style={{ backgroundImage: `url(${U(im, 900)})` }}>{w}</span></span>
              <div className="mt"><b>{h}</b><span>{d}</span></div>
            </div>))}</div>
        </section>

        {/* THE LONG GAME */}
        <section className="sx pad bnd">
          <div className="g">
            <div className="big rv">2<small>yr+</small></div>
            <div className="rv" style={{ "--d": ".1s" }}>
              <h2 className="an" style={{ marginBottom: 18 }}>A long-term commitment</h2>
              <p>Agreements typically carry a minimum commitment of two years, subject to mutually agreed contractual terms. The focus is on long-term representation, so your profile, opportunities and commercial deals can grow together.</p>
              <div className="chips"><span>Exclusive</span><span>Ongoing relationship</span><span>Mutually agreed terms</span></div>
            </div>
          </div>
        </section>

        {/* HOW SIGNING WORKS (new content from the SEO brief) */}
        <section className="sx pad sgn" id="signing">
          <div className="top">
            <div><span className="lab" style={{ color: "#c2185b" }}>Four steps</span><h2 className="an rv">How signing with our modelling agency works</h2></div>
            <a className="btn" href={APPLY_URL} onClick={apply}>Apply to join Influserv Talents →</a>
          </div>
          <ol className="stp4">{STEPS.map(([t, d], i) => <li key={t} className="rv" style={{ "--d": i * 0.1 + "s" }}><div className="n">0{i + 1}</div><b>{t}</b><p>{d}</p></li>)}</ol>
        </section>

        {/* WHAT'S IN IT: the agreement */}
        <section className="sx pad ctr" id="agreement">
          <h2 className="an rv" style={{ textAlign: "center" }}>What artist management includes</h2>
          <p className="intro">Artist management at Influserv covers everything around the work, so talent can focus on the work itself.</p>
          <div className="paper">
            <h3>Representation &amp; management</h3>
            <div className="sb">An illustration of what we handle for signed talent</div>
            {INCLUDES.map(([t, d], i) => <div className="cl" key={t}><span className="nn">0{i + 1}</span><p><b>{t}:</b> {d}</p><span className="tk" aria-hidden="true">✓</span></div>)}
            <div className="sig">
              <svg viewBox="0 0 260 70" aria-hidden="true"><path pathLength="1" d="M6 52 C24 6 44 6 38 44 S22 74 58 30 S92 4 100 40 S128 62 150 22 S176 12 188 44 L254 36" /></svg>
              <span className="stamp">SIGNED</span>
            </div>
          </div>
          <p className="note">Illustration only. The actual terms are agreed individually with each person.</p>
        </section>

        {/* WAYS IN */}
        <section className="sx pad wy" id="join">
          <h2 className="an rv">Two ways in</h2>
          <div className="g">
            <div className="wc rv"><div><div className="n">01</div><h3>Apply directly</h3><p>Tell us about yourself and what you want your career to become. If it is the right fit, we discuss representation and agree the terms together.</p></div><a className="btn" style={{ width: "fit-content" }} href={APPLY_URL} onClick={apply}>Apply to join Influserv Talents →</a></div>
            <div className="wc rv" style={{ "--d": ".1s" }}><div><div className="n">02</div><h3>Start at the Academy</h3><p>Academy participants may be introduced to Influserv Talents, subject to suitability, consent and separate representation terms. Completing a course does not automatically create an agreement.</p></div><a className="btn" style={{ width: "fit-content" }} href="/academy">See the Academy →</a></div>
          </div>
          <div className="vs">
            <h2 className="an rv">Influserv Talents or Talent Management?</h2>
            <p>Influserv Talents is exclusive and long term: we manage your whole career. Talent Management books freelance and non-exclusive talent for single jobs. If you're not ready to sign exclusively, you can still be booked through Talent Management.</p>
          </div>
          <div className="cpr">
            <a href="/talent"><small>Exclusive <span className="here">YOU ARE HERE</span></small><b>Talents</b><dl><dt>Works with</dt><dd>Exclusively signed talent</dd><dt>Relationship</dt><dd>Long-term agreement</dd><dt>Outcome</dt><dd>Career growth and representation</dd></dl></a>
            <a href="/talent-management"><small>Open market</small><b>Talent Management</b><dl><dt>Works with</dt><dd>Freelancers and non-exclusive talent</dd><dt>Relationship</dt><dd>Per assignment or booking</dd><dt>Outcome</dt><dd>Client requirements fulfilled</dd></dl></a>
            <a href="/academy"><small>Training</small><b>Talent Academy</b><dl><dt>Works with</dt><dd>Aspiring and developing talent</dd><dt>Relationship</dt><dd>Per course or workshop</dd><dt>Outcome</dt><dd>Skills and readiness</dd></dl></a>
          </div>
        </section>

        {/* FEATURED TALENT */}
        <section className="sx pad ftd">
          <div className="top">
            <h2 className="an rv">Featured talent</h2>
            <a className="btn" href="/creators">Meet all our models &amp; influencers →</a>
          </div>
          <p className="note">[CONFIRM: 3 to 6 real roster cards: photo, name, category, one line, link to profile.]</p>
        </section>

        {/* FAQ: answers stay in the HTML when collapsed; same FAQS array feeds the FAQPage schema */}
        <section className="sx pad fqs">
          <h2 className="an rv">Frequently asked questions</h2>
          <div className="fq">
            {FAQS.map(({ q, a }) => (
              <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="sx pad ct">
          <h2 className="an rv">Ready to build your career?</h2>
          <p className="rv">Tell us about yourself and our talent team will get back to you.</p>
          <div className="row rv"><a className="btn" href={APPLY_URL} onClick={apply}>Apply to Influserv Talents →</a><a className="btn o" href="/creators">Meet our creators</a></div>
          <p className="sm rv">Prefer to stay independent? <a href="/talent-management">See Talent Management</a>.</p>
        </section>
      </main>
    </div>
  );
}