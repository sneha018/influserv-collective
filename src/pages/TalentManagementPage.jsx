import { useEffect, useRef, useState } from "react";

/* Influserv TALENT MANAGEMENT page (/talent-management): content only, no header or footer.
   Copy, headings, links, title/description and schema follow the SEO & Content document, section 3.
   Glass look, same family as the Home and Talents pages: black, a pink and purple ribbon behind frosted glass, Unbounded + Plus Jakarta Sans.
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router.
   Facts the Influserv team still has to confirm are marked [CONFIRM] in comments (not shown on the page). */

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`; // [CONFIRM] sample photos: replace with your own WebP files
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", d: "1542038784456-1ea8e935640e", f: "1507003211169-0a1dd7228f2d", i: "1517841905240-472988babdf9", k: "1529626455594-4ff0802cfb7e", g: "1500648767791-00dcc994a43e" };

// ---------- SEO (document section 3) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const PATH = "/talent-management";
const SEO = {
  title: "Casting & Talent Management Agency in India | Influserv",
  description: "Casting agency for brands, ad agencies and productions. We source and book models, actors, influencers and celebrities across Kerala and India.",
};
// [CONFIRM] Shortlist turnaround, for example "24 to 48 hours". While this is empty, the time is left out of step 2 and the "How quickly..." question is hidden.
const SHORTLIST_TIME = "";
const FAQ = [
  ["How do I hire models for a shoot in Kerala?", "Send Influserv's Talent Management team your shoot date, location, budget and the look you need. We send a shortlist of Kerala models with rates, arrange a look-test if needed, and handle the booking and contract."],
  ["What is the difference between a casting agency and a talent management agency?", "A casting agency finds and books talent for a specific project. A talent management agency represents talent long term and builds their careers. Influserv does both: Talent Management casts for projects, and Influserv Talents manages careers."],
  ["Can you book celebrities for brand events?", "Yes. We book film, TV and social media celebrities for launches, appearances and endorsements across India, subject to their availability and fees. Share your event date and budget for options."],
  ...(SHORTLIST_TIME ? [["How quickly can you send a talent shortlist?", `For most briefs we send a shortlist within ${SHORTLIST_TIME}. Large or specialised castings, such as celebrity campaigns, can take longer.`]] : []),
];
const BOOK = [
  ["Models", "Fashion, commercial, print, runway and promotional models, including Kerala models for regional campaigns.", IM.k, "Fashion model available through Influserv Talent Management"],
  ["Actors", "For ad films, web series, corporate films and short films.", IM.f, "Actor available through Influserv Talent Management"],
  ["Influencers", "Nano to celebrity creators on Instagram and YouTube, across niches and languages.", IM.b, "Influencer available through Influserv Talent Management"],
  ["Artists and performers", "Dancers, musicians, stand-up comedians and live performers.", IM.i, "Live performer available through Influserv Talent Management"],
  ["Anchors and hosts", "For launches, award nights, corporate events and live shows.", IM.a, "Event host available through Influserv Talent Management"],
  ["Celebrities", "Film and TV personalities for endorsements, appearances and campaigns.", IM.d, "Celebrity available through Influserv Talent Management"],
];
const WORK = ["Brands running their own campaigns", "Advertising agencies casting for clients", "Film and ad production houses", "Event companies that need hosts, models or performers"]; // [CONFIRM] 3-4 client names or types can be added with permission
const STEPS = [
  ["Brief.", "Tell us the project, dates, location, budget and the look or profile you need."],
  ["Shortlist.", "We send a curated shortlist with photos, profiles and rates" + (SHORTLIST_TIME ? ` within ${SHORTLIST_TIME}.` : ".")],
  ["Audition or look-test.", "We arrange auditions, look-tests or video calls if you need them."],
  ["Book.", "We confirm the talent, issue the contract and handle payments."],
  ["On set.", "Our coordinator manages call times, travel and on-set needs so the day runs smoothly."],
];
const ROLES = [["Model", IM.hero], ["Actor", IM.f], ["Influencer", IM.b], ["Host", IM.a]];
const TICK = ["Models", "Actors", "Influencers", "Artists", "Anchors & hosts", "Celebrities"];


// ---------- more of Influserv (text from the Home section of the document) ----------
const DIVS = [
  ["Influserv Social", "Influencer marketing and digital media: news, reels and a showcase of every brand campaign across Instagram, Facebook and YouTube.", ["Influencer marketing", "Reels", "Campaign portfolio"], "/social", "Explore influencer marketing"],
  ["Influserv Talents", "Exclusive, long-term artist management for models, actors, influencers and creators, from personal branding to brand endorsements.", ["Personal branding", "Brand endorsements", "Career growth"], "/talent", "Explore artist management"],
  ["Talent Management", "A casting agency for brands, ad agencies and production houses: we source and book models, actors and influencers across India.", ["Casting", "Model bookings", "Brand pitching"], "/talent-management", "Explore casting"],
  ["Talent Academy", "A modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.", ["Fashion modelling course", "Pageant training", "Acting"], "/academy", "Explore the academy"],
  ["Influserv Experiences", "Fashion show production, ad films, brand launch events and photoshoots, from first idea to final delivery.", ["Fashion shows", "Ad films", "Brand activations"], "/experiences", "Explore events"],
];
// Logos from your site. If an image fails to load, the brand name shows instead.
// NOTE: two file names were cut off in the Home code (Peter England, Viviana Mall). Put the full file names.
const LOGO_DIR = "/videos/logos/";
const BRANDS = [
  ["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"],
  ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"],
  ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"],
  ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"],
  ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"],
].map(([n, f]) => [n, encodeURI(LOGO_DIR + f)]);
const noLogo = (e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; };
const Logo = ({ n, src }) => <li className="lg"><img src={src} alt={n + " logo"} height="60" loading="lazy" onError={noLogo} /><span>{n}</span></li>;
function useSeo() {
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    document.title = SEO.title;
    const put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    const url = DOMAIN + PATH;
    put('meta[name="description"]', "meta", { name: "description", content: SEO.description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", SEO.title], ["og:description", SEO.description], ["og:url", url], ["og:image", DOMAIN + "/og/default.jpg"], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
    const ctx = "https://schema.org";
    const data = [
      { "@context": ctx, "@type": "Service", name: "Casting and talent booking", description: "Casting and booking of models, actors, influencers and celebrities for brands and productions.", url, provider: { "@id": DOMAIN + "/#org" }, areaServed: ["Kerala", "India"] },
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Talent Management", item: url }] },
      { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="tm-${i}"]`, "script", { type: "application/ld+json", "data-ld": "tm-" + i }); n.textContent = JSON.stringify(o); return n; });
    return () => nodes.forEach((n) => n.remove());
  }, []);
}

