import { useEffect, useRef, useState } from "react";

/* INFLUSERV EXPERIENCES page content only (no header / footer).
   Same family as the other pages (black / pink / white, Anton + Plus Jakarta) with new ideas:
   stage-light hero, an LED wall that resolves pixel by pixel as you scroll, a run-of-show clock,
   a production call sheet and a drag-to-explore gallery.
   Content is from the Influserv company profile. Plain React, no extra libraries.
   Pass onOpenInquiry to open your inquiry modal. */
/* ── SEO for /experiences ("Influserv Collective Website SEO & Content Changes", Part 2 §6 + Steps 3, 4, 6) ──
   Primary keyword: fashion show organisers · Secondary: ad film production, event management company in Kochi, fashion photoshoot.
   If the shared <Seo path="/experiences" /> component exists, use it instead of the head tags rendered below,
   so nothing is duplicated. React 19 moves these tags into <head> automatically; on React 18, wrap them in <Helmet>.
   Nothing marked [CONFIRM] may go live: replace it with the real fact, or remove that sentence. */
const DOMAIN = "https://influservcollective.com"; // [CONFIRM] final domain (same as the other pages)
const PAGE = {
  path: "/experiences",
  title: "Fashion Shows, Ad Films & Brand Events in Kochi | Influserv",
  description: "Fashion show production, ad films, photoshoots, brand launch events and celebrity campaigns in Kochi and across India, from idea to delivery.",
  image: "/og/default.jpg", // 1200 × 630 JPG under 200 KB in public/og/
};
const PAGE_URL = DOMAIN + PAGE.path;
const BRIEF_URL = "/contact?type=brand"; // PDF destination for "Plan your event with us"

/* FAQs: same array drives the visible FAQ and the FAQPage schema */
// [CONFIRM if a starting price can be shown] for the first answer; add it to the text if so.
const FAQS = [
  { q: "How much does it cost to organise a fashion show?", a: "It depends on the venue, number of designers and models, production and media. A small showcase costs far less than a multi-day fashion week. Share your date, city and budget, and we'll send a costed plan." },
  { q: "Do you produce ad films end to end?", a: "Yes. Influserv Experiences handles the concept, script, casting, shoot and post-production, and our talent divisions supply the cast. You get the final films in every format you need." },
  { q: "Can you manage a brand launch event in Kochi?", a: "Yes. We plan and run launch events and brand activations in Kochi and across Kerala and India, including venue, production, hosts, celebrity appearances and influencer invites." },
  { q: "Do you provide models for events and photoshoots?", a: "Yes. Models, hosts, actors and influencers come from Influserv Talents and our Talent Management network, so casting is handled in-house." },
];

/* Schema (Step 6): Service, BreadcrumbList, FAQPage.
   No Organization schema @id exists in this codebase yet, so the provider is named inline.
   When the shared Organization schema (Step 6a) is added, switch provider to { "@id": DOMAIN + "/#org" }. */
const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Event and ad film production",
    description: "Fashion shows, ad films, brand launch events, celebrity campaigns and photoshoots.",
    url: PAGE_URL,
    provider: { "@type": "Organization", name: "Influserv Collective", url: DOMAIN + "/" },
    areaServed: ["Kerala", "India"],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" },
      { "@type": "ListItem", position: 2, name: "Influserv Experiences", item: PAGE_URL },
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
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}.btn.k{background:#0f0b12;border-color:#0f0b12}.btn.k:hover{background:var(--pk);border-color:var(--pk)}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}

/* hero: stage lights */
.eh{position:relative;min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding-block:130px 70px;background:#050505}
.eh>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.42) saturate(1.1);transform:scale(1.08);animation:zm 20s ease-in-out infinite alternate}@keyframes zm{to{transform:scale(1.18)}}
.eh:before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#050505 3%,transparent 60%);z-index:2}
.bm{position:absolute;top:-12%;width:38vw;height:125%;background:linear-gradient(180deg,rgba(255,255,255,.55),transparent 72%);clip-path:polygon(47% 0,53% 0,100% 100%,0 100%);transform-origin:50% 0;animation:sw var(--d) ease-in-out infinite alternate;mix-blend-mode:screen;opacity:.65;z-index:1;pointer-events:none}
@keyframes sw{from{transform:rotate(var(--a))}to{transform:rotate(var(--b))}}
.eh .c{position:relative;z-index:3}.eh h1{max-width:9em;margin:6px 0 20px}.eh p{max-width:52ch;opacity:.85;margin-bottom:28px}.eh .row{display:flex;gap:12px;flex-wrap:wrap}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 34s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase}

