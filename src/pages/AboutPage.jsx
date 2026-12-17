import { useEffect, useRef, useState } from "react";

/* INFLUSERV ABOUT page content only (no header / footer).
   Same look as the other pages (black / pink / white, Anton + Plus Jakarta).
   Text, headings, breadcrumb, links, alt text, title/description and schema follow the SEO & Content
   document (section 8: About). Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router. */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

// ---------- facts the Influserv team must confirm (empty values are simply not shown) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const FACTS = { founded: "", office: "", email: "", phone: "" }; // [CONFIRM] founding year, full office address, email, phone
const STORY_TEXT = ""; // [CONFIRM] paste the confirmed story (100 to 150 words). Until then a safe line is shown.
const SOCIAL_URLS = []; // [CONFIRM] Instagram, Facebook, YouTube, LinkedIn URLs
// [CONFIRM] add 2 to 4 leaders: { name, role, bio, img, fb, link, linkedin }
const LEADERS = [
  { name: "Rayyana Masoom Reaz", role: "Director", bio: "Known for directing high-fashion runways, luxury brand launches and immersive live experiences, Rayyana Masoom Reaz is the director and creative strategic force behind Influserv.", img: encodeURI("https://influservcollective.com/profile/assets/images/swarna.jpg"), fb: IM.hero, link: "https://influservcollective.com/profile/ryyana-masoom.php", linkedin: "" },
];

const SEO = { title: "About Influserv Collective | Talent Agency in Kerala", description: "Influserv Collective is a Kerala-based talent, media and events company with five divisions, from training new talent to running brand campaigns." };

const DIVS = [
  ["Influserv Social", "Influencer marketing and digital media.", "/social", "Explore influencer marketing", IM.c, "Influserv Social: influencer marketing and digital media"],
  ["Influserv Talents", "Exclusive, long-term management for models, actors, creators and artists.", "/talent", "Explore artist management", IM.d, "Influserv Talents: artist and model management"],
  ["Talent Management", "Casting and bookings for brands, agencies and productions.", "/talent-management", "Explore casting and bookings", IM.k, "Talent Management: casting and talent booking"],
  ["Talent Academy", "Modelling, grooming, pageant and acting classes.", "/academy", "Explore the modelling academy", IM.i, "Talent Academy: modelling and grooming classes"],
  ["Influserv Experiences", "Fashion shows, ad films, brand events and photoshoots.", "/experiences", "Explore fashion shows and events", IM.e, "Influserv Experiences: fashion shows, ad films and events"],
];
const BELIEFS = [
  ["Talent deserves a path.", "Training, representation and visibility should connect, not sit with separate companies."],
  ["Brands deserve results they can measure.", "Every campaign ends with a clear report."],
  ["No false promises.", "Our academy builds skills and portfolios. It never guarantees work."],
];
const TRACK = [["Train", "Talent Academy", IM.i], ["Be represented", "Influserv Talents", IM.d], ["Get booked", "Talent Management", IM.k], ["Be seen", "Influserv Social", IM.c]];
const L = "/videos/logos/";
const BRANDS = [["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"], ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"], ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"], ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"], ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"]].map(([n, f]) => [n, encodeURI(L + f)]);
const INTRO = "Influserv Collective is a talent agency and media company based in Kochi, Kerala, building India's talent, media and creative ecosystem.".split(" ");