const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // same glass colours as the Home page

// ---------- The ribbon: fine pink and purple threads that change shape from section to section ----------
// Shapes: 0 silk wave, 1 tunnel, 2 ring, 3 curtain, 4 twist, 5 low wave, 6 halo.
// A section picks one with data-k, its brightness with data-g and its sideways position with data-x. The journey uses RIB below.
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const VERT = `
attribute vec3 a; uniform float T,A,M,K0,K1,G,X; uniform vec2 P; uniform vec3 C0,C1; varying vec4 v;
vec2 shape(float k,float s,float t){
  float c=s-.5;
  if(k<.5){float w=t*4.2+T*.18;return vec2(mix(-1.3,1.3,t)*A+c*.5*sin(w),.42*sin(t*3.6-T*.13+.5)-.12+c*(.22+.72*cos(w+s*1.5))+.05*sin(s*9.+t*7.+T*.4));}
  if(k<1.5){float g=s*6.2832+t*1.7+T*.06,r=exp(mix(-2.4,1.1,t));return vec2(cos(g)*r*A*.75,sin(g)*r);}
  if(k<2.5){float g=t*6.2832+T*.07,r=.74+c*.46*sin(g*2.+T*.25+s*1.4)+c*.08;return vec2(cos(g)*r*max(A*.78,.72),sin(g)*r);}
  if(k<3.5){return vec2(c*2.3*A+.07*sin(t*5.+s*16.+T*.3),mix(-1.1,1.1,t));}
  if(k<4.5){float g=t*5.+T*.22;return vec2(c*1.15*cos(g+s*1.4)+.3*sin(t*2.6+T*.12),mix(1.15,-1.15,t)+c*.25*sin(g));}
  if(k>5.5){float g=t*6.2832+T*.07,r=.8+c*.34*sin(g*2.+T*.25+s*1.4)+c*.06;return vec2(cos(g)*r,sin(g)*r);}
  return vec2(mix(-1.2,1.2,t)*A,-.72+c*.55*cos(t*3.+T*.12+s*1.4)+.14*sin(t*5.+T*.18));
}
void main(){
  float s=a.x,t=a.y,r=a.z,m=smoothstep(r*.45,r*.45+.55,M);
  vec2 p=mix(shape(K0,s,t),shape(K1,s,t),m)+P*(.03+.07*s);
  p.x+=X*A;
  gl_Position=vec4(p.x/A,p.y,0.,1.);
  float e=smoothstep(0.,.16,t)*smoothstep(1.,.84,t);
  float ring=mix((K0>1.5&&K0<2.5)||K0>5.5?1.:0.,(K1>1.5&&K1<2.5)||K1>5.5?1.:0.,m);
  float spark=pow(max(0.,sin(t*5.-T*.5+r*6.2832)),24.);
  vec3 c=mix(C0,C1,clamp(s*.75+.35*sin(t*6.2832+T*.2)+.12,0.,1.));
  float l=mix(e,1.,ring)*G*mix(1.,mix(.2,1.,smoothstep(-.35*A,.3*A,p.x)),mix(K0<.5?1.:0.,K1<.5?1.:0.,m))*(.15+.22*r+.55*spark);
  v=vec4(mix(c,vec3(1.),spark*.35)*l,l);
}`;
const FRAG = "precision mediump float; varying vec4 v; void main(){ gl_FragColor=v; }";
function makeRibbon(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "low-power" });
  if (!gl) return null; // very old device: the page simply stays black behind the glass
  const small = innerWidth < 900, S = small ? 64 : 170, N = 150;
  const pts = new Float32Array(S * N * 3), ix = new Uint16Array(S * (N - 1) * 2);
  let p = 0, q = 0;
  for (let s = 0; s < S; s++) {
    const r = (Math.sin(s * 127.1) * 43758.5453) % 1;
    for (let t = 0; t < N; t++) { pts[p++] = s / (S - 1); pts[p++] = t / (N - 1); pts[p++] = Math.abs(r); if (t) { ix[q++] = s * N + t - 1; ix[q++] = s * N + t; } }
  }
  const pr = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh); });
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  const u = {}; ["T", "A", "M", "K0", "K1", "G", "X", "P", "C0", "C1"].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); });
  gl.uniform3fv(u.C0, rgb(BRAND.pink)); gl.uniform3fv(u.C1, rgb(BRAND.purple));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
  return (o) => {
    const d = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.25 : 1.5), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (o.G < 0.01) return;
    gl.uniform1f(u.T, o.T); gl.uniform1f(u.A, w / h); gl.uniform1f(u.M, o.M); gl.uniform1f(u.K0, o.K0); gl.uniform1f(u.K1, o.K1); gl.uniform1f(u.G, o.G); gl.uniform1f(u.X, o.X); gl.uniform2f(u.P, o.x, o.y);
    gl.drawElements(gl.LINES, ix.length, gl.UNSIGNED_SHORT, 0);
  };
}

