import { useEffect, useRef, useState } from "react";

/* INFLUSERV CREATORS page content only (no header / footer).
   Same family as the other pages (black / pink / white, Anton + Plus Jakarta), photo-led.
   The roster (names, niches, cities, follower counts, bios, handles) is taken from the creators data on your site.
   Plain React, no extra libraries. Pass onOpenInquiry to open your inquiry modal. */
/* ── SEO for this page (from "Influserv Collective Website SEO & Content Changes", Part 2 §7 + Steps 3, 4, 6) ──
   If the shared <Seo path="/creators" /> component from src/seo.ts (Step 3) exists, use it instead of the
   <title>/<meta>/<link> tags rendered below. React 19 moves these tags into <head> automatically;
   on React 18, wrap them in <Helmet> from react-helmet-async.
   Nothing marked [CONFIRM] may go live: replace it with the real fact, or remove that sentence. */
const SITE = "{domain}"; // [CONFIRM] final domain, e.g. "https://www.influserv.in" (no trailing slash)
const PAGE = {
  path: "/creators",
  title: "Models & Influencers in Kerala | Influserv Collective",
  description: "Meet the models, actors and influencers in Kerala represented by Influserv Collective. View profiles and book talent for your next campaign.",
  image: "/og/default.jpg", // 1200 × 630 JPG under 200 KB in public/og/
};
const PAGE_URL = SITE + PAGE.path;
// Filters on this page change React state only, not the URL, so the canonical above is enough.
// If filters ever write to the URL (e.g. /creators?type=models), keep the canonical pointing to /creators.

/* Profile pages (/creators/[name-slug]) don't exist yet. Linking to them now would create broken links,
   so the "View [first name]'s profile →" link stays off until those pages are live. */
const PROFILES_LIVE = false;
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* Schema (Step 6): CollectionPage + BreadcrumbList. Person schema goes on each profile page later.
   Organization (6a) lives in the shared layout and is referenced here by @id. */
const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Our Models and Influencers",
    description: PAGE.description,
    url: PAGE_URL,
    publisher: { "@id": SITE + "/#org" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Creators", item: PAGE_URL },
    ],
  },
];

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const SITE_IMG = "https://influservcollective.com/assets/img/influencer/"; // your own creator photos
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

function Im({ src, fb, alt = "", ...p }) {
  return <img src={src} alt={alt} loading="lazy" draggable="false" onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = 1; e.currentTarget.src = U(fb, 800); } }} {...p} />;
}