function useSeo() {
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    document.title = SEO.title;
    const put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    const url = DOMAIN + "/about";
    put('meta[name="description"]', "meta", { name: "description", content: SEO.description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", SEO.title], ["og:description", SEO.description], ["og:url", url], ["og:image", DOMAIN + "/og/about.jpg"], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
    const ctx = "https://schema.org", id = DOMAIN + "/#org";
    const data = [
      { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], ...(SOCIAL_URLS.length ? { sameAs: SOCIAL_URLS } : {}) },
      { "@context": ctx, "@type": "AboutPage", name: SEO.title, url, description: SEO.description, mainEntity: { "@id": id } },
      ...LEADERS.map((p) => ({ "@context": ctx, "@type": "Person", name: p.name, jobTitle: p.role, image: p.img, worksFor: { "@id": id }, ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) })),
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "About", item: url }] },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="about-${i}"]`, "script", { type: "application/ld+json", "data-ld": "about-" + i }); n.textContent = JSON.stringify(o); return n; });
    return () => nodes.forEach((n) => n.remove());
  }, []);
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap');
:root{--pk:#F2579A;--bl:#FFDCEA;--an:Anton,'Plus Jakarta Sans',sans-serif;--sf:'Instrument Serif',serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:#050505;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.65;overflow-x:hidden}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}button{font:inherit}
:focus-visible{outline:3px solid var(--pk);outline-offset:3px}
.pad{padding-inline:clamp(18px,4.5vw,64px)}.sx{padding-block:110px}
h1.an,h2.an{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:99px;background:var(--pk);color:#fff;font-weight:700;font-size:.9rem;border:2px solid var(--pk);transition:.3s;cursor:pointer}
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.k{background:#0f0b12;border-color:#0f0b12}.btn.k:hover{background:#fff;color:#000;border-color:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}@keyframes up{from{opacity:0;transform:translateY(16px)}}

/* breadcrumb */
.bc{position:absolute;z-index:6;top:92px;left:clamp(18px,4.5vw,64px)}.bc ol{list-style:none;display:flex;gap:10px;font-size:.78rem;font-weight:700;letter-spacing:.06em}.bc li+li:before{content:"›";margin-right:10px;opacity:.5}.bc a{opacity:.7}.bc a:hover{opacity:1;color:var(--pk)}.bc [aria-current]{color:var(--pk)}

/* hero: five frames moving up and down */
.ah{position:relative;height:100vh;min-height:640px;overflow:hidden;display:grid;place-items:center;text-align:center;background:#050505}
.cols{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.cl{position:relative;overflow:hidden}.cl img{position:absolute;left:0;top:-14%;width:100%;height:128%;object-fit:cover;filter:brightness(.55) saturate(1.1);transform:translateY(calc(var(--sy,0) * var(--k) * 1px))}
.ah:after{content:"";position:absolute;inset:0;background:radial-gradient(55% 50% at 50% 50%,rgba(5,5,5,.88),rgba(5,5,5,.35) 80%);z-index:1}
.ah .hc{position:relative;z-index:3;padding:0 20px;max-width:1000px}.ah h1{margin:8px 0 20px}.ah p{max-width:50ch;margin:0 auto;opacity:.85}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}.tick div{display:flex;gap:40px;width:max-content;animation:mq 34s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase}

/* intro */
.it{background:#fff;color:#0f0b12}
.lead{font:400 clamp(2.2rem,5.4vw,4.8rem)/1.05 var(--an);text-transform:uppercase;max-width:15em}.lead .w{opacity:.16;transition:opacity .35s,color .35s}.lead .w.on{opacity:1}.lead .w.hi.on{color:var(--pk)}
.it p.d{max-width:62ch;margin-top:34px;font-size:1.05rem;opacity:.8}

/* story */
.sty{background:#050505}
.sty .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.sty p{max-width:52ch;opacity:.82;margin-top:18px}
.trk{margin-top:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;position:relative}
.trk:before{content:"";position:absolute;left:8%;right:8%;top:46px;height:3px;background:rgba(255,255,255,.18)}
.trk:after{content:"";position:absolute;left:8%;right:8%;top:46px;height:3px;background:var(--pk);transform-origin:left;transform:scaleX(0);transition:transform 2s cubic-bezier(.7,0,.2,1) .3s}.trk.in:after{transform:none}
.st{position:relative;z-index:1;text-align:center}.st .ph{width:92px;height:92px;border-radius:50%;overflow:hidden;margin:0 auto 14px;border:3px solid var(--pk);background:#111}.st .ph img{width:100%;height:100%;object-fit:cover}
.st b{display:block;font:400 1.25rem var(--an);text-transform:uppercase}.st span{font-size:.72rem;opacity:.65;font-weight:700;letter-spacing:.06em}
.sty .pic{position:relative;aspect-ratio:4/5;border-radius:6px;overflow:hidden;max-height:70vh}.sty .pic img{width:100%;height:100%;object-fit:cover}

/* divisions */
.dv{background:#f4efea;color:#0f0b12}
.dr{display:grid;grid-template-columns:90px 1fr 1fr;gap:34px;align-items:center;padding:30px 0;border-top:1px solid rgba(15,11,18,.2)}.dr:last-child{border-bottom:1px solid rgba(15,11,18,.2)}
.dr .n{font:400 clamp(3rem,6vw,5rem)/.9 var(--an);color:var(--pk)}
.dr h3{font:400 clamp(2rem,3.8vw,3.2rem)/1 var(--an);text-transform:uppercase;margin-bottom:8px}.dr p{opacity:.75;max-width:40ch}.dr a.go{display:inline-block;margin-top:14px;font-weight:800;font-size:.88rem;border-bottom:2px solid var(--pk);padding-bottom:2px}.dr a.go:hover{color:var(--pk)}
.dr .im{aspect-ratio:16/9;overflow:hidden;border-radius:6px;clip-path:inset(0 100% 0 0);transition:clip-path 1.2s cubic-bezier(.7,0,.2,1)}.dr.in .im{clip-path:inset(0)}
.dr .im img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s}.dr:hover .im img{transform:scale(1.07)}

/* beliefs */
.bl{background:#050505}
.bg{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:44px}
.bk{border-radius:26px;padding:34px;min-height:380px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .4s}.bk:hover{transform:translateY(-8px) rotate(-1deg)}
.bk:nth-child(1){background:var(--pk);color:#000}.bk:nth-child(2){background:#fff;color:#0f0b12}.bk:nth-child(3){background:#151515;color:#fff;border:1px solid rgba(255,255,255,.2)}
.bk .n{font:400 5rem/.8 var(--an);opacity:.9}.bk h3{font:400 clamp(1.8rem,2.8vw,2.5rem)/1.02 var(--an);text-transform:uppercase;margin-bottom:12px}.bk p{font-size:.95rem;opacity:.85;max-width:30ch}

/* leadership */
.ld{background:#fff;color:#0f0b12}
.lg{display:grid;gap:24px;margin-top:44px}
.lc{display:grid;grid-template-columns:.8fr 1.2fr;gap:50px;align-items:center;max-width:1000px}
.lc .ph{aspect-ratio:4/5;border-radius:6px;overflow:hidden;box-shadow:14px 14px 0 var(--pk)}.lc .ph img{width:100%;height:100%;object-fit:cover}
.lc small{font-size:.7rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#c2185b}.lc h3{font:400 clamp(2.4rem,5vw,4.4rem)/.98 var(--an);text-transform:uppercase;margin:8px 0 16px}.lc p{max-width:46ch;opacity:.78}.lc .ac{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}

/* brands */
.br{background:var(--pk);color:#000;overflow:hidden}
.br .hd{display:flex;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-bottom:12px}.br h2.bh{font:inherit;display:flex;align-items:flex-end;gap:26px;flex-wrap:wrap}.br .cn{font:400 clamp(6rem,18vw,15rem)/.82 var(--an)}.br .an2{font:400 clamp(2.4rem,5vw,4.4rem)/.95 var(--an);text-transform:uppercase}
.br p.s{max-width:56ch;font-weight:600;margin-bottom:44px}
.mr{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.mr+.mr{margin-top:18px}
.mr .t{display:flex;width:max-content;animation:mq 60s linear infinite}.mr.r .t{animation-direction:reverse;animation-duration:75s}.mr:hover .t{animation-play-state:paused}.mr .grp{display:flex;gap:18px;padding-right:18px}
.lgo{width:170px;height:88px;flex:none;background:#fff;border-radius:16px;display:grid;place-items:center;padding:14px}.lgo img{max-width:100%;max-height:100%;object-fit:contain}.lgo .fb{display:none;font:400 1.05rem var(--an);text-transform:uppercase;text-align:center}

/* company details */
.fs{background:#050505}
.fs dl{margin-top:44px;border-top:2px solid #fff;max-width:900px}
.fs .row{display:grid;grid-template-columns:200px 1fr;gap:20px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.2)}
.fs dt{font-size:.7rem;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:var(--pk);padding-top:.4em}.fs dd{font:400 clamp(1.3rem,2.4vw,2rem)/1.2 var(--an);text-transform:uppercase}.fs dd a{border-bottom:2px solid var(--pk)}
.fs .cta{margin-top:44px}

@media(max-width:900px){
 .cols{grid-template-columns:repeat(3,1fr)}.cl:nth-child(n+4){display:none}
 .sty .g,.lc{grid-template-columns:1fr}.trk{grid-template-columns:1fr 1fr;row-gap:30px}.trk:before,.trk:after{display:none}
 .dr{grid-template-columns:60px 1fr}.dr .im{grid-column:1/3}.bg{grid-template-columns:1fr}.bk{min-height:260px}.fs .row{grid-template-columns:1fr;gap:4px}.bc{top:84px}
}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tick div,.mr .t{animation:none}.lead .w{opacity:1}.dr .im{clip-path:none}.trk:after{transform:none}.cl img{transform:none}}
`;