const CSS = `
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.tp{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased;text-align:left}
:where(.tp) *{box-sizing:border-box;margin:0;padding:0}
:where(.tp) a{color:inherit;text-decoration:none}
:where(.tp) ul,:where(.tp) ol{list-style:none}
:where(.tp) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.tp) img{display:block;max-width:none}
.tp :focus-visible{outline:3px solid #fff;outline-offset:4px}
.tp h1,.tp h2,.tp h3,.tp .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.tp h2{font-size:clamp(1.6rem,3.4vw,3.2rem)}
.tp h3{font-size:clamp(1.2rem,2.1vw,2rem)}
.tp p{text-wrap:pretty}
.tp .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.tp .sec{position:relative;z-index:1;padding:clamp(80px,13vh,150px) var(--pad)}
.tp .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.tp .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}
.tp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

/* glass */
.tp .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.tp .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.tp .gl:hover:after{opacity:1}}
.tp .btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 30px;border-radius:99px;color:#fff;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;
 background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s,box-shadow .3s}
.tp .btn:before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transition:left .7s;pointer-events:none}
@media(hover:hover){.tp .btn:hover{filter:brightness(1.18)}.tp .btn:hover:before{left:120%}}
.tp .btn.o{background:linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2)}
.tp .row{display:flex;gap:12px;flex-wrap:wrap}
.tp .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity 1.2s,filter 1.4s,transform 1.5s cubic-bezier(.16,.8,.2,1)}
.tp .fo.in{opacity:1;filter:none;transform:none}
.tp .rise{will-change:transform,opacity}


.tp .last{padding-top:10px;padding-bottom:clamp(90px,16vh,170px)}
.tp .last .gl{border-radius:40px;padding:clamp(36px,6.5vw,100px) clamp(22px,6vw,100px);text-align:center;display:grid;justify-items:center;gap:24px}
.tp .last h2{font-size:clamp(1.7rem,4.2vw,4rem)}.tp .last p{color:var(--soft);max-width:62ch}.tp .last .row{justify-content:center}
.tp .crumb ol{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:.78rem;font-weight:600;color:var(--soft);margin-bottom:22px}
.tp .crumb li+li:before{content:"›";margin-right:10px;color:var(--tx)}.tp .crumb a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.tp h1 em{font-style:normal;font-weight:500;background:linear-gradient(100deg,#fff,var(--tx) 40%,var(--pk));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.tp .intro{max-width:56ch;margin:clamp(18px,2.4vw,26px) 0 clamp(22px,3vw,32px);color:var(--soft);font-size:clamp(.94rem,1.2vw,1.02rem)}
.tp .bad{display:flex;flex-wrap:wrap;gap:6px 26px;font-weight:600;font-size:.86rem;margin-top:24px}
.tp .tag{position:absolute;left:12px;right:12px;bottom:12px;padding:12px 18px;border-radius:16px;font-size:.88rem;line-height:1.4;background:rgba(10,2,18,.5);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.12)}
.tp .tag b{display:block;font:400 1.05rem/1.35 var(--disp);letter-spacing:-.03em}
.tp .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tp .q+.q{border-top:1px solid var(--line)}

/* hero: text and a casting-brief board */
.tp .hero{position:relative;z-index:1;min-height:100svh;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(28px,5vw,80px);align-items:center;padding:clamp(100px,15vh,140px) var(--pad) clamp(40px,7vh,80px)}
.tp h1{font-size:clamp(1.75rem,3.7vw,3.5rem);line-height:1.13}
.tp .board{padding:clamp(18px,2.4vw,30px);border-radius:34px;display:grid;gap:12px;width:100%;max-width:520px;justify-self:center}
.tp .board .bh{display:flex;justify-content:space-between;align-items:center;font:500 .8rem var(--disp);color:var(--tx);padding:4px 6px 10px}
.tp .board .bh i{width:9px;height:9px;border-radius:50%;background:#7CFFB2;box-shadow:0 0 12px #7CFFB2;animation:tm-p 1.6s ease-in-out infinite}
@keyframes tm-p{50%{opacity:.35}}
.tp .board li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:20px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);opacity:.5;transition:opacity .5s,transform .5s,background .5s}
.tp .board li.done{opacity:.85}
.tp .board li.on{opacity:1;transform:translateX(10px);background:linear-gradient(115deg,rgba(168,58,146,.6),rgba(106,53,204,.5));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.15),0 14px 30px -14px var(--b2)}
.tp .board .dot{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:500 .72rem var(--disp);background:rgba(255,255,255,.1)}
.tp .board b{font-weight:700}
.tp .board .bf{display:flex;flex-wrap:wrap;gap:6px;padding-top:8px}.tp .board .bf span{font-size:.72rem;font-weight:700;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}

/* talent we book: a rail you swipe */
.tp .railw{margin:40px calc(var(--pad)*-1) 0}
.tp .rail{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:10px var(--pad) 26px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.tp .rail::-webkit-scrollbar{display:none}
.tp .rc{flex:none;position:relative;scroll-snap-align:start;scroll-margin-left:var(--pad);width:clamp(250px,27vw,350px);height:clamp(420px,54vh,520px);border-radius:32px;overflow:hidden}
.tp .rc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tp .rc:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,transparent 40%,rgba(8,2,16,.7))}
.tp .rc .tag{z-index:2;padding:16px 18px}.tp .rc .tag p{color:var(--soft);font-size:.88rem;margin-top:6px}
.tp .rnav{display:flex;gap:10px;margin-left:var(--pad)}
.tp .rnav button{width:54px;height:54px;border-radius:50%;display:grid;place-items:center}.tp .rnav svg{width:20px}

/* who we work with */
.tp .wkw{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,5vw,80px);align-items:center;padding:clamp(26px,4vw,60px);border-radius:36px}
.tp .wl li{display:flex;align-items:baseline;gap:18px;padding:clamp(16px,2.4vw,28px) 0;border-top:1px solid var(--line);font:300 clamp(1.15rem,2.2vw,2rem)/1.25 var(--disp);letter-spacing:-.04em;transition:transform .4s}
.tp .wl li:last-child{border-bottom:1px solid var(--line)}
.tp .wl .k{flex:none;font:500 .8rem var(--disp);letter-spacing:0;color:var(--tx)}
@media(hover:hover){.tp .wl li:hover{transform:translateX(12px)}}

/* booking: a deck of cards that stack */
.tp .deck{margin-top:46px}
.tp .dk{position:sticky;top:calc(84px + var(--i)*16px);margin-bottom:22px;display:grid;grid-template-columns:clamp(60px,9vw,130px) minmax(0,1fr) minmax(0,1.2fr);gap:clamp(14px,3vw,48px);align-items:center;min-height:170px;padding:clamp(22px,3vw,40px);border-radius:32px;background-color:#0d0518}
.tp .dk .n{font:300 clamp(2.4rem,5vw,4.6rem)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.2px var(--tx)}
.tp .dk h3{font-size:clamp(1.3rem,2.4vw,2.3rem)}.tp .dk p{color:var(--soft)}
.tp .deckcta{margin-top:30px}

/* celebrity */
.tp .cel{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(24px,5vw,80px);align-items:center}
.tp .cph{padding:12px;border-radius:34px}.tp .cph .im{position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden}
.tp .cel .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px}.tp .cel .chips li{font-weight:700;font-size:.84rem;padding:9px 16px;border-radius:99px;background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.12)}

/* talent management or influserv talents: two sheets, one offset */
.tp .vs{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:44px;align-items:start}
.tp .pn{padding:clamp(24px,3.4vw,46px);display:flex;flex-direction:column;gap:14px;min-height:320px;border-radius:32px}
.tp .pn.b{margin-top:clamp(0px,5vw,64px);background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pk) 30%,transparent)),rgba(8,2,16,.42)}
.tp .pn small{font-size:.8rem;font-weight:700;color:var(--tx)}
.tp .pn li{display:flex;gap:10px;color:var(--soft)}.tp .pn li:before{content:"✦";color:var(--tx);flex:none}
.tp .pn a{margin-top:auto;align-self:flex-start;font-weight:700;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
.tp .vsb{position:absolute;left:50%;top:150px;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font:500 .8rem var(--disp);z-index:2}

/* faq: pick a question, read the answer beside it */
.tp .md{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:18px;margin-top:40px;align-items:stretch}
.tp .ql{padding:10px;border-radius:30px}
.tp .ql button{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;padding:20px 22px;border-radius:22px;font-weight:700;line-height:1.35;transition:background .3s}
.tp .ql h3{font:inherit;letter-spacing:0}
.tp .ql button[aria-pressed=true]{background:linear-gradient(115deg,rgba(168,58,146,.6),rgba(106,53,204,.5));box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.tp .ql svg{flex:none;width:16px;opacity:.7}
.tp .ans{display:grid;align-content:center;padding:clamp(26px,4vw,56px);border-radius:30px;min-height:300px}
.tp .ans div{grid-area:1/1;opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .45s,transform .45s,visibility .45s}.tp .ans div.on{opacity:1;visibility:visible;transform:none}
.tp .ans strong{display:block;font:300 clamp(1.2rem,2vw,1.8rem)/1.25 var(--disp);letter-spacing:-.035em;margin-bottom:18px}.tp .ans p{color:var(--soft);max-width:60ch}

@media(max-width:900px){
 .tp .hero{grid-template-columns:minmax(0,1fr);min-height:0;gap:44px;padding-top:96px;padding-inline:20px}
 .tp h1{font-size:clamp(1.65rem,6.6vw,2.7rem)}
 .tp .wkw,.tp .cel,.tp .md{grid-template-columns:minmax(0,1fr)}.tp .wkw{border-radius:28px}
 .tp .vs{grid-template-columns:minmax(0,1fr)}.tp .pn.b{margin-top:0}.tp .vsb{display:none}.tp .pn{min-height:0}
 .tp .railw{margin-inline:-20px}.tp .rail{padding-inline:20px}.tp .rc{scroll-margin-left:20px}.tp .rnav{margin-left:20px}
 .tp .cph{max-width:420px}
}
@media(max-width:760px){
 .tp .dk{grid-template-columns:48px minmax(0,1fr);gap:6px 14px;padding:22px 18px;top:calc(76px + var(--i)*12px)}.tp .dk p{grid-column:2}
}
@media(max-width:560px){.tp .rc{width:78vw}.tp .ql button{padding:16px 16px}}

/* brand logos */
.tp .lg{flex:none;display:grid;place-items:center;width:clamp(120px,13vw,170px);height:clamp(66px,7vw,92px);padding:12px 16px;border-radius:18px;background:#fff;color:#000;box-shadow:0 14px 30px -16px rgba(0,0,0,.8)}
.tp .lg img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain}.tp .lg span{display:none;font-weight:700;text-align:center;line-height:1.2;font-size:.8rem}
.tp .mq{overflow:hidden;margin:34px calc(var(--pad)*-1) 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.tp .mq ul{display:flex;gap:16px;width:max-content;animation:tp-m 70s linear infinite}.tp .mq ul+ul{margin-top:16px;animation-direction:reverse;animation-duration:80s}
@keyframes tp-m{to{transform:translateX(-50%)}}
.tp .lgrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:34px}.tp .lgrid .lg{width:auto;height:clamp(64px,7vw,96px)}
@media(max-width:900px){.tp .mq{margin-inline:-20px}.tp .lgrid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:560px){.tp .lgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* what we cast for */
.tp .cast{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:44px;align-items:start}
.tp .cast article{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:12px;min-height:280px;padding:clamp(22px,2.4vw,32px);border-radius:30px}
.tp .cast article:nth-child(2n){margin-top:44px}
.tp .cast article:before{content:"";position:absolute;width:200px;height:200px;border-radius:50%;right:-60px;top:-70px;background:radial-gradient(circle,color-mix(in srgb,var(--pk) 40%,transparent),transparent 70%);pointer-events:none}
.tp .cast h3{position:relative;font-size:clamp(1.25rem,1.8vw,1.7rem)}.tp .cast p{position:relative;color:var(--soft);font-size:.94rem}
.tp .cast a{position:relative;margin-top:auto;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
/* your brief */
.tp .brf{padding:clamp(26px,4vw,60px);border-radius:36px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:center}
.tp .brf ol{display:grid;gap:10px;counter-reset:b}
.tp .brf li{counter-increment:b;display:flex;align-items:center;gap:16px;padding:16px 20px;border-radius:20px;font-weight:700;background:rgba(255,255,255,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.1)}
.tp .brf li:before{content:counter(b);flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:500 .8rem var(--disp);background:linear-gradient(115deg,var(--b1),var(--b2))}
.tp .brf .sub{margin-bottom:26px}
/* other divisions: tiles */
.tp .dv4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .dv4 article{display:flex;flex-direction:column;gap:12px;padding:clamp(22px,2.4vw,30px);border-radius:30px}
.tp .dv4 h3{font-size:clamp(1.15rem,1.6vw,1.5rem)}.tp .dv4 p{color:var(--soft);font-size:.92rem}
.tp .dv4 ul{display:flex;flex-wrap:wrap;gap:6px}.tp .dv4 li{font-size:.72rem;font-weight:700;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.1)}
.tp .dv4 a{margin-top:auto;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
@media(max-width:1100px){.tp .cast,.tp .dv4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){.tp .brf{grid-template-columns:minmax(0,1fr);border-radius:28px}}
@media(max-width:560px){.tp .cast,.tp .dv4{grid-template-columns:minmax(0,1fr)}.tp .cast article:nth-child(2n){margin-top:0}.tp .cast article{min-height:0}}

@media(max-width:900px){
 .tp .gl:not(.card,.gh){-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}
 .tp .fo{filter:none;transform:translateY(26px)}
 .tp .sec{padding-inline:20px;padding-block:clamp(70px,11vh,110px)}
 .tp h2{font-size:clamp(1.55rem,6.8vw,2.6rem)}
 .tp .tag{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(10,2,18,.72)}
}
@media(max-width:560px){.tp .row .btn{width:100%}.tp .last .gl{border-radius:30px}}
@media(prefers-reduced-motion:reduce){.tp *{transition-duration:.01s!important;animation:none!important}.tp .fo{opacity:1;filter:none;transform:none}}
`;