// [CONFIRM: real roster. Remove all sample names (Alex Carter, Zoya Siddiqui, Meera Krishnan, Rohan Nair, Vikram Rao,
//  Ananya Sharma, Kabir Verma, Arjun Menon) unless they are real people who have agreed to be listed.]
// PDF card format: photo, name, category (e.g. "Beauty influencer"), city, platforms + follower range
// (e.g. "Instagram 120K · YouTube 45K"), one-line bio. PDF filter groups: Models · Actors · Fashion influencers ·
// Beauty influencers · Lifestyle · Tech · Food · Comedy · Artists and hosts — set "group" to these once the real roster is in.
// [name, category, location, followers, handle, bio, photo (site file or null), fallback photo, group]
const RAW = [
  ["Alex Carter", "Fashion Icon", "Mumbai, India", "240K+", "alexcarter", "Fashion storyteller blending streetwear aesthetics with high-editorial brand campaigns.", "makeup.jpg", IM.hero, "Fashion & beauty"],
  ["Pallavi", "Food Blogger", "Kochi, Kerala", "180K+", "pallavi", "Exploring regional culinary gems, café culture, and visual food storytelling across South India.", "pallavi.jpg", IM.a, "Food & travel"],
  ["Matin", "Fitness Guru", "Bengaluru, India", "310K+", "matin", "Functional training coach and lifestyle creator inspiring high-energy wellness communities.", "matin.jpg", IM.g, "Auto & fitness"],
  ["Ava Thompson", "Travel Blogger", "Goa & Global", "420K+", "avathompson", "Capturing slow travel, boutique stays, and cinematic destination guides for modern explorers.", "travel.jpg", IM.b, "Food & travel"],
  ["Rohan Nair", "Tech & Gadgets", "Kochi, Kerala", "150K+", "rohannair", "Breaking down consumer tech, creator gear, and AI workflows with crisp, honest reviews.", null, IM.f, "Tech & finance"],
  ["Meera Krishnan", "Beauty & Skincare", "Chennai, India", "290K+", "meerakrishnan", "Ingredient-first skincare educator and bridal beauty artist trusted by conscious shoppers.", null, IM.b, "Fashion & beauty"],
  ["Kabir Verma", "Lifestyle & Comedy", "Delhi, India", "510K+", "kabirverma", "Relatable everyday humor and high-retention short-form sketches built for viral brand recall.", null, IM.g, "Lifestyle & entertainment"],
  ["Diya Menon", "Art & Design", "Bengaluru, India", "135K+", "diyamenon", "Visual artist and DIY design creator turning everyday spaces into vibrant aesthetic studios.", null, IM.e, "Art & design"],
  ["Arjun Menon", "Automobile & Bikes", "Ernakulam, Kerala", "215K+", "arjunmenon", "Automotive reviewer and highway touring creator covering performance bikes, road trips, and rider gear.", null, IM.h, "Auto & fitness"],
  ["Ananya Sharma", "Dance & Reels", "Mumbai, India", "460K+", "ananyasharma", "Choreographer and high-energy reel creator known for trending audio hooks and brand dance challenges.", null, IM.i, "Lifestyle & entertainment"],
  ["Vikramaditya Rao", "Finance & Career", "Hyderabad, India", "195K+", "vikramrao", "Simplifying personal finance, creator economy trends, and young-professional career moves in crisp reels.", null, IM.j, "Tech & finance"],
  ["Zoya Siddiqui", "Modest Fashion", "Bengaluru, India", "275K+", "zoyasiddiqui", "Curating chic everyday styling, capsule wardrobes, and festive edits with strong community engagement.", null, IM.k, "Fashion & beauty"],
];
const CRE = RAW.map(([n, cat, loc, fol, h, bio, file, fb, group]) => ({ n, cat, loc, fol, h, bio, group, fb, img: file ? SITE_IMG + file : U(fb, 800), tier: parseInt(fol) >= 500 ? "Celebrity" : parseInt(fol) >= 50 ? "Macro" : "Micro" }));
const GROUPS = ["All", ...Array.from(new Set(CRE.map((c) => c.group)))];
const TIERS = [["Micro", "1k – 50k", "High-engagement, niche marketing. Best for authentic and targeted campaigns.", IM.a, 36], ["Macro", "50k – 500k", "Balance reach and relatability. Ideal for growing visibility at scale.", IM.hero, 66], ["Celebrity", "500k+", "Star-powered campaigns, perfect for big brand launches and events.", IM.d, 96]];
const WAYS = [["Creator community", "A growing community of creators across fashion, food, travel, tech, fitness, art and more.", IM.i], ["Brand collaborations", "We connect creators with brands and opportunities that fit their style, audience and goals.", IM.c], ["Campaign opportunities", "Creator-led activations coordinated through the Influserv ecosystem and showcased on Influserv Social.", IM.e]];
const SCAT = [[0, 4, 12, 190, 60, -6], [3, 20, 62, 150, 30, 5], [6, 36, 6, 170, 80, 4], [9, 70, 10, 190, 50, 6], [1, 83, 56, 160, 90, -5], [4, 60, 68, 150, 24, -3], [7, 8, 40, 140, 46, 3], [10, 88, 24, 140, 36, -7], [11, 46, 76, 130, 70, 5], [2, 27, 28, 130, 20, -4]];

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
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}.btn.k{background:#0f0b12;border-color:#0f0b12}.btn.k:hover{background:#fff;color:#000;border-color:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}@keyframes fy{50%{translate:0 -14px}}

/* hero: depth scatter */
.ch{position:relative;min-height:100vh;display:grid;place-items:center;text-align:center;overflow:hidden;background:radial-gradient(50% 50% at 50% 50%,rgba(242,87,154,.25),transparent 70%),#050505;padding-block:100px}
.sc{position:absolute;overflow:hidden;border-radius:18px;border:2px solid rgba(255,255,255,.85);box-shadow:0 24px 50px -16px rgba(0,0,0,.8);translate:calc(var(--mx,0) * var(--d) * 1px) calc(var(--my,0) * var(--d) * 1px);rotate:var(--r);transition:translate .25s ease-out;aspect-ratio:3/4}
.sc img{width:100%;height:100%;object-fit:cover;animation:fy 7s ease-in-out infinite;animation-delay:var(--dl)}
.ch .hc{position:relative;z-index:3;max-width:760px;padding:0 20px}.ch h1{margin:6px 0 20px;text-shadow:0 4px 40px #050505}.ch p{max-width:50ch;margin:0 auto 28px;opacity:.85;text-shadow:0 2px 20px #050505}.ch .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.ch .hc:before{content:"";position:absolute;inset:-8% -10%;background:radial-gradient(closest-side,rgba(5,5,5,.85),transparent);z-index:-1}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 36s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase}

/* stories */
.stR{background:#050505;padding-block:80px 40px}
.rail{display:flex;gap:22px;overflow-x:auto;padding:30px 0 10px;scrollbar-width:none}.rail::-webkit-scrollbar{display:none}
.rail button{all:unset;cursor:pointer;flex:none;width:96px;text-align:center;font-size:.76rem;font-weight:700}.rail button:focus-visible{outline:3px solid var(--pk);border-radius:14px}
.ring{width:92px;height:92px;border-radius:50%;padding:4px;background:conic-gradient(var(--pk),#ffa27a,#fff,var(--pk));margin:auto;transition:transform .4s}.ring img{width:100%;height:100%;object-fit:cover;border-radius:50%;border:4px solid #050505}
.rail button:hover .ring{transform:scale(1.1) rotate(10deg)}.rail em{display:block;margin-top:8px;font-style:normal}
.sv{position:fixed;inset:0;z-index:300;background:rgba(5,5,5,.9);display:grid;place-items:center}
.sv .cd{position:relative;width:min(420px,94vw);height:min(760px,92vh);border-radius:26px;overflow:hidden;background:#000;display:flex;flex-direction:column;justify-content:flex-end;animation:pop .45s cubic-bezier(.2,.9,.3,1.2)}@keyframes pop{from{transform:scale(.85);opacity:0}}
.sv .cd>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kb 8s ease-out forwards}@keyframes kb{from{transform:scale(1.15)}}
.sv .cd:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.1) 60%,rgba(0,0,0,.5))}
.bars{position:absolute;z-index:4;top:12px;left:12px;right:12px;display:flex;gap:3px}.bars i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}.bars i.d b,.bars i.c b{display:block;height:100%;background:#fff;width:100%}.bars i.c b{animation:pg 7s linear forwards;transform-origin:left}@keyframes pg{from{transform:scaleX(0)}}
.sv .hd{position:absolute;z-index:4;top:26px;left:14px;right:14px;display:flex;align-items:center;gap:10px;font-weight:800;font-size:.9rem}.sv .hd img{width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid var(--pk)}.sv .hd button{all:unset;margin-left:auto;font-size:1.6rem;cursor:pointer}
.sv .tap{all:unset;position:absolute;z-index:3;top:70px;bottom:260px;width:34%;cursor:pointer}.sv .tap.l{left:0}.sv .tap.r{right:0}
.sv .bd{position:relative;z-index:4;padding:24px}.sv small{color:var(--pk);font-weight:800;letter-spacing:.16em;font-size:.68rem;text-transform:uppercase}.sv h3{font:400 2.6rem/1 var(--an);text-transform:uppercase;margin:6px 0}.sv p{opacity:.85;font-size:.92rem;margin-bottom:12px}.sv .mt{display:flex;gap:14px;font-size:.78rem;opacity:.8;margin-bottom:16px}.sv .ac{display:flex;gap:10px;flex-wrap:wrap}

/* trading cards */
.rost{background:#f4efea;color:#0f0b12}
.rost .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:44px;border-bottom:1px solid rgba(15,11,18,.2);padding-bottom:26px}
.tabs{display:flex;gap:22px;flex-wrap:wrap}.tabs button{all:unset;cursor:pointer;font-size:.84rem;font-weight:700;opacity:.5;position:relative;padding:6px 0;transition:opacity .3s}.tabs button:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--pk);transform:scaleX(0);transform-origin:left;transition:transform .4s}.tabs button.on,.tabs button:hover{opacity:1}.tabs button.on:after{transform:none}.tabs button:focus-visible{outline:3px solid var(--pk)}
.cg{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;perspective:1400px}
.tc{all:unset;display:block;cursor:pointer;aspect-ratio:3/4.2;position:relative;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out;animation:up .8s both;animation-delay:var(--d)}
@keyframes up{from{opacity:0;transform:translateY(30px)}}
.tc:focus-visible{outline:3px solid var(--pk);outline-offset:4px;border-radius:18px}
.tci{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}.tc.fl .tci{transform:rotateY(180deg)}
.fc,.bc{position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 24px 40px -18px rgba(15,11,18,.55)}
.fc img{width:100%;height:100%;object-fit:cover}
.fc:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent 55%)}
.fc .sh{position:absolute;inset:0;z-index:3;background:radial-gradient(260px circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.35),transparent 60%),linear-gradient(115deg,transparent 30%,rgba(242,87,154,.25) 45%,rgba(120,200,255,.2) 55%,transparent 70%);mix-blend-mode:overlay;opacity:0;transition:opacity .3s}.tc:hover .fc .sh{opacity:1}
.fc .tr{position:absolute;z-index:4;top:12px;left:12px;background:#fff;color:#0f0b12;font-size:.6rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:5px 12px;border-radius:99px}.fc .tr.cel{background:var(--pk);color:#fff}
.fc .cp{position:absolute;z-index:4;left:16px;right:16px;bottom:14px;color:#fff}.fc b{display:block;font:400 1.9rem/1 var(--an);text-transform:uppercase}.fc span{font-size:.76rem;opacity:.85}.fc .fo{display:flex;justify-content:space-between;margin-top:8px;font-size:.7rem;font-weight:800;letter-spacing:.08em;color:#FFC2DB}
.bc{transform:rotateY(180deg);background:#0f0b12;color:#fff;padding:22px;display:flex;flex-direction:column;justify-content:space-between;border:2px solid var(--pk)}
.bc small{font-size:.62rem;font-weight:800;letter-spacing:.2em;color:var(--pk);text-transform:uppercase}.bc h4{font:400 1.7rem/1 var(--an);text-transform:uppercase;margin:6px 0 10px}.bc p{font-size:.84rem;opacity:.82}
.bc dl{display:grid;grid-template-columns:70px 1fr;gap:4px 8px;font-size:.78rem;margin:12px 0}.bc dt{opacity:.5;font-weight:700}.bc dd{font-weight:700}
.bc .ac{display:flex;gap:8px;flex-wrap:wrap}.bc .ac a,.bc .ac button{all:unset;cursor:pointer;font-size:.74rem;font-weight:800;border-radius:99px;padding:8px 14px;border:1.5px solid #fff;transition:.3s}.bc .ac a:hover{background:#fff;color:#000}.bc .ac button{background:var(--pk);border-color:var(--pk)}.bc .ac button:hover{background:#fff;color:#000;border-color:#fff}.bc .ac :focus-visible{outline:3px solid #fff}
.rost .hint{margin-top:26px;font-size:.8rem;opacity:.55}

/* reach bars */
.rch{background:#050505}
.rch .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:end}
.rch .bars2{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;height:min(64vh,520px);align-items:end}
.bar{position:relative;height:var(--h);border-radius:18px 18px 0 0;overflow:hidden;clip-path:inset(100% 0 0 0);transition:clip-path 1.3s cubic-bezier(.7,0,.2,1);transition-delay:var(--d)}.bars2.in .bar{clip-path:inset(0)}
.bar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.7) brightness(.6);transition:filter .6s}.bar:hover img{filter:none}
.bar:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent 60%)}
.bar .lb{position:absolute;z-index:2;left:14px;right:14px;top:14px}.bar small{font-size:.62rem;font-weight:800;letter-spacing:.2em;color:var(--pk);text-transform:uppercase}.bar b{display:block;font:400 clamp(1.6rem,3vw,2.6rem)/1 var(--an);text-transform:uppercase}
.rch .tx h2{margin-bottom:18px}.rch .tx p{max-width:44ch;opacity:.75}.rch .tx ul{list-style:none;margin-top:26px}.rch .tx li{padding:14px 0;border-top:1px solid rgba(255,255,255,.2);display:flex;justify-content:space-between;gap:20px;font-size:.92rem}.rch .tx li:last-child{border-bottom:1px solid rgba(255,255,255,.2)}.rch .tx li b{font:400 1.2rem var(--an);text-transform:uppercase;color:var(--pk);white-space:nowrap}.rch .tx li span{opacity:.75;text-align:right;max-width:30ch}

