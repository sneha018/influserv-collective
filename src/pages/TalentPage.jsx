import { useEffect, useRef, useState } from "react";

/* INFLUSERV TALENT MANAGEMENT page content only (no header / footer).
   Content comes from https://influservcollective.com/profile/ (verified talent, categories,
   creative minds, director, strengths, why choose us, featured profiles, testimonials, contact).
   Same family as Home / Social / Talents: black / pink / white, Anton + Plus Jakarta.
   Plain React, no extra libraries. Pass onOpenInquiry to open your inquiry modal. */
/* ── SEO for /talent-management ──
   Primary keyword: casting agency · Secondary: talent management agency, talent agency, celebrity management company.
   If the shared <Seo path="/talent-management" /> component exists, use it instead of the head tags rendered below,
   so nothing is duplicated. React 19 moves these tags into <head> automatically; on React 18, wrap them in <Helmet>. */
const DOMAIN = "https://influservcollective.com";
const PAGE = {
  path: "/talent-management",
  title: "Casting & Talent Management Agency in India | Influserv",
  description: "Casting agency for brands, ad agencies and productions. We source and book models, actors, influencers and celebrities across Kerala and India.",
  image: "/og/default.jpg", // 1200 × 630 JPG under 200 KB in public/og/
};
const PAGE_URL = DOMAIN + PAGE.path;
const BOOK_URL = "/contact?type=booking";

/* "Talent we book" */
const BOOK = [
  ["Models", "Fashion, commercial, print, runway and promotional models, including Kerala models for regional campaigns."],
  ["Actors", "Actors for ad films, web series, corporate films and short films."],
  ["Influencers", "Nano to celebrity creators on Instagram and YouTube across different niches and languages."],
  ["Artists and performers", "Dancers, musicians, stand-up comedians and live performers."],
  ["Anchors and hosts", "Hosts for product launches, award nights, corporate events and live shows."],
  ["Celebrities", "Film and television personalities for endorsements, appearances and brand campaigns."],
];

/* "Who we work with" */
const CLIENTS = [
  "Brands running their own marketing campaigns.",
  "Advertising agencies casting talent for their clients.",
  "Film and advertising production houses.",
  "Event companies looking for models, hosts and performers.",
];

/* "How talent booking works" (no turnaround times promised) */
const STEPS = [
  ["Share your brief", "Tell us about your project, dates, location, budget and desired talent profile."],
  ["Get a shortlist", "We curate suitable talent profiles with photos and relevant details."],
  ["Audition or look test", "We arrange auditions, look tests or video calls when required."],
  ["Confirm the booking", "We coordinate talent confirmation, contracts and payment arrangements."],
  ["On-set coordination", "We help coordinate call times, travel and on-set requirements."],
];

/* "Celebrity management and endorsements" */
const CELEB = ["Brand endorsements", "Campaign shoots", "Store openings", "Event appearances", "Promotional activities"];

/* FAQs: same array drives the visible FAQ and the FAQPage schema (text matches exactly) */
const FAQS = [
  { q: "What types of talent can I book through Influserv?", a: "You can book models, actors, influencers, artists and performers, anchors and hosts, and celebrities. That includes fashion, commercial, print, runway and promotional models; actors for ad films, web series, corporate films and short films; nano to celebrity creators on Instagram and YouTube; dancers, musicians, stand-up comedians and live performers; hosts for launches, award nights, corporate events and live shows; and film and television personalities." },
  { q: "Does Influserv work with freelance and non-exclusive talent?", a: "Yes. Talent Management works with freelance and non-exclusive talent, which gives brands and production teams a wider choice for every project." },
  { q: "Can I book talent for projects outside Kerala?", a: "Yes. We source and book talent for shoots, ad films, events and campaigns across Kerala and India. Share your project location and dates in your brief and we will shortlist suitable talent." },
  { q: "Can Influserv arrange auditions and look tests?", a: "Yes. When a project needs it, we arrange auditions, look tests or video calls with shortlisted talent before the booking is confirmed." },
];

/* Schema: Service, BreadcrumbList, FAQPage.
   No Organization schema @id exists in this codebase yet, so the provider is named inline instead of referenced. */
const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Casting and talent booking",
    description: "Casting and booking of models, actors, influencers and celebrities for brands and productions.",
    url: PAGE_URL,
    provider: { "@type": "Organization", name: "Influserv Collective", url: DOMAIN + "/" },
    areaServed: ["Kerala", "India"],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" },
      { "@type": "ListItem", position: 2, name: "Talent Management", item: PAGE_URL },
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
const SITE = "https://influservcollective.com/profile/";
const A = (f) => encodeURI(SITE + "assets/images/" + f); // your own images on the live site