export default function InfluservAbout() {
  const root = useRef(null);
  useSeo();

  useEffect(() => {
    const el = root.current, qa = (s) => [...el.querySelectorAll(s)];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.3 });
    qa(".rv,.trk,.dr").forEach((n) => io.observe(n));
    const words = qa(".lead .w"), lead = el.querySelector(".lead"), cl = (v) => Math.min(1, Math.max(0, v)); let raf = 0;
    const tick = () => {
      raf = 0; const vh = innerHeight;
      el.style.setProperty("--sy", scrollY);
      const r = lead.getBoundingClientRect(), p = cl((vh * 0.85 - r.top) / (r.height + vh * 0.2));
      words.forEach((w, i) => w.classList.toggle("on", i / words.length < p * 1.1));
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const facts = [["Brand name", "Influserv Collective"], ["Registered name", "Influserv Social Ventures Private Limited"], ...(FACTS.founded ? [["Founded", FACTS.founded]] : []), ["Office", (FACTS.office ? FACTS.office + ", " : "") + "Kochi, Kerala"], ["Serves", "Kerala and all of India"], ...(FACTS.email || FACTS.phone ? [["Contact", [FACTS.email, FACTS.phone].filter(Boolean).join(" · ")]] : [])];

  return (
    <div ref={root}>
      <style>{CSS}</style>
      <main>
        {/* HERO */}
        <section className="ah">
          <nav className="bc" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">About</li></ol></nav>
          <div className="cols" aria-hidden="true">{DIVS.map(([, , , , im], i) => <div className="cl" key={i}><img src={U(im, 700)} alt="" width="700" height="1000" style={{ "--k": [-0.07, 0.05, -0.1, 0.06, -0.05][i] }} {...(i === 2 ? { fetchPriority: "high" } : { loading: "lazy" })} /></div>)}</div>
          <div className="hc">
            <span className="lab">Who we are</span>
            <h1 className="an">About Influserv Collective</h1>
            <p>Five connected divisions, one team: from training new talent to running brand campaigns.</p>
          </div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => ["Influserv Social", "Influserv Talents", "Talent Management", "Talent Academy", "Influserv Experiences"].map((t) => <span key={t + k}>{t} ✦</span>))}</div></div>

        {/* INTRO */}
        <section className="sx pad it">
          <p className="lead">{INTRO.map((w, i) => <span key={i} className={"w" + (/^(talent|media|creative|ecosystem\.)$/i.test(w.replace(/[,]/g, "")) ? " hi" : "")}>{w} </span>)}</p>
          <p className="d rv">Through five connected divisions, we train new talent, manage and book models and creators, run influencer campaigns, and produce fashion shows, ad films and brand events. The company is registered as Influserv Social Ventures Private Limited.</p>
        </section>

        {/* STORY */}
        <section className="sx pad sty">
          <div className="g">
            <div>
              <span className="lab">How it fits together</span>
              <h2 className="an rv">Our story</h2>
              <p className="rv">{STORY_TEXT || "Today a creator can train at our academy, be represented by Influserv Talents, get booked through Talent Management, run campaigns with Influserv Experiences and be seen on Influserv Social, all with one team."}</p>
              <div className="trk">{TRACK.map(([t, d, im]) => <div className="st" key={t}><div className="ph"><img src={U(im, 300)} alt="" width="92" height="92" loading="lazy" /></div><b>{t}</b><span>{d}</span></div>)}</div>
            </div>
            <div className="pic rv"><img src={U(IM.a, 1000)} alt="The Influserv Collective team at work on a campaign" width="1000" height="1250" loading="lazy" /></div>
          </div>
        </section>

        {/* FIVE DIVISIONS */}
        <section className="sx pad dv" id="divisions">
          <span className="lab" style={{ color: "#c2185b" }}>What we do</span>
          <h2 className="an rv">Five divisions, one team</h2>
          <div style={{ marginTop: 44 }}>{DIVS.map(([n, d, href, link, im, alt], i) => (
            <div className="dr" key={n}>
              <span className="n">0{i + 1}</span>
              <div><h3>{n}</h3><p>{d}</p><a className="go" href={href}>{link} →</a></div>
              <div className="im"><img src={U(im, 900)} alt={alt} width="900" height="506" loading="lazy" /></div>
            </div>))}</div>
        </section>

        {/* BELIEFS */}
        <section className="sx pad bl">
          <span className="lab">Our principles</span>
          <h2 className="an rv">What we believe</h2>
          <div className="bg">{BELIEFS.map(([t, d], i) => <div className="bk rv" style={{ "--d": i * 0.1 + "s" }} key={t}><span className="n" aria-hidden="true">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
        </section>

        {/* LEADERSHIP */}
        <section className="sx pad ld">
          <span className="lab" style={{ color: "#c2185b" }}>The people</span>
          <h2 className="an rv">Leadership</h2>
          <div className="lg">{LEADERS.map((p) => (
            <article className="lc" key={p.name}>
              <div className="ph"><img src={p.img} alt={`${p.name}, ${p.role} of Influserv Collective`} width="800" height="1000" loading="lazy" onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = 1; e.currentTarget.src = U(p.fb, 800); } }} /></div>
              <div><small>{p.role}</small><h3>{p.name}</h3><p>{p.bio}</p>
                <div className="ac">{p.link && <a className="btn k" href={p.link} target="_blank" rel="noopener">View {p.name.split(" ")[0]}'s work →</a>}{p.linkedin && <a className="btn" href={p.linkedin} target="_blank" rel="noopener">LinkedIn →</a>}</div></div>
            </article>))}</div>
        </section>

        {/* BRANDS */}
        <section className="sx pad br">
          <div className="hd"><h2 className="bh rv"><span className="cn">{BRANDS.length}</span><span className="an2">brands we've<br />worked with</span></h2></div>
          <p className="s">Influserv has run influencer, celebrity and event campaigns for {BRANDS.length} brands.</p>
          {[false, true].map((rv) => (
            <div className={"mr" + (rv ? " r" : "")} key={String(rv)} aria-hidden={rv}>
              <div className="t">{[0, 1].map((k) => <div className="grp" key={k}>{(rv ? [...BRANDS].reverse() : BRANDS).map(([n, src]) => <div className="lgo" key={n}><img src={src} alt={k || rv ? "" : n + " logo"} width="160" height="80" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} /><span className="fb">{n}</span></div>)}</div>)}</div>
            </div>
          ))}
        </section>

        {/* COMPANY DETAILS */}
        <section className="sx pad fs" id="details">
          <span className="lab">The facts</span>
          <h2 className="an rv">Company details</h2>
          <dl>{facts.map(([k, v]) => <div className="row" key={k}><dt>{k}</dt><dd>{k === "Contact" ? v : v}</dd></div>)}</dl>
          <div className="cta"><a className="btn" href="/contact">Work with us →</a></div>
        </section>
      </main>
    </div>
  );
}