const Chev = ({ back }) => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} /></svg>;

export default function InfluservTalentManagement() {
  const root = useRef(null), cv = useRef(null), rail = useRef(null);
  const [fq, setFq] = useState(0), [bs, setBs] = useState(0);
  useSeo();

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (t) => t * t * t * (t * (6 * t - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.25 });
    qa(".fo").forEach((n) => io.observe(n));
    const draw = makeRibbon(cv.current);
    const rises = qa(".rise").map((n) => ({ n, y: 0, p: -1 })), later = qa("[data-k]").map((n) => ({ n, v: [+n.dataset.k, +n.dataset.g, +(n.dataset.x || 0)] }));
    const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
    let raf = 0, last = 0, ride = scrollY;
    const t0 = performance.now();
    const tick = calm ? 0 : setInterval(() => setBs((v) => (v + 1) % STEPS.length), 1800);
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const lite = innerWidth <= 900 || matchMedia("(pointer: coarse)").matches, k = calm ? 1 : 1 - Math.exp(-dt * (lite ? 9 : 4.6)), vh = innerHeight, s = calm ? 0 : (now - t0) / 1000;
      const box = el.getBoundingClientRect();
      if (box.bottom > 0 && box.top < vh && !document.hidden) {
        ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5;
        
        // panes of glass float up as they enter, tied to your scroll
        rises.forEach((r) => {
          if (calm) { r.n.style.setProperty("--fr", 0); return; }
          const top = r.n.getBoundingClientRect().top - r.y; if (top > vh * 1.3 && r.p === 0) return;
          const p = sm(cl((vh * 1.04 - top) / (vh * 0.5))); if (Math.abs(p - r.p) < 0.0005) return;
          r.p = p; r.y = (1 - p) * 70; r.n.style.transform = p === 1 ? "none" : `translateY(${r.y}px) scale(${0.95 + 0.05 * p})`; r.n.style.opacity = 0.15 + 0.85 * p; r.n.style.setProperty("--fr", (1 - p).toFixed(3));
        });
        if (draw) {
          let a = [4, 0.8, 0], b = a, m = 0;
          later.forEach((l, n) => { const top = l.n.getBoundingClientRect().top; if (top < vh) { a = n ? later[n - 1].v : [4, 0.8, 0]; b = l.v; m = cl(1 - top / vh); } });
          ride = mix(ride, scrollY, k); const big = innerWidth > 900;
          draw({ T: s + ride * 0.0022 + 4, K0: a[0], K1: b[0], M: m, G: mix(a[1], b[1], m) * (big ? 1 : 0.6), X: big ? mix(a[2], b[2], m) : 0, x: ptr.sx, y: -ptr.sy });
        }
      }
      if (!calm) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const move = (e) => {
      if (e.pointerType === "touch") return;
      ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1;
      const g = e.target.closest(".gl"); // light on the glass follows the cursor
      if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); }
    };
    wake();
    el.addEventListener("pointermove", move); addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake);
    return () => { io.disconnect(); clearInterval(tick); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); removeEventListener("scroll", wake); removeEventListener("resize", wake); };
  }, []);

  const slide = (d) => { const r = rail.current; if (r) r.scrollBy({ left: d * r.clientWidth * 0.7, behavior: "smooth" }); };
  return (
    <div className="tp" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* HERO */}
        <section className="hero">
          <div>
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Talent Management</li></ol></nav>
            <h1>Casting and talent booking agency <em>in India</em></h1>
            <p className="intro">Talent Management is Influserv Collective's casting agency and talent management agency for brands, ad agencies and production houses. We source and book models, actors, influencers, artists, hosts and celebrities for shoots, ad films, events and campaigns across Kerala and India. Freelance and non-exclusive talent are included, so you get the widest choice for every brief.</p>
            <div className="row">
              <a href="/contact?type=booking" className="btn">Request talent →</a>
              <a href="/creators" className="btn o">Browse our roster →</a>
            </div>
            <p className="bad" aria-hidden="true"><span>✓ Freelance and non-exclusive talent</span><span>★ Kerala and all-India bookings</span></p>
          </div>
          <div className="gl board" aria-hidden="true">
            <div className="bh"><span>New casting brief</span><i /></div>
            <ol>{STEPS.map(([t], i) => <li key={t} className={bs === i ? "on" : bs > i ? "done" : ""} style={{ marginBottom: 10 }}><span className="dot">{bs > i ? "✓" : i + 1}</span><b>{t.replace(".", "")}</b></li>)}</ol>
            <div className="bf">{TICK.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        </section>

        {/* TALENT WE BOOK */}
        <section className="sec" id="book" data-k="5" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "14em" }}>Talent we book</h2>
          <p className="sub">One brief gets you access to every kind of talent a production needs.</p>
          <div className="railw">
            <ul className="rail" ref={rail}>
              {BOOK.map(([t, d, im, alt]) => (
                <li className="gl rc" key={t}>
                  <img src={U(im, 800)} alt={alt} width="800" height="1000" loading="lazy" />
                  <div className="tag"><b>{t}</b><p>{d}</p></div>
                </li>
              ))}
            </ul>
            <div className="rnav"><button type="button" className="gl" onClick={() => slide(-1)} aria-label="Previous talent type"><Chev back /></button><button type="button" className="gl" onClick={() => slide(1)} aria-label="Next talent type"><Chev /></button></div>
          </div>
        </section>


        {/* WHAT WE CAST FOR */}
        <section className="sec" id="cast" data-k="4" data-g=".6">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Shoots, ad films, events and campaigns</h2>
          <p className="sub">We book talent for every kind of project across Kerala and India.</p>
          <div className="cast">
            {[["Shoots", "Fashion, lifestyle, catalogue and commercial photoshoots.", "/experiences", "Explore Influserv Experiences →"], ["Ad films", "TV and digital commercials, product films, reels and YouTube pre-roll.", "/experiences", "Explore ad film production →"], ["Events", "Launches, award nights, corporate events and live shows.", "/experiences", "Explore brand events →"], ["Campaigns", "Influencer, celebrity and model-led campaigns matched to your audience.", "/social", "Explore influencer marketing →"]].map(([t, d, href, link]) => (
              <article className="gl rise" key={t}><h3>{t}</h3><p>{d}</p><a href={href}>{link}</a></article>
            ))}
          </div>
        </section>
        {/* WHO WE WORK WITH */}
        <section className="sec" id="clients" data-k="3" data-g=".5">
          <div className="gl wkw rise">
            <div>
              <h2>Who we work with</h2>
              <p className="sub">We book talent for brands running their own campaigns, advertising agencies casting for clients, film and ad production houses, and event companies that need hosts, models or performers.</p>
            </div>
            <ul className="wl">{WORK.map((w, i) => <li key={w}><span className="k">0{i + 1}</span>{w}</li>)}</ul>
          </div>
        </section>

        {/* HOW BOOKING WORKS */}
        <section className="sec" id="booking" data-k="6" data-g=".8">
          <h2 className="fo" style={{ maxWidth: "16em" }}>How booking with our talent management agency works</h2>
          <ol className="deck">
            {STEPS.map(([t, d], i) => (
              <li className="gl dk" key={t} style={{ "--i": i }}><span className="n" aria-hidden="true">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
          <div className="deckcta"><a href="/contact?type=booking" className="btn">Request talent →</a></div>
        </section>


        {/* YOUR BRIEF */}
        <section className="sec" id="brief" data-k="3" data-g=".5">
          <div className="gl brf rise">
            <div>
              <h2>What to include in your brief</h2>
              <p className="sub">Send a brief through the contact page or WhatsApp. Our casting team sends a shortlist, arranges auditions or look-tests if needed, and handles the booking.</p>
              <a href="/contact?type=booking" className="btn">Request talent →</a>
            </div>
            <ol>{["The project", "Dates", "Location", "Budget", "The look or profile you need"].map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
        </section>
        {/* CELEBRITY MANAGEMENT */}
        <section className="sec" id="celebrity" data-k="2" data-g=".8">
          <div className="cel">
            <div className="gl cph rise"><div className="im"><img className="fill" src={U(IM.d, 900)} alt="Celebrity campaign shoot, Influserv Talent Management" width="900" height="1125" loading="lazy" /><div className="tag"><b>Celebrity bookings</b>Endorsements and appearances</div></div></div>
            <div>
              <h2 className="fo">Celebrity management and endorsements</h2>
              <p className="sub">We connect brands with film, TV and social media celebrities for endorsements, store openings, event appearances and campaign shoots. We handle the approach, negotiation and contract, and match each celebrity to your audience and budget.</p>
              <ul className="chips" aria-hidden="true">{["Endorsements", "Store openings", "Event appearances", "Campaign shoots", "Contracts", "Audience matching"].map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* TALENT MANAGEMENT OR INFLUSERV TALENTS */}
        <section className="sec" id="compare" data-k="4" data-g=".5">
          <h2 className="fo" style={{ maxWidth: "19em" }}>Talent Management or Influserv Talents?</h2>
          <p className="sub">Talent Management books talent for a single job. Influserv Talents is our exclusive, long-term management division. Brands can book both through the same team.</p>
          <div className="vs">
            <article className="gl pn a rise"><small>Talent Management</small><h3>Booked for a single job</h3><ul><li>Casting for shoots, ad films and events</li><li>Freelance and non-exclusive talent</li><li>Contracts and payments handled</li></ul><a href="/contact?type=booking">Request talent →</a></article>
            <span className="gl vsb" aria-hidden="true">vs</span>
            <article className="gl pn b rise"><small>Influserv Talents</small><h3>Exclusive and long term</h3><ul><li>We manage the whole career</li><li>Personal branding and portfolio</li><li>Brand endorsements and contracts</li></ul><a href="/talent">Explore artist management →</a></article>
          </div>
        </section>


        {/* BRANDS */}
        <section className="sec" id="brands" data-k="5" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Brands we've worked with</h2>
          <p className="sub">Influencer, celebrity and event campaigns for leading Indian brands.</p>
          <ul className="lgrid">
            {BRANDS.map(([n, src]) => <Logo key={n} n={n} src={src} />)}
          </ul>
        </section>

        {/* OTHER DIVISIONS */}
        <section className="sec" id="divisions" data-k="2" data-g=".8">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Four more divisions, one connected team</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <div className="dv4">{DIVS.filter(([n]) => n !== "Talent Management").map(([n, t, tags, href, link]) => (
            <article className="gl rise" key={n}><h3>{n}</h3><p>{t}</p><ul>{tags.map((x) => <li key={x}>{x}</li>)}</ul><a href={href}>{link} →</a></article>
          ))}</div>
        </section>
        {/* FAQ */}
        <section className="sec" id="faq" data-k="0" data-g=".7">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="md">
            <ul className="gl ql rise">{FAQ.map(([qq], k) => <li key={qq}><h3><button type="button" aria-pressed={fq === k} onClick={() => setFq(k)}><span>{qq}</span><Chev /></button></h3></li>)}</ul>
            <div className="gl ans rise">{FAQ.map(([qq, a], k) => <div key={qq} className={fq === k ? "on" : ""}><strong>{qq}</strong><p>{a}</p></div>)}</div>
          </div>
        </section>

        {/* CLOSING CALL */}
        <section className="sec last" id="request" data-k="1" data-g=".9">
          <div className="gl rise">
            <h2>Need talent for your next project?</h2>
            <p>Share your brief and our casting team will send a shortlist.</p>
            <div className="row"><a href="/contact?type=booking" className="btn">Request talent →</a><a href="/creators" className="btn o">Browse our roster →</a></div>
          </div>
        </section>
      </main>
    </div>
  );
}