/* bento */
.bn{background:#050505}
.bg{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(190px,25vh);grid-auto-flow:dense;gap:12px;margin-top:44px}
.bt{position:relative;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:18px}
.bt.w{grid-column:span 2}.bt.t{grid-row:span 2}.bt.b{grid-column:span 2;grid-row:span 2}
.bt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.3s cubic-bezier(.2,.7,.2,1),filter .6s;filter:brightness(.8)}.bt:hover img{transform:scale(1.08);filter:none}
.bt:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.88),transparent 58%)}
.bt>*{position:relative;z-index:2}.bt small{font:700 .62rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk)}.bt h3{font:400 clamp(1.3rem,2vw,1.9rem)/1.02 var(--an);text-transform:uppercase;margin-top:4px}.bt.b h3{font-size:clamp(2rem,4vw,3.4rem)}
.bt p{font-size:.78rem;opacity:0;max-height:0;transition:.4s;margin-top:0}.bt:hover p{opacity:.85;max-height:50px;margin-top:5px}

/* led wall */
.led{height:340vh;position:relative;background:#000}
.led .st{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;place-items:center;background:radial-gradient(60% 60% at 50% 50%,#1a0b14,#000)}
.led .hd{position:absolute;top:10vh;left:0;right:0;text-align:center;z-index:3;padding:0 20px}
.wl{position:relative;width:min(88vw,calc(66vh * 16 / 9));aspect-ratio:16/9;border:10px solid #151515;border-radius:10px;box-shadow:0 0 0 2px #333,0 0 120px rgba(242,87,154,.35);overflow:hidden;margin-top:6vh;background:#000}
.wl canvas,.wl>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.wl>img{opacity:0;transition:opacity .8s}.wl>img.on{opacity:1}
.wl:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px),linear-gradient(90deg,rgba(255,0,80,.05),rgba(0,255,200,.04));pointer-events:none;mix-blend-mode:multiply}
.wl .cap{position:absolute;z-index:2;left:20px;bottom:16px;right:20px;display:flex;justify-content:space-between;align-items:flex-end;gap:10px}.wl .cap b{font:400 clamp(1.6rem,4vw,3.4rem)/1 var(--an);text-transform:uppercase;text-shadow:0 2px 20px #000}.wl .cap span{font:700 .66rem 'Courier New',monospace;letter-spacing:.16em;background:rgba(0,0,0,.65);padding:5px 10px;border-radius:4px;white-space:nowrap}
.led .sub{position:absolute;bottom:8vh;left:0;right:0;text-align:center;font-size:.92rem;opacity:.75;z-index:3;padding:0 20px}

/* run of show clock */
.rs{height:420vh;position:relative;background:#f4efea;color:#0f0b12}
.rs .st{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;place-items:center}
.rs .bgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1s;filter:grayscale(1) contrast(.9)}.rs .bgs img.on{opacity:.16}
.rs .hd{position:absolute;top:9vh;left:clamp(20px,5vw,64px);z-index:3}
.dial{position:relative;width:min(76vh,84vw);aspect-ratio:1/1}
.dial svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}.dial circle{fill:none}.dial .tr{stroke:rgba(15,11,18,.15);stroke-width:2}.dial .pg{stroke:var(--pk);stroke-width:5;stroke-linecap:round}
.dial .hand{position:absolute;left:50%;top:50%;width:2px;height:43%;margin-left:-1px;background:#0f0b12;transform-origin:50% 0;transform:rotate(calc(var(--rot) + 180deg));transition:transform .8s cubic-bezier(.7,0,.2,1)}
.dial .hand:after{content:"";position:absolute;bottom:-6px;left:-5px;width:12px;height:12px;border-radius:50%;background:var(--pk)}
.nd{position:absolute;width:clamp(44px,6vh,58px);height:clamp(44px,6vh,58px);margin:calc(clamp(44px,6vh,58px) / -2);border-radius:50%;background:#fff;border:2px solid #0f0b12;display:grid;place-items:center;font:400 1.2rem var(--an);transition:.5s;cursor:pointer;color:#0f0b12}
.nd.on{background:var(--pk);border-color:var(--pk);color:#fff;transform:scale(1.25)}.nd:focus-visible{outline:3px solid var(--pk)}
.dial .ct{position:absolute;left:50%;top:50%;width:62%;transform:translate(-50%,-50%);text-align:center}
.dial .ct small{font:700 .66rem 'Courier New',monospace;letter-spacing:.2em;color:#c2185b}.dial .ct h3{font:400 clamp(2.6rem,8vh,5rem)/1 var(--an);text-transform:uppercase;margin:6px 0 8px;animation:up .6s}.dial .ct p{font-size:clamp(.82rem,1.8vh,1rem);opacity:.75;animation:up .6s}@keyframes up{from{opacity:0;transform:translateY(14px)}}

/* two ways */
.tw{background:#050505}
.tws{display:flex;gap:14px;height:min(70vh,560px);margin-top:44px}
.pn{flex:1;position:relative;border-radius:26px;overflow:hidden;transition:flex .9s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;justify-content:flex-end;padding:30px;cursor:pointer}.pn.on{flex:2.2}
.pn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.8) brightness(.5);transition:filter .8s,transform 1.4s}.pn.on img{filter:none;transform:scale(1.05)}
.pn:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9),transparent 65%)}.pn>*{position:relative;z-index:2}
.pn small{font:700 .7rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk)}.pn h3{font:400 clamp(2rem,3.6vw,3.2rem)/1 var(--an);text-transform:uppercase;margin:6px 0 8px}
.pn .mo{max-height:0;opacity:0;overflow:hidden;transition:.7s}.pn.on .mo{max-height:220px;opacity:1}.pn .mo p{opacity:.85;max-width:44ch;margin-bottom:16px;font-size:.92rem}

/* call sheet */
.cs{background:var(--bl);color:#0f0b12}
.sheet{max-width:900px;margin:44px auto 0;background:#fffdf9;border:2px solid #0f0b12;border-radius:6px;box-shadow:14px 14px 0 var(--pk);overflow:hidden}
.sheet .th{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 22px;background:#0f0b12;color:#fff;font:700 .7rem 'Courier New',monospace;letter-spacing:.16em}.sheet .th b{color:var(--pk)}
.rw{display:grid;grid-template-columns:90px 230px 1fr;gap:16px;align-items:center;padding:20px 22px;border-top:1px solid rgba(15,11,18,.2);transition:background .5s,color .5s}
.rw .tm{font:400 1.7rem var(--an)}.rw .dp{font:400 1.2rem var(--an);text-transform:uppercase;color:#c2185b;transition:color .5s}.rw p{font-weight:600;font-size:.95rem}
.rw.on{background:var(--pk);color:#fff}.rw.on .dp{color:#0f0b12}
.cs .fn{max-width:900px;margin:18px auto 0;font-size:.8rem;opacity:.6;text-align:center}

/* drag gallery */
.gal{background:#050505;overflow:hidden;position:relative}
.gal .sc{display:flex;gap:16px;overflow-x:auto;padding-inline:clamp(18px,4.5vw,64px);margin-top:44px;scrollbar-width:none;cursor:grab;user-select:none}.gal .sc::-webkit-scrollbar{display:none}.gal .sc.dg{cursor:grabbing}
.gi{flex:none;width:clamp(240px,28vw,380px);aspect-ratio:3/4;border-radius:22px;overflow:hidden;position:relative}.gi:nth-child(even){margin-top:50px}
.gi img{width:100%;height:100%;object-fit:cover;pointer-events:none;transition:transform 1.2s}.gi:hover img{transform:scale(1.06)}.gi:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent 55%)}
.gi .cp{position:absolute;z-index:2;left:18px;right:18px;bottom:16px}.gi small{font-size:.62rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#FFC2DB}.gi b{display:block;font:400 1.6rem/1.05 var(--an);text-transform:uppercase}
.dgc{position:fixed;left:0;top:0;width:84px;height:84px;margin:-42px;border-radius:50%;background:var(--pk);color:#fff;display:grid;place-items:center;font:800 .72rem 'Plus Jakarta Sans';letter-spacing:.14em;pointer-events:none;z-index:50;opacity:0;scale:.4;transition:opacity .25s,scale .25s}.dgc.on{opacity:1;scale:1}.gal .nt{padding-inline:clamp(18px,4.5vw,64px);margin-top:26px;font-size:.78rem;opacity:.55}

/* brands */
.br{background:#fff;color:#0f0b12;overflow:hidden}
.br .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:44px}.br .cnt{font:400 clamp(5rem,14vw,11rem)/.85 var(--an);color:var(--pk)}
.mr{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.mr+.mr{margin-top:20px}
.mr .trk{display:flex;width:max-content;animation:mq 60s linear infinite}.mr.r .trk{animation-direction:reverse;animation-duration:75s}.mr:hover .trk{animation-play-state:paused}
.mr .grp{display:flex;gap:20px;padding-right:20px}
.lg{width:170px;height:88px;flex:none;border:1.5px solid rgba(15,11,18,.18);border-radius:16px;display:grid;place-items:center;padding:14px;background:#fff;transition:.4s}.lg:hover{border-color:var(--pk);transform:translateY(-6px);box-shadow:0 14px 30px -14px rgba(242,87,154,.6)}
.lg img{max-width:100%;max-height:100%;object-fit:contain;filter:grayscale(1);opacity:.7;transition:.4s;mix-blend-mode:multiply}.lg:hover img{filter:none;opacity:1}.lg .fb{display:none;font:400 1.05rem var(--an);text-transform:uppercase;text-align:center}

/* cta */
.cta{position:relative;overflow:hidden;text-align:center;padding-block:150px;background:#050505}
.cta>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}.cta:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 50%,rgba(5,5,5,.45),#050505 85%);z-index:1}
.cta .bm{opacity:.4}.cta>*:not(img):not(.bm){position:relative;z-index:3}
.cta h2{max-width:10em;margin:0 auto 22px}.cta p{max-width:50ch;margin:0 auto 30px;opacity:.82}.cta .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

@media(max-width:900px){
 .bg{grid-template-columns:1fr 1fr;grid-auto-rows:minmax(170px,24vh)}.bt.b{grid-column:span 2}.bt p{opacity:.85;max-height:50px}
 .tws{flex-direction:column;height:auto}.pn{flex:none;min-height:120px}.pn.on{min-height:380px}
 .rw{grid-template-columns:64px 1fr;gap:6px 12px}.rw p{grid-column:1/3}.rs .hd{top:6vh}.dgc{display:none}.wl{border-width:6px}
}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.eh>img,.bm,.tick div,.mr .trk{animation:none}}

/* ── added for SEO content: new elements only, existing rules above are unchanged ── */
.eh .bcr{position:absolute;z-index:4;top:clamp(80px,11vh,104px);left:clamp(18px,4.5vw,64px);font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.bcr ol{list-style:none;display:flex;gap:10px;align-items:center}.bcr li+li:before{content:"›";margin-right:10px;color:var(--pk)}.bcr a{opacity:.75;transition:opacity .3s}.bcr a:hover{opacity:1}
.eh .slg{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em;max-width:9em;margin:6px 0 20px}
.svc{background:#fff;color:#0f0b12}
.svc .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:30px}.svc .top p{max-width:44ch;opacity:.7}
.svr{position:relative;display:grid;grid-template-columns:70px 1fr 1.15fr 150px;gap:28px;align-items:center;padding:30px 0;border-top:2px solid #0f0b12}.svr:last-child{border-bottom:2px solid #0f0b12}
.svr:before{content:"";position:absolute;left:0;top:-2px;height:2px;width:100%;background:var(--pk);transform:scaleX(0);transform-origin:left;transition:transform .6s cubic-bezier(.7,0,.2,1)}.svr:hover:before{transform:none}
.svr .n{font:400 2.6rem/.8 var(--an);color:var(--pk)}
.svr h2{font:400 clamp(1.8rem,3.2vw,2.9rem)/1 var(--an);text-transform:uppercase}
.svr p{font-size:.95rem;opacity:.8;max-width:56ch}.svr p a{font-weight:800;border-bottom:2px solid var(--pk)}.svr p a:hover{color:#c2185b}
.svr .ph{aspect-ratio:4/3;border-radius:16px;overflow:hidden}.svr .ph img{width:100%;height:100%;object-fit:cover;filter:grayscale(.6);transition:filter .6s,transform 1s}.svr:hover .ph img{filter:none;transform:scale(1.06)}
.dial .ct:not(.on){opacity:0;visibility:hidden}
.fqs{background:#f4efea;color:#0f0b12}
.fq{margin-top:40px;border-top:1px solid rgba(15,11,18,.2)}
.fq details{border-bottom:1px solid rgba(15,11,18,.2)}
.fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 0}
.fq summary::-webkit-details-marker{display:none}
.fq summary h3{font:400 clamp(1.3rem,2.4vw,1.9rem)/1.1 var(--an);text-transform:uppercase}
.fq summary:after{content:"+";flex:none;font:800 1.5rem/1 'Plus Jakarta Sans',sans-serif;color:var(--pk);transition:transform .3s}
.fq details[open] summary:after{transform:rotate(45deg)}
.fq details p{max-width:62ch;padding-bottom:22px;opacity:.75}
@media(max-width:900px){.svr{grid-template-columns:50px 1fr;gap:10px 16px}.svr p{grid-column:1/3}.svr .ph{display:none}}
`;

const BEN = [
  ["Fashion shows & fashion week", "Concept, production and management.", IM.e, "b"],
  ["Corporate events", "Brand-aligned events for organisations.", IM.c, ""],
  ["Brand experiences", "Experiences built around your brand.", IM.d, ""],
  ["On-ground activations", "Brands meeting people, in person.", IM.i, "t"],
  ["Photoshoots", "Fashion, lifestyle and commercial.", IM.hero, "w"],
  ["Ad films & branded content", "Advertising campaigns and productions.", IM.h, "t"],
  ["Campaign concepts & proposals", "Creative ideas, scoped and costed.", IM.a, ""],
  ["Brand launches & promotional events", "Experiential marketing that gets noticed.", IM.k, ""],
  ["Celebrity, model & influencer campaigns", "Talent-led campaigns matched to the brief.", IM.b, "w"],
  ["Production planning & coordination", "Creative direction, shoot coordination, client servicing.", IM.g, ""],
];
const LEDS = [[IM.e, "Brand launches", "FRAME 01"], [IM.c, "Promotional events", "FRAME 02"], [IM.d, "Experiential marketing", "FRAME 03"]];
// "How we work" (PDF steps)
const STEPS = [
  ["Brief", "Your goals, audience, budget and dates.", IM.a],
  ["Concept", "A creative concept, plan and cost estimate.", IM.b],
  ["Talent and casting", "Models, actors, hosts, influencers and celebrities from our network.", IM.c],
  ["Production", "Venue, sets, crew, shoot and show-day management.", IM.d],
  ["Delivery", "Final films and photos, event coverage and a wrap report.", IM.k],
];
const ANG = 360 / STEPS.length; // dial spacing follows the number of steps

// PDF service sections (each is an H2)
const SERVICES = [
  ["Fashion shows and fashion week", "We organise fashion shows from concept to curtain call: show theme, designer line-up, casting and fittings, choreography, set and lighting, backstage management and media. We produce standalone shows, designer showcases, college and pageant shows, and fashion week segments. [CONFIRM: 1–2 named shows with city and year.]", IM.e],
  ["Ad film production", "We produce ad films, brand films and social-first video content. Our team handles the script, casting, location, shoot and post-production, and our talent divisions supply models, actors and influencers for the cast. Formats include TV and digital commercials, product films, reels and YouTube pre-roll.", IM.h],
  ["Brand launch events and brand activations", "We plan product launches, store openings, press events and on-ground brand activations in Kochi and across India. That covers venue, design and production, hosts and performers, celebrity appearances, influencer invites and live coverage on Influserv Social.", IM.k],
  ["Celebrity campaigns", null, IM.b],
  ["Fashion photoshoots and commercial shoots", "We produce fashion, lifestyle, catalogue and commercial photoshoots with creative direction, styling, models, photographers and production planning, in studio or on location.", IM.hero],
];
const SHEET = [["09:00", "Experiences", "Concept, proposal and production plan agreed with the brand."], ["11:00", "Talent Management", "Models and creators shortlisted from the open market, availability coordinated."], ["11:30", "Talents", "An exclusive Influserv artist joins, where the campaign calls for one."], ["14:00", "Experiences", "The show, shoot or activation is executed and managed on the day."], ["18:00", "Social", "The campaign is documented and showcased on Influserv Social."]];
const WORK = [["Fashion show", IM.e], ["Ad film", IM.h], ["Brand launch", IM.k], ["Photoshoot", IM.hero], ["Corporate event", IM.c], ["Activation", IM.i], ["Celebrity campaign", IM.b], ["Behind the scenes", IM.d]];
const L = "/videos/logos/";
const BRANDS = [["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"], ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"], ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"], ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"], ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"]].map(([n, f]) => [n, encodeURI(L + f)]);

function Beams({ light }) {
  return <>{[["10%", -22, 16, 11], ["38%", 18, -20, 14], ["64%", -14, 24, 9]].map(([l, a, b, d], i) => <i className="bm" key={i} style={{ left: l, "--a": a + "deg", "--b": b + "deg", "--d": d + "s", background: i === 1 ? "linear-gradient(180deg,rgba(242,87,154,.7),transparent 72%)" : undefined }} />)}</>;
}

export default function InfluservExperiences({ onOpenInquiry }) {
  const root = useRef(null), cvs = useRef(null), gsc = useRef(null), cur = useRef(null);
  const [li, setLi] = useState(0), [si, setSi] = useState(0), [pn, setPn] = useState(0), [rw, setRw] = useState(0);
  const [fail, setFail] = useState(false), [dgOn, setDgOn] = useState(false), [dgg, setDgg] = useState(false);

  useEffect(() => { const t = setInterval(() => setRw((v) => (v + 1) % SHEET.length), 2400); return () => clearInterval(t); }, []);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.2 });
    qa(".rv").forEach((n) => io.observe(n));
    const cl = (v) => Math.min(1, Math.max(0, v)), ease = (t) => 1 - Math.pow(1 - t, 3);
    // LED wall images
    const canvas = cvs.current, ctx = canvas.getContext("2d"), tiny = document.createElement("canvas"), tctx = tiny.getContext("2d");
    const W = 1280, H = 720; canvas.width = W; canvas.height = H;
    const imgs = LEDS.map(([im]) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onerror = () => setFail(true); i.src = U(im, 1400); return i; });
    const draw = (img, q) => {
      if (!img.complete || !img.naturalWidth) return;
      const s = 0.012 + 0.988 * q * q, w = Math.max(6, Math.round(W * s)), h = Math.max(4, Math.round(H * s));
      tiny.width = w; tiny.height = h;
      const r = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = w / r, ih = h / r;
      tctx.drawImage(img, (img.naturalWidth - iw) / 2, (img.naturalHeight - ih) / 2, iw, ih, 0, 0, w, h);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(tiny, 0, 0, W, H);
    };
    let raf = 0, ll = -1, ls = -1;
    const tick = () => {
      raf = 0;
      const vh = innerHeight, r1 = q(".led").getBoundingClientRect(), p = cl(-r1.top / (r1.height - vh)) * LEDS.length * 0.999, k = Math.floor(p), t = p - k;
      const qv = t < 0.5 ? ease(t / 0.5) : t > 0.88 ? 1 - ease((t - 0.88) / 0.12) * 0.9 : 1;
      draw(imgs[Math.min(k, LEDS.length - 1)], qv);
      if (k !== ll) { ll = k; setLi(Math.min(k, LEDS.length - 1)); }
      const r2 = q(".rs").getBoundingClientRect(), s = Math.min(STEPS.length - 1, Math.floor(cl(-r2.top / (r2.height - vh)) * STEPS.length * 0.999));
      el.style.setProperty("--sp", cl(-r2.top / (r2.height - vh)));
      if (s !== ls) { ls = s; setSi(s); }
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    imgs.forEach((i) => (i.onload = on)); tick();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  // drag-to-explore gallery
  useEffect(() => {
    const sc = gsc.current; let down = false, sx = 0, sl = 0;
    const d = (e) => { down = true; sx = e.clientX; sl = sc.scrollLeft; setDgg(true); };
    const m = (e) => { if (cur.current) cur.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; if (down) sc.scrollLeft = sl - (e.clientX - sx); };
    const u = () => { down = false; setDgg(false); };
    sc.addEventListener("pointerdown", d); addEventListener("pointermove", m); addEventListener("pointerup", u);
    return () => { sc.removeEventListener("pointerdown", d); removeEventListener("pointermove", m); removeEventListener("pointerup", u); };
  }, []);

  const talk = () => (onOpenInquiry ? onOpenInquiry("Influserv Experiences") : (location.href = "mailto:hello@influserv.com"));
  // "Plan your event" buttons are real links to /contact?type=brand (crawlable, per the PDF).
  // If the inquiry modal is passed in, it opens instead and the link is not followed.
  const brief = (e) => { if (onOpenInquiry) { e.preventDefault(); talk(); } };
  const R = 41, circ = 2 * Math.PI * 46;
  const prog = (si + 1) / STEPS.length;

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
        <section className="eh pad">
          <img src={U(IM.e, 1800)} alt="" aria-hidden="true" />
          <Beams />
          <nav className="bcr" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Influserv Experiences</li></ol></nav>
          <div className="c">
            <h1 className="lab" style={{ margin: "0 0 14px", maxWidth: "none" }}>Fashion Shows, Ad Films and Brand Events</h1>
            <div className="slg">From idea to the main stage</div>
            <p>Influserv Experiences is the events and production division of Influserv Collective. We are fashion show organisers, an ad film production team and an event management company in Kochi [CONFIRM], producing fashion shows, ad films, brand launch events, celebrity campaigns and photoshoots across India. We take each project from first idea to final delivery, with talent from our own roster and media coverage through Influserv Social.</p>
            <div className="row"><a className="btn" href={BRIEF_URL} onClick={brief}>Plan your event with us →</a><a className="btn o" href="#past-work">See past work ↓</a></div>
          </div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => ["Fashion shows", "Corporate events", "Activations", "Photoshoots", "Ad films", "Brand launches", "Campaigns"].map((t) => <span key={t + k}>{t} ✦</span>))}</div></div>

        {/* WHAT WE CREATE */}
        <section className="sx pad bn" id="create">
          <span className="lab">What we create</span>
          <h2 className="an rv">Ten ways we bring brands to life</h2>
          <div className="bg">{BEN.map(([t, d, im, c], i) => <div className={"bt " + c} key={t}><img src={U(im, 900)} alt={`${t}, Influserv Experiences`} loading="lazy" /><small>{String(i + 1).padStart(2, "0")}</small><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        {/* SERVICES (PDF H2 sections) */}
        <section className="sx pad svc" id="services">
          <div className="top"><span className="lab" style={{ color: "#c2185b" }}>Our services</span><p>Fashion show organisers, ad film production and an event management company, in Kochi and across India.</p></div>
          {SERVICES.map(([t, d, im], i) => (
            <article className="svr" key={t}>
              <span className="n">0{i + 1}</span>
              <h2>{t}</h2>
              <p>{d ?? <>We run celebrity-, model- and influencer-led campaigns matched to your audience, combining endorsements, shoots and appearances into one coordinated campaign. See also <a href="/talent-management">Talent Management for celebrity bookings</a>.</>}</p>
              <div className="ph"><img src={U(im, 500)} alt={`${t}, Influserv Experiences`} loading="lazy" /></div>
            </article>))}
        </section>

        {/* LED WALL */}
        <section className="led">
          <div className="st">
            <div className="hd"><span className="lab">On the big screen</span><h2 className="an">Launch day, resolved</h2></div>
            <div className="wl">
              {fail ? LEDS.map(([im], i) => <img key={i} className={li === i ? "on" : ""} src={U(im, 1400)} alt="" />) : <canvas ref={cvs} aria-hidden="true" />}
              {fail && <canvas ref={cvs} hidden />}
              <div className="cap"><b key={li}>{LEDS[li][1]}</b><span>{LEDS[li][2]}</span></div>
            </div>
            <div className="sub">Brand launches, promotional events and experiential marketing, planned to look sharp from the back row.</div>
          </div>
        </section>

        {/* RUN OF SHOW */}
        <section className="rs" id="approach">
          <div className="st">
            <div className="bgs" aria-hidden="true">{STEPS.map(([, , im], i) => <img key={i} className={si === i ? "on" : ""} src={U(im, 1200)} alt="" />)}</div>
            <div className="hd"><span className="lab" style={{ color: "#c2185b" }}>Run of show</span><h2 className="an">How we work</h2></div>
            <div className="dial">
              <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="tr" cx="50" cy="50" r="46" /><circle className="pg" cx="50" cy="50" r="46" strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} style={{ transition: "stroke-dashoffset .8s" }} /></svg>
              <div className="hand" style={{ "--rot": si * ANG + "deg" }} aria-hidden="true" />
              {STEPS.map((_, i) => { const a = (-90 + i * ANG) * Math.PI / 180; return <div className={"nd" + (si === i ? " on" : "")} key={i} style={{ left: 50 + R * Math.cos(a) + "%", top: 50 + R * Math.sin(a) + "%" }}>{i + 1}</div>; })}
              {/* every step is in the HTML; only the active one is shown */}
              {STEPS.map(([t, d], i) => <div className={"ct" + (si === i ? " on" : "")} key={t}><small>STEP 0{i + 1} / 0{STEPS.length}</small><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        {/* TWO WAYS */}
        <section className="sx pad tw">
          <span className="lab">Two ways to start</span>
          <h2 className="an rv">Bring a brief, or let us bring the idea</h2>
          <div className="tws">
            {[["01", "You have a brief", "Share your objectives and we respond with a creative concept, scope and commercial estimate.", "Share your brief →", IM.c], ["02", "You don't have one yet", "We work with our marketing and business development team to approach brands across India, understand their objectives and pitch relevant ideas.", "Start a conversation →", IM.hero]].map(([n, t, d, b, im], i) => (
              <div className={"pn" + (pn === i ? " on" : "")} key={t} onMouseEnter={() => setPn(i)} onClick={() => setPn(i)}>
                <img src={U(im, 1100)} alt="" loading="lazy" /><small>{n}</small><h3>{t}</h3>
                <div className="mo"><p>{d}</p><a className="btn" href={BRIEF_URL} onClick={brief}>{b}</a></div>
              </div>))}
          </div>
        </section>

        {/* CALL SHEET */}
        <section className="sx pad cs">
          <span className="lab" style={{ color: "#c2185b" }}>One ecosystem on set</span>
          <h2 className="an rv">How the divisions work together</h2>
          <div className="sheet">
            <div className="th"><span>CALL SHEET · <b>SAMPLE CAMPAIGN</b></span><span>INFLUSERV</span></div>
            {SHEET.map(([tm, dp, t], i) => <div className={"rw" + (rw === i ? " on" : "")} key={tm}><span className="tm">{tm}</span><span className="dp">{dp}</span><p>{t}</p></div>)}
          </div>
          <p className="fn">Illustrative schedule. A campaign built by Experiences may use creators and models from Talent Management, or an exclusive artist from Talents, and is showcased on Influserv Social.</p>
        </section>

        {/* DRAG GALLERY */}
        <section className="sx gal" id="past-work" onMouseEnter={() => setDgOn(true)} onMouseLeave={() => setDgOn(false)}>
          <div className="pad"><span className="lab">Drag to explore</span><h2 className="an rv">Past work</h2></div>
          <div className={"sc" + (dgg ? " dg" : "")} ref={gsc}>{WORK.map(([t, im], i) => <div className="gi" key={t}><img src={U(im, 800)} alt={`${t}, Influserv Experiences`} loading="lazy" draggable="false" /><div className="cp"><small>0{i + 1}</small><b>{t}</b></div></div>)}</div>
          <p className="nt">[CONFIRM: gallery of 6–12 projects. Caption format: Project · Brand · City · Month Year. Alt text: "[What it shows], [project], Influserv Experiences".]</p>
          <div className={"dgc" + (dgOn ? " on" : "")} ref={cur} aria-hidden="true">DRAG</div>
        </section>

        {/* BRANDS */}
        <section className="sx pad br">
          <div className="hd"><div className="cnt rv">{BRANDS.length}</div><h2 className="an rv">brands we've worked with</h2></div>
          {[false, true].map((rv) => (
            <div className={"mr" + (rv ? " r" : "")} key={String(rv)} aria-hidden={rv}>
              <div className="trk">{[0, 1].map((k) => <div className="grp" key={k}>{(rv ? [...BRANDS].reverse() : BRANDS).map(([n, src]) => <div className="lg" key={n}><img src={src} alt={`${n} logo`} onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} /><span className="fb">{n}</span></div>)}</div>)}</div>
            </div>
          ))}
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
        <section className="cta pad">
          <img src={U(IM.e, 1600)} alt="" /><Beams />
          <h2 className="an rv">Planning a show, shoot or launch?</h2>
          <p className="rv">Tell us what you have in mind and we'll send ideas and a plan.</p>
          <div className="row rv"><a className="btn" href={BRIEF_URL} onClick={brief}>Plan your event with us →</a><a className="btn o" href="/talent-management">Need talent? See Talent Management</a></div>
        </section>
      </main>
    </div>
  );
}