/* ways */
.way{background:var(--bl);color:#0f0b12}
.wy{display:flex;flex-direction:column;gap:12px;height:min(78vh,640px);margin-top:44px}
.wb{position:relative;flex:1;border-radius:24px;overflow:hidden;transition:flex .9s cubic-bezier(.2,.7,.2,1);display:flex;align-items:flex-end;padding:26px 30px;color:#fff;cursor:pointer}.wb.on{flex:3.4}
.wb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.8) brightness(.5);transition:filter .8s,transform 1.4s}.wb.on img{filter:brightness(.7);transform:scale(1.04)}
.wb>div{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-end;gap:24px;width:100%;flex-wrap:wrap}.wb small{font:700 .7rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk)}.wb h3{font:400 clamp(2rem,4.4vw,3.8rem)/1 var(--an);text-transform:uppercase}.wb p{max-width:44ch;font-size:.92rem;opacity:0;max-height:0;transition:.6s}.wb.on p{opacity:.9;max-height:100px}

/* join */
.jn{position:relative;overflow:hidden;background:#050505}
.jn .bg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(6,1fr);opacity:.22;filter:grayscale(.6)}.jn .bg img{width:100%;height:100%;object-fit:cover}
.jn:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#050505 20%,rgba(5,5,5,.7));z-index:1}
.jn .g{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center}
.jl{margin-top:30px}.jl a{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;border-top:1px solid rgba(255,255,255,.22);font:400 clamp(1.5rem,2.8vw,2.2rem) var(--an);text-transform:uppercase;transition:padding .35s,color .3s}.jl a:last-child{border-bottom:1px solid rgba(255,255,255,.22)}.jl a:hover{padding-left:14px;color:var(--pk)}.jl a span{font:500 .8rem 'Plus Jakarta Sans';opacity:.65;text-transform:none;text-align:right;max-width:24ch}
.jb{background:var(--pk);color:#000;border-radius:28px;padding:clamp(28px,4vw,50px);transform:rotate(1.5deg)}.jb h3{font:400 clamp(2.2rem,4vw,3.4rem)/.95 var(--an);text-transform:uppercase;margin-bottom:14px}.jb p{font-weight:600;margin-bottom:24px;max-width:34ch}

@media(max-width:900px){
 .cg{grid-template-columns:1fr 1fr}.rch .g,.jn .g{grid-template-columns:1fr}.rch .bars2{height:400px}.wy{height:auto}.wb{flex:none;min-height:100px}.wb.on{min-height:360px}.wb p{opacity:.9;max-height:100px}
 .jn .bg{grid-template-columns:repeat(3,1fr)}.sc{--d:0!important}
}
@media(max-width:520px){.cg{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tick div,.sc img{animation:none}.bar{clip-path:none}}

/* ── added for SEO content: new or re-tagged elements only, existing rules above are unchanged ── */
.ch .slg{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em;margin:6px 0 20px;text-shadow:0 4px 40px #050505}
.bc h3{font:400 1.7rem/1 var(--an);text-transform:uppercase;margin:6px 0 10px}
`;

export default function InfluservCreators({ onOpenInquiry }) {
  const root = useRef(null);
  const [flt, setFlt] = useState("All"), [fl, setFl] = useState(null), [sv, setSv] = useState(null), [wy, setWy] = useState(0);

  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.25 });
    el.querySelectorAll(".rv,.bars2").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const go = (d) => setSv((s) => (s === null ? s : s + d < 0 ? 0 : s + d >= CRE.length ? null : s + d));
  useEffect(() => {
    if (sv === null) return;
    const k = (e) => { if (e.key === "Escape") setSv(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [sv]);

  const mv = (e) => { const r = e.currentTarget.getBoundingClientRect(); root.current.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5) * 2); root.current.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5) * 2); };
  const tilt = (e) => { const t = e.currentTarget, r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; t.style.setProperty("--ry", (x - 0.5) * 14 + "deg"); t.style.setProperty("--rx", -(y - 0.5) * 12 + "deg"); t.style.setProperty("--gx", x * 100 + "%"); t.style.setProperty("--gy", y * 100 + "%"); };
  const untilt = (e) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const talk = (n) => (onOpenInquiry ? onOpenInquiry(n || "Creators") : (location.href = "mailto:hello@influserv.com"));
  const list = CRE.filter((c) => flt === "All" || c.group === flt);
  const S = sv !== null ? CRE[sv] : null;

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
      <meta property="og:image" content={SITE + PAGE.image} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      {SCHEMA.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <style>{CSS}</style>
      <main>
        {/* HERO */}
        <section className="ch" onMouseMove={mv}>
          {SCAT.map(([ci, x, y, w, d, r], i) => <div className="sc" key={i} aria-hidden="true" style={{ left: x + "%", top: y + "%", width: w, "--d": d, "--r": r + "deg" }}><Im src={CRE[ci].img} fb={CRE[ci].fb} style={{ "--dl": -i * 0.7 + "s" }} /></div>)}
          <div className="hc">
            <h1 className="lab" style={{ margin: "0 0 14px", textShadow: "none" }}>Our Models and Influencers</h1>
            <div className="slg">Meet the creators</div>
            <p>Meet the models, actors, influencers and artists represented by Influserv Talents and booked through Talent Management. Our roster brings together Kerala models and creators with audiences across India, in fashion, beauty, lifestyle, food, tech, comedy and more. Browse by category, open a profile, and request the talent you want for your next campaign, shoot or event.</p>
            <div className="row"><button className="btn" onClick={() => talk("Find creators")}>Request talent →</button><a className="btn o" href="#join">Want to join the roster?</a></div>
          </div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => CRE.map((c) => <span key={c.n + k}>{c.cat} ✦</span>))}</div></div>

        {/* STORIES RAIL */}
        <section className="stR pad">
          <span className="lab">Tap a story</span>
          <h2 className="an rv">Today on the roster</h2>
          <div className="rail">{CRE.map((c, i) => <button key={c.n} onClick={() => setSv(i)} aria-label={"Open story: " + c.n}><span className="ring"><Im src={c.img} fb={c.fb} /></span><em>{c.n.split(" ")[0]}</em></button>)}</div>
        </section>

        {/* ROSTER: trading cards */}
        <section className="sx pad rost" id="roster">
          <div className="top">
            <div><span className="lab" style={{ color: "#c2185b" }}>The roster</span><h2 className="an rv">Collect the whole set</h2></div>
            <div className="tabs" role="tablist">{GROUPS.map((g) => <button key={g} role="tab" aria-selected={flt === g} className={flt === g ? "on" : ""} onClick={() => { setFlt(g); setFl(null); }}>{g}</button>)}</div>
          </div>
          <div className="cg">{list.map((c, i) => (
            <div role="button" tabIndex={0} className={"tc" + (fl === c.n ? " fl" : "")} key={flt + c.n} style={{ "--d": i * 0.06 + "s" }} onMouseMove={tilt} onMouseLeave={untilt} onClick={() => setFl(fl === c.n ? null : c.n)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFl(fl === c.n ? null : c.n); } }} aria-label={c.n + ", " + c.cat + ". Press to flip."}>
              <span className="tci">
                <span className="fc"><Im src={c.img} fb={c.fb} alt={`${c.n}, ${c.cat}, Influserv Collective`} /><i className="sh" /><span className={"tr" + (c.tier === "Celebrity" ? " cel" : "")}>{c.tier}</span><span className="cp"><b>{c.n}</b><span>{c.cat}</span><span className="fo"><span>{c.loc}</span><span>{c.fol}</span></span></span></span>
                <span className="bc"><span><small>{c.cat}</small><h3>{c.n}</h3><p>{c.bio}</p><dl><dt>Followers</dt><dd>{c.fol}</dd><dt>Based in</dt><dd>{c.loc}</dd><dt>Handle</dt><dd>@{c.h}</dd></dl></span><span className="ac">{PROFILES_LIVE && <a href={`/creators/${slug(c.n)}`} onClick={(e) => e.stopPropagation()}>View {c.n.split(" ")[0]}'s profile →</a>}<a href={`https://instagram.com/${c.h}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Instagram ↗</a><button type="button" onClick={(e) => { e.stopPropagation(); talk("Collaborate with " + c.n); }}>Collaborate</button></span></span>
              </span>
            </div>))}</div>
          <p className="hint">Press a card to flip it. [CONFIRM: real roster with each person's consent; remove sample names before launch.]</p>
        </section>

        {/* REACH BARS */}
        <section className="sx pad rch">
          <div className="g">
            <div className="tx">
              <span className="lab">Find influencers</span>
              <h2 className="an rv">Pick your reach</h2>
              <p>Different goals need different audiences. Choose the tier that fits the campaign and we shortlist from there.</p>
              <ul>{TIERS.map(([n, r, d]) => <li key={n}><b>{n} · {r}</b><span>{d}</span></li>)}</ul>
              <button className="btn" style={{ marginTop: 28 }} onClick={() => talk("Find creators")}>Tell us your goal →</button>
            </div>
            <div className="bars2">{TIERS.map(([n, r, , im, h], i) => <div className="bar" key={n} style={{ "--h": h + "%", "--d": i * 0.2 + "s" }}><img src={U(im, 700)} alt="" loading="lazy" /><div className="lb"><small>{n}</small><b>{r}</b></div></div>)}</div>
          </div>
        </section>

        {/* HOW WE WORK WITH CREATORS */}
        <section className="sx pad way">
          <span className="lab" style={{ color: "#c2185b" }}>How it works</span>
          <h2 className="an rv">Creators and brands, connected</h2>
          <div className="wy">{WAYS.map(([t, d, im], i) => <div className={"wb" + (wy === i ? " on" : "")} key={t} onMouseEnter={() => setWy(i)} onClick={() => setWy(i)}><img src={U(im, 1400)} alt="" loading="lazy" /><div><div><small>0{i + 1}</small><h3>{t}</h3></div><p>{d}</p></div></div>)}</div>
        </section>

        {/* JOIN */}
        <section className="sx pad jn" id="join">
          <div className="bg" aria-hidden="true">{[IM.hero, IM.g, IM.b, IM.i, IM.k, IM.d].map((im, i) => <img key={i} src={U(im, 500)} alt="" />)}</div>
          <div className="g">
            <div>
              <span className="lab">Are you a creator?</span>
              <h2 className="an rv">Join the roster</h2>
              <div className="jl">
                <a href="/talent">Sign with Influserv Talents<span>Exclusive, long-term management</span></a>
                <a href="/talent-management">Get booked through Talent Management<span>Open-market, per assignment</span></a>
                <a href="/academy">Train at the Academy<span>For aspiring creators</span></a>
              </div>
            </div>
            <div className="jb rv"><h3>Are you a brand?</h3><p>Tell us about your campaign, audience and goals. We will bring you the creators who fit.</p><button className="btn k" onClick={() => talk("Find creators")}>Find creators →</button></div>
          </div>
        </section>
      </main>

      {/* STORY VIEWER */}
      {S && (
        <div className="sv" role="dialog" aria-modal="true" aria-label={S.n} onClick={(e) => e.target === e.currentTarget && setSv(null)}>
          <div className="cd" key={sv}>
            <Im src={S.img} fb={S.fb} alt={`${S.n}, ${S.cat}, Influserv Collective`} />
            <div className="bars">{CRE.map((_, i) => <i key={i + "-" + sv} className={i < sv ? "d" : i === sv ? "c" : ""}><b onAnimationEnd={() => i === sv && go(1)} /></i>)}</div>
            <div className="hd"><Im src={S.img} fb={S.fb} />{S.h}<button onClick={() => setSv(null)} aria-label="Close">×</button></div>
            <button className="tap l" onClick={() => go(-1)} aria-label="Previous story" /><button className="tap r" onClick={() => go(1)} aria-label="Next story" />
            <div className="bd"><small>{S.cat} · {S.tier}</small><h3>{S.n}</h3><p>{S.bio}</p><div className="mt"><span>{S.loc}</span><span>{S.fol} followers</span></div>
              <div className="ac"><a className="btn" href={`https://instagram.com/${S.h}`} target="_blank" rel="noreferrer">Instagram ↗</a><button className="btn o" onClick={() => { setSv(null); talk("Collaborate with " + S.n); }}>Collaborate</button></div></div>
          </div>
        </div>
      )}
    </div>
  );
}