// uses the real image; if it fails to load, falls back to a placeholder photo
function Im({ src, fb, alt = "", ...p }) {
  return <img src={src} alt={alt} loading="lazy" onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = 1; e.currentTarget.src = U(fb, 900); } }} {...p} />;
}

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
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}.btn.k{background:#0f0b12;border-color:#0f0b12}.btn.k:hover{background:var(--pk);border-color:var(--pk);color:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}@keyframes fy{50%{translate:0 -12px}}@keyframes pu{50%{transform:scale(1.6);opacity:.4}}

/* hero */
.hm{position:relative;min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding-block:130px 50px;background:#050505}
.hm .hv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
.hm:before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#050505 4%,rgba(5,5,5,.2) 55%,rgba(5,5,5,.7)),radial-gradient(50% 50% at 75% 40%,rgba(242,87,154,.3),transparent 70%);z-index:1}
.hm>*:not(video){position:relative;z-index:2}
.hm h1{max-width:9.5em;margin:6px 0 20px}.hm p{max-width:50ch;opacity:.82;margin-bottom:28px}.hm .row{display:flex;gap:12px;flex-wrap:wrap}
.hm .cats{display:flex;gap:8px;flex-wrap:wrap;margin-top:50px}.hm .cats a{border:1px solid rgba(255,255,255,.4);border-radius:99px;padding:9px 18px;font-size:.8rem;font-weight:700;backdrop-filter:blur(8px);background:rgba(0,0,0,.35);transition:.3s}.hm .cats a:hover{background:var(--pk);border-color:var(--pk)}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 34s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase}

/* verified scan */
.vrf{background:#f4efea;color:#0f0b12}
.vrf .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.vrf p{max-width:50ch;opacity:.75;margin-top:16px}
.vrf .lst{list-style:none;margin-top:28px}.vrf .lst li{padding:13px 0;border-top:1px solid rgba(15,11,18,.2);font-weight:700;display:flex;gap:14px}.vrf .lst li:last-child{border-bottom:1px solid rgba(15,11,18,.2)}.vrf .lst li:before{content:"✓";color:var(--pk);font-weight:800}
.scan{position:relative;aspect-ratio:3/4;max-height:74vh;margin-inline:auto;width:min(100%,440px);overflow:hidden;border-radius:8px;background:#000}
.scan img{width:100%;height:100%;object-fit:cover}
.scan:before,.scan:after{content:"";position:absolute;width:46px;height:46px;border:3px solid #fff;z-index:3;mix-blend-mode:difference}.scan:before{left:14px;top:14px;border-right:0;border-bottom:0}.scan:after{right:14px;bottom:14px;border-left:0;border-top:0}
.scan .ln{position:absolute;left:0;right:0;height:3px;background:var(--pk);box-shadow:0 0 26px 10px rgba(242,87,154,.65);z-index:2;animation:sc 3.6s ease-in-out infinite}@keyframes sc{0%,100%{top:3%}50%{top:95%}}
.scan .ck{position:absolute;z-index:3;left:16px;background:rgba(5,5,5,.78);color:#fff;font-size:.72rem;font-weight:800;letter-spacing:.1em;padding:8px 14px;border-radius:99px;opacity:0;animation:ck 7.2s infinite;animation-delay:calc(var(--i) * 1s)}
@keyframes ck{0%{opacity:0;transform:translateX(-14px)}8%,70%{opacity:1;transform:none}80%,100%{opacity:0}}
.scan .ck i{color:var(--pk);font-style:normal;margin-right:8px}
.scan .vs{position:absolute;z-index:3;right:18px;top:18px;font:400 1.8rem var(--an);letter-spacing:.06em;color:var(--pk);border:3px solid var(--pk);padding:2px 12px;border-radius:6px;background:rgba(5,5,5,.55);rotate:8deg;opacity:0;animation:vs 7.2s infinite 3s}@keyframes vs{0%{opacity:0;transform:scale(2.4)}8%,60%{opacity:1;transform:none}72%,100%{opacity:0}}

/* category panels */
.cat{background:#050505}
.pnl{display:flex;gap:14px;height:min(76vh,640px);margin-top:44px}
.pn{flex:1;position:relative;border-radius:26px;overflow:hidden;transition:flex .9s cubic-bezier(.2,.7,.2,1);cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;padding:26px;color:#fff}
.pn.on{flex:3}
.pn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.85) brightness(.55);transition:filter .8s,transform 1.4s}.pn.on img{filter:none;transform:scale(1.05)}
.pn:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9),transparent 65%)}
.pn>*{position:relative;z-index:2}.pn small{font:700 .7rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk)}.pn h3{font:400 clamp(1.8rem,3vw,2.8rem)/1 var(--an);text-transform:uppercase;margin:6px 0}
.pn .mo{max-height:0;opacity:0;overflow:hidden;transition:.7s}.pn.on .mo{max-height:80px;opacity:1}

/* creative minds: credit roll */
.crm{background:var(--bl);color:#0f0b12;overflow:hidden}
.crm .g{display:grid;grid-template-columns:.9fr 1.1fr;gap:60px;align-items:center}
.crm .ph{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:6px;max-height:70vh}.crm .ph img{width:100%;height:100%;object-fit:cover}
.crm .ph span{position:absolute;left:16px;bottom:14px;background:#fff;font-size:.66rem;font-weight:800;letter-spacing:.16em;padding:6px 12px;border-radius:99px}
.crm .sub{max-width:40ch;opacity:.7;margin:16px 0 0}
.rollw{height:min(62vh,520px);overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
.roll{animation:rl 28s linear infinite}.rollw:hover .roll{animation-play-state:paused}@keyframes rl{to{transform:translateY(-50%)}}
.roll a{display:flex;align-items:baseline;gap:16px;padding:12px 0;border-bottom:1px solid rgba(15,11,18,.18);font:400 clamp(2rem,4.2vw,3.4rem)/1.05 var(--an);text-transform:uppercase;transition:color .3s,padding .3s}
.roll a small{font:800 .7rem 'Plus Jakarta Sans';letter-spacing:.14em;color:#c2185b;width:2em}.roll a:hover{color:var(--pk);padding-left:12px}

/* director */
.dir{background:#050505}
.dir .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.dir h2{margin:8px 0 18px}.dir p{max-width:50ch;opacity:.78}.dir .row{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.col3{position:relative;height:min(600px,74vh)}
.col3 img{position:absolute;object-fit:cover;border-radius:6px;border:3px solid #fff;box-shadow:0 30px 60px -20px rgba(0,0,0,.7);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.col3 img:nth-child(1){left:0;top:0;width:58%;height:68%;rotate:-3deg}.col3 img:nth-child(2){right:0;top:12%;width:46%;height:56%;rotate:4deg;z-index:2}.col3 img:nth-child(3){left:14%;bottom:0;width:44%;height:42%;rotate:-2deg;z-index:3}
.col3 img:hover{transform:scale(1.05) translateY(-8px);z-index:9}

/* strength: deck */
.str{background:#fff;color:#0f0b12}
.str .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:46px}
.str .gm{display:flex;gap:10px}.str .gm a{border:2px solid #0f0b12;border-radius:99px;padding:9px 22px;font-weight:800;font-size:.84rem;transition:.3s}.str .gm a:hover{background:#0f0b12;color:#fff}
.dk{position:sticky;top:calc(84px + var(--n) * 16px);min-height:60vh;margin-bottom:5vh;border-radius:30px;display:grid;grid-template-columns:1fr .9fr;overflow:hidden;transform-origin:top center;will-change:transform,filter;box-shadow:0 -20px 60px rgba(0,0,0,.25)}
.dk .tx{padding:clamp(24px,4vw,52px);display:flex;flex-direction:column;justify-content:space-between;gap:20px}
.dk .n{font:400 clamp(4rem,9vw,8rem)/.8 var(--an)}.dk h3{font:400 clamp(2rem,4vw,3.4rem)/1 var(--an);text-transform:uppercase;margin:12px 0 10px}.dk p{max-width:42ch;opacity:.85}.dk a.go{font-weight:800;border-bottom:2px solid currentColor;width:fit-content}
.dk .im{position:relative;min-height:260px}.dk .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.t0{background:var(--pk);color:#fff}.t1{background:#0f0b12;color:#fff}.t2{background:var(--bl)}

/* why choose us */
.why{background:#050505}
.why .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:44px}.why .top p{max-width:46ch;opacity:.75}
.wg{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.wt{position:relative;border:1px solid rgba(255,255,255,.18);border-radius:26px;padding:34px;min-height:290px;overflow:hidden;transition:border-color .3s,background .3s}.wt:hover{border-color:var(--pk);background:rgba(242,87,154,.08)}
.wt .n{font:400 5rem/.8 var(--an);color:var(--pk);opacity:.9}.wt h3{font:400 1.9rem var(--an);text-transform:uppercase;margin:14px 0 8px}.wt p{max-width:36ch;opacity:.75;font-size:.95rem;position:relative;z-index:2}
.vz{position:absolute;right:26px;top:26px;width:100px;height:100px}
.v1{border-radius:50%;border:3px solid var(--pk);display:grid;place-items:center;font-size:2.2rem;color:var(--pk)}.v1:after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid var(--pk);animation:rp 2.4s infinite}@keyframes rp{to{transform:scale(1.5);opacity:0}}
.v2{display:flex;align-items:center;justify-content:space-between}.v2 i{width:20px;height:20px;border-radius:50%;background:#333;animation:st 3s infinite;animation-delay:calc(var(--i) * 1s)}.v2:before{content:"";position:absolute;left:10px;right:10px;top:50%;height:2px;background:#333;z-index:-1}@keyframes st{0%,100%{background:#333}30%{background:var(--pk);transform:scale(1.3)}}
.v3{background:var(--pk);clip-path:polygon(50% 0,100% 18%,100% 58%,50% 100%,0 58%,0 18%);display:grid;place-items:center;font-size:2rem}
.v4{border-radius:50%;border:2px solid rgba(255,255,255,.3)}.v4:before,.v4:after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--pk);animation:rp 3s infinite}.v4:after{animation-delay:1.5s}.v4 i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--pk)}

/* lifecycle gantt */
.lc{background:#f4efea;color:#0f0b12}
.gt{margin-top:46px;border:2px solid #0f0b12;border-radius:20px;overflow:hidden;background:#fff}
.gr{display:grid;grid-template-columns:clamp(120px,18vw,220px) 1fr;border-top:1px solid rgba(15,11,18,.15)}.gr:first-child{border-top:0}
.gr b{padding:22px 18px;font:400 1.15rem var(--an);text-transform:uppercase;border-right:1px solid rgba(15,11,18,.15);display:flex;align-items:center}
.gr .tk{position:relative;padding:16px 0;background:repeating-linear-gradient(90deg,transparent 0 calc(20% - 1px),rgba(15,11,18,.1) calc(20% - 1px) 20%)}
.gr .bar{position:absolute;top:50%;height:38px;margin-top:-19px;border-radius:99px;background:var(--pk);transform:scaleX(0);transform-origin:left;transition:transform 1.3s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d);color:#fff;font-size:.72rem;font-weight:800;display:flex;align-items:center;padding:0 16px;white-space:nowrap}
.gr:nth-child(even) .bar{background:#0f0b12}.gt.in .bar{transform:none}
.lc .p2{max-width:56ch;opacity:.75;margin-top:16px}

/* featured profiles */
.fp{background:#050505}
.fpg{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:44px}
.pc4{position:relative;aspect-ratio:3/4;border-radius:22px;overflow:hidden;display:block;background:#111;border:1px solid rgba(255,255,255,.15)}
.pc4 img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}.pc4:hover img{transform:scale(1.07)}
.pc4:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent 55%)}
.pc4 .cp{position:absolute;z-index:2;left:18px;right:18px;bottom:16px}.pc4 small{font-size:.62rem;font-weight:800;letter-spacing:.18em;color:var(--pk);text-transform:uppercase}.pc4 b{display:block;font:400 1.7rem var(--an);text-transform:uppercase}
.pc4.cs{display:grid;place-items:center;background:linear-gradient(110deg,#111 30%,#1d1d1d 45%,#111 60%);background-size:250% 100%;animation:sh 2.6s linear infinite}@keyframes sh{to{background-position:-150% 0}}
.pc4.cs:after{display:none}.pc4.cs .sil{width:46%;aspect-ratio:3/4;background:radial-gradient(circle at 50% 28%,#2a2a2a 0 24%,transparent 25%),radial-gradient(ellipse at 50% 100%,#2a2a2a 0 52%,transparent 53%);opacity:.9}
.pc4.cs .cp{text-align:center}.fp .more{margin-top:34px}

/* testimonials */
.tm{background:var(--pk);color:#000;position:relative;overflow:hidden}
.tm .qm{position:absolute;right:4%;top:-4%;font:400 clamp(16rem,38vw,34rem)/1 var(--an);color:rgba(0,0,0,.08);pointer-events:none}
.tm blockquote{position:relative;max-width:20em;font:700 clamp(1.7rem,3.8vw,3.2rem)/1.15 'Plus Jakarta Sans';letter-spacing:-.03em;animation:qi .8s cubic-bezier(.2,.7,.2,1)}@keyframes qi{from{opacity:0;transform:translateY(24px)}}
.tm .who{margin-top:26px;display:flex;align-items:center;gap:14px}.tm .who i{width:46px;height:46px;border-radius:50%;background:#000;color:#fff;display:grid;place-items:center;font:400 1.2rem var(--an);font-style:normal}.tm .who b{display:block}.tm .who span{font-size:.84rem;opacity:.7}
.tm .dots{display:flex;gap:8px;margin-top:34px}.tm .dots button{all:unset;cursor:pointer;width:34px;height:6px;border-radius:6px;background:rgba(0,0,0,.25);transition:.3s}.tm .dots button.on{background:#000;width:56px}.tm .dots button:focus-visible{outline:3px solid #fff}

/* contact */
.ctc{background:#050505}
.ctc .rows{margin-top:40px}
.fr{display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:1px solid rgba(255,255,255,.22);padding:6px clamp(0px,1vw,10px);position:relative;overflow:hidden;transition:padding .4s}.fr:last-child{border-bottom:1px solid rgba(255,255,255,.22)}
.fr:before{content:"";position:absolute;inset:0;background:var(--pk);transform:translateY(101%);transition:transform .55s cubic-bezier(.7,0,.2,1)}.fr:hover:before,.fr:focus-visible:before{transform:none}.fr:hover{padding-inline:26px}
.fr>*{position:relative}.fr .nm{font:400 clamp(3rem,11vw,9.5rem)/1.05 var(--an);text-transform:uppercase}.fr .mt{text-align:right;font-size:.9rem;max-width:28ch}.fr .mt b{display:block;font:italic 400 1.3rem var(--sf)}
.ctc .soc{display:flex;gap:24px;flex-wrap:wrap;margin-top:40px;font-weight:700;font-size:.9rem}.ctc .soc a{border-bottom:2px solid var(--pk);padding-bottom:3px}.ctc .soc a:hover{color:var(--pk)}
.ctc .cta{margin-top:36px}

@media(max-width:900px){
 .vrf .g,.crm .g,.dir .g,.wg{grid-template-columns:1fr}.pnl{flex-direction:column;height:auto}.pn{flex:none;min-height:110px}.pn.on{min-height:380px}
 .dk{grid-template-columns:1fr;top:calc(76px + var(--n) * 10px)}.dk .im{min-height:200px;order:-1}.fpg{grid-template-columns:1fr 1fr}.col3{height:420px}
 .fr .mt{display:none}.gr b{padding:14px 10px;font-size:.95rem}.vz{width:70px;height:70px}.gr .bar{font-size:.6rem;padding:0 10px}
}
@media(max-width:520px){.fpg{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tick div,.roll,.scan .ln,.pc4.cs{animation:none}.gt .bar{transform:none}}

/* ── added for SEO content: new elements only, existing rules above are unchanged ── */
.hm .bcr{position:absolute;top:clamp(88px,12vh,110px);left:clamp(18px,4.5vw,64px);font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.bcr ol{list-style:none;display:flex;gap:10px;align-items:center}.bcr li+li:before{content:"›";margin-right:10px;color:var(--pk)}.bcr a{opacity:.7;transition:opacity .3s}.bcr a:hover{opacity:1}
.hm .slg{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em;max-width:9.5em;margin:6px 0 20px}
.hm p.p1{margin-bottom:12px}
.tw{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px;margin-top:44px}
.tw li{padding:18px 0;border-top:1px solid rgba(255,255,255,.2);font-size:.92rem}
.tw li h3{font:400 1.35rem/1.1 var(--an);text-transform:uppercase;color:var(--pk);margin-bottom:4px}.tw li p{opacity:.75}
.wwk{background:#fff;color:#0f0b12}
.wwk .top{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:end}.wwk .top p{max-width:46ch;opacity:.75}
.cl4{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:44px}
.cl4 li{border:2px solid #0f0b12;border-radius:24px;padding:26px 22px;min-height:190px;display:flex;flex-direction:column;justify-content:space-between;gap:20px;font-weight:700;transition:background .3s,color .3s,transform .3s}
.cl4 li:hover{background:#0f0b12;color:#fff;transform:translateY(-6px)}.cl4 li small{font:400 2.6rem/.8 var(--an);color:var(--pk)}
.lc .steps{list-style:none;display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:30px}
.lc .steps li{font-size:.88rem;opacity:.85}.lc .steps small{display:block;font:700 .7rem 'Courier New',monospace;letter-spacing:.2em;color:#c2185b}.lc .steps h3{font:400 1.2rem var(--an);text-transform:uppercase;margin:2px 0 4px}
.cel{background:#fff;color:#0f0b12}
.cel .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.cel p{max-width:50ch;opacity:.78;margin-top:16px}
.chp{list-style:none;display:flex;flex-wrap:wrap;gap:10px}
.chp li{border:2px solid #0f0b12;border-radius:99px;padding:12px 22px;font:400 1.3rem var(--an);text-transform:uppercase;transition:background .3s,color .3s,border-color .3s}
.chp li:nth-child(odd){background:var(--pk);border-color:var(--pk);color:#fff}.chp li:hover{background:#0f0b12;border-color:#0f0b12;color:#fff}
.fqs{background:#f4efea;color:#0f0b12}
.fq{margin-top:40px;border-top:1px solid rgba(15,11,18,.2)}
.fq details{border-bottom:1px solid rgba(15,11,18,.2)}
.fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0}
.fq summary::-webkit-details-marker{display:none}
.fq summary h3{font:400 clamp(1.3rem,2.4vw,1.9rem)/1.1 var(--an);text-transform:uppercase}
.fq summary:after{content:"+";flex:none;font:800 1.5rem/1 'Plus Jakarta Sans',sans-serif;color:var(--pk);transition:transform .3s}
.fq details[open] summary:after{transform:rotate(45deg)}
.fq details p{max-width:62ch;padding-bottom:22px;opacity:.75}
.ctc .lead{max-width:52ch;opacity:.78;margin-top:16px}
@media(max-width:1100px){.cl4{grid-template-columns:1fr 1fr}}
@media(max-width:900px){.tw{grid-template-columns:1fr 1fr}.wwk .top,.cel .g{grid-template-columns:1fr;gap:24px}.lc .steps{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.tw,.cl4,.lc .steps{grid-template-columns:1fr}}
`;

const CATS = [
  ["Female models", "category/1/female-models-", IM.hero, "Curated for high-impact visuals."],
  ["Male models", "category/2/male-models-", IM.g, "Faces for fashion, brands and campaigns."],
  ["Actors", "category/4/actors", IM.f, "Shaping powerful brand narratives."],
  ["Creators", "category/5/creators-", IM.b, "Digital talent with real audiences."],
  ["Creative Artist", "category/8/creative-artist", IM.e, "Stylists, MUAs, photographers and more."],
];
const MINDS = [["Show Directors", "show-directors.php"], ["Creative Directors", "creative-directors.html"], ["Photographers", "photographers.html"], ["Stylists", "stylists.html"], ["Hair & Makeup Artists", "hair-makeup-artists.html"], ["Fashion & Music Producers", "fashion-music-producers.html"], ["Visual Artists", "visual-artists.html"]];
const STR = [
  ["Models & Faces", "Female and male models curated for high-impact visuals.", ["Female models", "Male models"], "category/1/female-models-", IM.hero],
  ["Actors & Digital Talent", "Actors and creators shaping powerful brand narratives.", ["Actors", "Creators"], "category/4/actors", IM.f],
  ["Creative Professionals", "Stylists, MUAs, photographers and creative specialists.", ["Stylists", "MUAs", "Photographers"], "category/8/creative-artist", IM.d],
];
const WHY = [["Verified Profiles", "Our network consists only of verified talent, organically ensuring authentic reach and engagement.", <div className="vz v1">✓</div>], ["All-Round Execution", "From ideation to pre-production and execution, our team manages every step seamlessly.", <div className="vz v2"><i style={{ "--i": 0 }} /><i style={{ "--i": 1 }} /><i style={{ "--i": 2 }} /></div>], ["Brand Safety First", "Clear, transparent contracts that protect brands and ensure smooth collaborations.", <div className="vz v3">🔒</div>], ["Pan-India Reach", "Connect with talent across major cities and creative hubs throughout India.", <div className="vz v4"><i /></div>]];
const LIFE = [["Share your brief", 0, 32], ["Get a shortlist", 16, 36], ["Audition or look test", 36, 36], ["Confirm the booking", 54, 36], ["On-set coordination", 76, 24]]; // booking steps; bar positions unchanged
const QUOTES = [["Influserv helped us find the perfect talent for our campaign. The process was smooth, professional, and highly effective.", "Anjali Menon", "Brand Manager"], ["As a creator, the exposure and opportunities I received through Influserv were genuinely game-changing.", "Rahul S", "Fashion Photographer"], ["From models to creative artists, Influserv connects you with talent that truly elevates your brand.", "Neha Kapoor", "Creative Director"]];

export default function InfluservTalentManagement({ onOpenInquiry }) {
  const root = useRef(null);
  const [pn, setPn] = useState(0), [qi, setQi] = useState(0);

  useEffect(() => { const t = setInterval(() => setQi((v) => (v + 1) % QUOTES.length), 6500); return () => clearInterval(t); }, []);

  useEffect(() => {
    const el = root.current, qa = (s) => [...el.querySelectorAll(s)];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.25 });
    qa(".rv,.gt").forEach((n) => io.observe(n));
    const deck = qa(".dk"), cl = (v) => Math.min(1, Math.max(0, v)); let raf = 0;
    const tick = () => { raf = 0; const vh = innerHeight; deck.forEach((c, i) => { const nx = deck[i + 1], t = nx ? cl(1 - nx.getBoundingClientRect().top / vh) : 0; c.style.transform = `scale(${1 - t * 0.07})`; c.style.filter = `brightness(${1 - t * 0.4})`; }); };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const talk = () => (onOpenInquiry ? onOpenInquiry("Influserv Talent Management") : (location.href = "mailto:talent@influservcollective.com"));
  // "Request talent" buttons are real links to /contact?type=booking (crawlable).
  // If the inquiry modal is passed in, it opens instead and the link is not followed.
  const book = (e) => { if (onOpenInquiry) { e.preventDefault(); talk(); } };
  const [qt, qn, qr] = QUOTES[qi];

  return (
    <div ref={root}>
      {/* SEO head tags */}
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
        {/* HERO: video */}
        <section className="hm pad">
          <video className="hv" autoPlay muted loop playsInline poster={U(IM.hero, 1400)} src={SITE + "assets/video/fashion-model-looks-to-the-camera-2025-12-17-03-32-44-utc.mov"} aria-hidden="true" />
          <nav className="bcr" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Talent Management</li></ol></nav>
          <h1 className="lab" style={{ margin: "0 0 14px", maxWidth: "none" }}>Casting and Talent Booking Agency in India</h1>
          <div className="slg">Your connection to verified talent</div>
          <p className="p1">Talent Management is Influserv Collective's casting agency and talent management agency for brands, advertising agencies and production houses. We source and book models, actors, influencers, artists, anchors and celebrities for shoots, ad films, events and campaigns across Kerala and India.</p>
          <p>We work with freelance and non-exclusive talent, giving brands and production teams a wider choice for every project.</p>
          <div className="row"><a className="btn" href={BOOK_URL} onClick={book}>Request talent →</a><a className="btn o" href="/creators">Browse our roster →</a></div>
          <div className="cats">{CATS.map(([n, u]) => <a key={n} href={SITE + u} target="_blank" rel="noreferrer">{n}</a>)}</div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => ["Verified talent", "Models", "Actors", "Creators", "Creative artists", "Pan-India", "End to end"].map((t) => <span key={t + k}>{t} ✦</span>))}</div></div>

        {/* VERIFIED */}
        <section className="sx pad vrf">
          <div className="g">
            <div>
              <span className="lab" style={{ color: "#c2185b" }}>Why verified matters</span>
              <h2 className="an rv">Every profile is checked</h2>
              <p className="rv">Over the years Influserv has become one of India's most reliable talent management agencies, with an ecosystem of verified models, actors, influencers and celebrities. Every profile is carefully shortlisted through strict quality checks, so every connection is performance-driven and purpose-led.</p>
              <ul className="lst rv"><li>Professionalism</li><li>Authenticity</li><li>Brand compatibility</li></ul>
            </div>
            <div className="scan" aria-hidden="true">
              <Im src={A("download (66).jpg")} fb={IM.hero} />
              <i className="ln" />
              {["Professionalism", "Authenticity", "Brand compatibility"].map((t, i) => <span className="ck" key={t} style={{ "--i": i, bottom: 20 + (2 - i) * 46 + "px" }}><i>✓</i>{t.toUpperCase()}</span>)}
              <span className="vs">VERIFIED</span>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="sx pad cat" id="categories">
          <span className="lab">Talent categories</span>
          <h2 className="an rv">Talent we book</h2>
          <div className="pnl">{CATS.map(([n, u, im, d], i) => (
            <a className={"pn" + (pn === i ? " on" : "")} key={n} href={SITE + u} target="_blank" rel="noreferrer" onMouseEnter={() => setPn(i)} onFocus={() => setPn(i)}>
              <Im src={U(im, 1000)} fb={im} /><small>0{i + 1}</small><h3>{n}</h3>
              <div className="mo"><span style={{ opacity: .85, fontSize: ".9rem" }}>{d}</span><br /><b style={{ fontSize: ".85rem", borderBottom: "2px solid var(--pk)" }}>Browse {n.toLowerCase()} profiles →</b></div>
            </a>))}</div>
          <ul className="tw">{BOOK.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </section>

        {/* WHO WE WORK WITH */}
        <section className="sx pad wwk">
          <div className="top">
            <div><span className="lab" style={{ color: "#c2185b" }}>Our clients</span><h2 className="an rv">Who we work with</h2></div>
            <p>As a casting and talent booking agency, we book talent for:</p>
          </div>
          <ul className="cl4">{CLIENTS.map((c, i) => <li key={c} className="rv" style={{ "--d": i * 0.08 + "s" }}><small>0{i + 1}</small>{c}</li>)}</ul>
        </section>

        {/* CREATIVE MINDS */}
        <section className="sx pad crm">
          <div className="g">
            <div>
              <div className="ph"><Im src={A("download (66).jpg")} fb={IM.k} /><span>CREATIVE VISIONARIES</span></div>
            </div>
            <div>
              <span className="lab" style={{ color: "#c2185b" }}>Creative visionaries</span>
              <h2 className="an rv">The creative minds we work with</h2>
              <p className="sub">Beyond faces, we bring the people who make a production work.</p>
              <div className="rollw" style={{ marginTop: 26 }}><div className="roll">{[0, 1].map((k) => MINDS.map(([n, u], i) => <a key={k + n} href={SITE + u} target="_blank" rel="noreferrer" aria-hidden={k === 1} tabIndex={k === 1 ? -1 : 0}><small>0{i + 1}</small>{n}</a>))}</div></div>
            </div>
          </div>
        </section>

        {/* DIRECTOR */}
        <section className="sx pad dir">
          <div className="g">
            <div>
              <span className="lab">Director</span>
              <h2 className="an rv">Rayyana Masoom Reaz</h2>
              <p className="rv">Known for directing high-fashion runways, luxury brand launches and immersive live experiences, she is the director and creative strategic force behind Influserv. Her discipline and visual storytelling bring structure and vision to every production she leads.</p>
              <div className="row rv"><a className="btn" href={SITE + "ryyana-masoom.php"} target="_blank" rel="noreferrer">Explore Rayyana's work →</a><a className="btn o" href="tel:+919947246447">Call</a></div>
            </div>
            {/* Alt text assumes these are photos of productions Rayyana directed; adjust if not */}
            <div className="col3 rv"><Im src={A("swarna.jpg")} fb={IM.hero} alt="Fashion production directed by Rayyana Masoom Reaz, Influserv" /><Im src={A("Crafted in soft pastels with flora.jpg")} fb={IM.b} alt="Pastel floral fashion look directed by Rayyana Masoom Reaz, Influserv" /><Im src={A("High.jpg")} fb={IM.i} alt="High-fashion runway look directed by Rayyana Masoom Reaz, Influserv" /></div>
          </div>
        </section>

        {/* STRENGTH */}
        <section className="sx pad str">
          <div className="hd"><div><span className="lab" style={{ color: "#c2185b" }}>Our strength</span><h2 className="an rv">Talent that moves brands forward</h2></div>
            <div className="gm"><a href={SITE + "category/1/women"} target="_blank" rel="noreferrer">Women</a><a href={SITE + "category/2/men"} target="_blank" rel="noreferrer">Men</a></div></div>
          {STR.map(([t, d, tg, u, im], i) => (
            <article className={"dk t" + i} style={{ "--n": i }} key={t}>
              <div className="tx"><div><div className="n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div><a className="go" href={SITE + u} target="_blank" rel="noreferrer">{tg.join(" · ")} →</a></div>
              <div className="im"><Im src={U(im, 900)} fb={im} /></div>
            </article>))}
        </section>

        {/* WHY */}
        <section className="sx pad why">
          <div className="top"><div><span className="lab">Why choose us</span><h2 className="an rv">Trusted talent that creates real impact</h2></div><p>We bridge the gap between brands and talent, delivering measurable results across campaigns, events and digital platforms.</p></div>
          <div className="wg">{WHY.map(([t, d, v], i) => <div className="wt rv" style={{ "--d": (i % 2) * 0.1 + "s" }} key={t}>{v}<div className="n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        {/* LIFECYCLE */}
        <section className="sx pad lc">
          <span className="lab" style={{ color: "#c2185b" }}>Five steps</span>
          <h2 className="an rv">How talent booking works</h2>
          <p className="p2">Influserv goes beyond talent discovery. Whether it is a high-fashion production, a branded digital campaign or a large-scale event, we manage every stage so you work with confidence, clarity and consistency.</p>
          <div className="gt">{LIFE.map(([n, l, w], i) => <div className="gr" key={n}><b>{n}</b><div className="tk"><span className="bar" style={{ left: l + "%", width: w + "%", "--d": i * 0.18 + "s" }}>0{i + 1}</span></div></div>)}</div>
          <ol className="steps">{STEPS.map(([t, d], i) => <li key={t}><small>0{i + 1}</small><h3>{t}</h3>{d}</li>)}</ol>
        </section>

        {/* CELEBRITY MANAGEMENT AND ENDORSEMENTS */}
        <section className="sx pad cel">
          <div className="g">
            <div>
              <span className="lab" style={{ color: "#c2185b" }}>Celebrity management</span>
              <h2 className="an rv">Celebrity management and endorsements</h2>
              <p>We connect brands with film, television and social media celebrities for brand endorsements, campaign shoots, store openings, event appearances and promotional activities.</p>
              <p>Our team handles the talent approach, negotiations and contracts, and matches the right personality to your brand's audience and budget.</p>
            </div>
            <ul className="chp rv">{CELEB.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        {/* FEATURED */}
        <section className="sx pad fp">
          <span className="lab">Featured profiles</span>
          <h2 className="an rv">Discover our talent</h2>
          <div className="fpg">
            <div className="pc4 cs"><div className="sil" /><div className="cp"><small>Coming soon</small><b>New talent</b></div></div>
            <a className="pc4" href={SITE + "profile-detail.html"} target="_blank" rel="noreferrer"><Im src={U(IM.k, 700)} fb={IM.k} alt="Vismaya, model, Influserv Collective" /><div className="cp"><small>Model</small><b>Vismaya</b></div></a>
            <div className="pc4 cs"><div className="sil" /><div className="cp"><small>Coming soon</small><b>New talent</b></div></div>
            <div className="pc4 cs"><div className="sil" /><div className="cp"><small>Coming soon</small><b>New talent</b></div></div>
          </div>
          <a className="btn more" href={SITE + "category/1/female-models-"} target="_blank" rel="noreferrer">See all profiles →</a>
        </section>

        {/* TESTIMONIALS */}
        <section className="sx pad tm">
          <div className="qm" aria-hidden="true">“</div>
          <span className="lab" style={{ color: "#000" }}>What brands &amp; creators say</span>
          <blockquote key={qi}>“{qt}”<div className="who"><i>{qn[0]}</i><div><b>{qn}</b><span>{qr}</span></div></div></blockquote>
          <div className="dots" role="tablist">{QUOTES.map((_, i) => <button key={i} role="tab" aria-selected={qi === i} aria-label={"Quote " + (i + 1)} className={qi === i ? "on" : ""} onClick={() => setQi(i)} />)}</div>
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

        {/* FINAL CTA */}
        <section className="sx pad ctc">
          <h2 className="an rv">Looking for the right talent for your next project?</h2>
          <p className="lead">Tell us about your project, and let Influserv help you find the right models, actors, influencers and performers.</p>
          <div className="cta"><a className="btn" href={BOOK_URL} onClick={book}>Request talent →</a></div>
        </section>

        {/* CONTACT */}
        {/* <section className="sx pad ctc" id="contact">
          <h2 className="an rv">Write to us to book a model, talent or collaborate</h2>
          <div className="rows">
            <a className="fr" href="mailto:talent@influservcollective.com"><span className="nm">Email</span><span className="mt"><b>talent@influservcollective.com</b></span></a>
            <a className="fr" href="https://wa.me/917025083904" target="_blank" rel="noreferrer"><span className="nm">WhatsApp</span><span className="mt"><b>+91 70250 83904</b></span></a>
            <a className="fr" href="tel:+919947246447"><span className="nm">Call</span><span className="mt"><b>+91 99472 46447</b></span></a>
          </div>
          <div className="soc"><a href="https://www.instagram.com/influservtalentofficial/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/influservtalentofficial" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.youtube.com/@influservtalentofficial" target="_blank" rel="noreferrer">YouTube</a><a href="https://www.linkedin.com/company/influserv" target="_blank" rel="noreferrer">LinkedIn</a></div>
          <div className="cta"><button className="btn" onClick={talk}>Send a booking request →</button></div>
        </section> */}
      </main>
    </div>
  );
}