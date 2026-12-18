import { useEffect, useRef, useState } from "react";

/* Influserv TALENTS page (/talent): content only, no header or footer.
   Copy, headings, links, title/description and schema follow the SEO & Content document, section 2.
   Glass look, same family as the Home page: black, a pink and purple ribbon behind frosted glass, Unbounded + Plus Jakarta Sans.
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router.
   Facts the Influserv team still has to confirm are marked [CONFIRM] in comments (not shown on the page). */

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", d: "1542038784456-1ea8e935640e", f: "1507003211169-0a1dd7228f2d", i: "1517841905240-472988babdf9", k: "1529626455594-4ff0802cfb7e", g: "1500648767791-00dcc994a43e" };

// ---------- SEO (document section 2) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const PATH = "/talent";
const SEO = {
  title: "Modelling Agency & Artist Management in Kerala | Influserv",
  description: "Influserv Talents gives models, actors, influencers and artists exclusive long-term management: branding, brand endorsements and career growth.",
};
// [CONFIRM] Set to true only after Influserv confirms it does not charge a joining fee. Until then this question is hidden.
const SHOW_FEE_FAQ = false;
const FAQ = [
  ["How do I join a modelling agency in Kerala?", "Apply through Influserv Talents' contact form with recent photos, your height and measurements for modelling, and your social media links. If your profile fits, we invite you to a meeting before offering a management agreement."],
  ...(SHOW_FEE_FAQ ? [["Do you charge models a fee to sign?", "No. Influserv Talents does not charge a joining fee. We earn a commission on the work we secure for you, agreed in writing before you sign."]] : []),
  ["What is the difference between a modelling agency and artist management?", "A modelling agency mainly finds bookings for models. Artist management goes further: it builds a person's brand, plans their career and handles endorsements across modelling, acting and social media. Influserv Talents does both."],
  ["Do I need a portfolio before applying?", "No. Clear, recent photos taken on a phone in natural light are enough to apply. If we sign you, we help you build a professional portfolio."],
];
const WHO = [
  ["Models", "Fashion, commercial, print and runway models, including new faces developed through our Talent Academy.", IM.k, "Fashion model represented by Influserv Talents"],
  ["Actors", "Film, web series and ad film actors looking for roles and brand work.", IM.f, "Actor represented by Influserv Talents"],
  ["Influencers and creators", "Instagram and YouTube creators in fashion, beauty, lifestyle, food, travel, tech and comedy, including Malayalam creators.", IM.b, "Influencer represented by Influserv Talents"],
  ["Artists", "Anchors, hosts, dancers, musicians and performers for events and campaigns.", IM.i, "Performing artist managed by Influserv Talents"],
];
const INCLUDES = [
  ["Personal branding", "Positioning, bio, social media direction and a consistent look."],
  ["Portfolio", "Professional shoots and a model or actor portfolio that casting teams want to see."],
  ["Brand endorsements", "We pitch our talent to brands and agencies, and negotiate fees and contracts."],
  ["Career planning", "A 6–12 month plan for the work, platforms and partnerships that move each career forward."],
  ["Visibility", "Features on Influserv Social's news and reels channels, and places in our fashion shows and events."],
];
const STEPS = [
  ["Apply.", "Send your photos, social links and a short note through the contact form."],
  ["Meet.", "If there's a fit, we invite you to meet our team in Kochi or online."], // [CONFIRM] Kochi / online
  ["Agree.", "We agree the terms of an exclusive management agreement, including duration and commission."], // [CONFIRM] terms
  ["Grow.", "Your manager builds your plan, portfolio and brand pitches, and reviews progress with you regularly."],
];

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
      { "@context": ctx, "@type": "Service", name: "Model and artist management", description: "Exclusive long-term management for models, actors, influencers and artists.", url, provider: { "@id": DOMAIN + "/#org" }, areaServed: ["Kerala", "India"] },
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Influserv Talents", item: url }] },
      { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="talent-${i}"]`, "script", { type: "application/ld+json", "data-ld": "talent-" + i }); n.textContent = JSON.stringify(o); return n; });
    return () => nodes.forEach((n) => n.remove());
  }, []);
}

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

/* hero: centred, a fan of comp cards rises from the bottom */
.tp .hero{position:relative;z-index:1;min-height:100svh;display:flex;flex-direction:column;align-items:center;text-align:center;padding:clamp(96px,13vh,124px) var(--pad) 0;overflow:hidden}
.tp .hero .crumb ol{justify-content:center}
.tp h1{font-size:clamp(1.75rem,4vw,3.6rem);line-height:1.13;max-width:17em}
.tp .hero .intro{margin-inline:auto;max-width:62ch}
.tp .hero .row{justify-content:center}
.tp .fan{position:relative;display:flex;justify-content:center;align-items:flex-end;width:100%;margin-top:auto;padding-top:clamp(30px,5vh,56px);margin-bottom:-70px;pointer-events:none;-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent);mask-image:linear-gradient(180deg,#000 62%,transparent)}
.tp .fc{--d:0;--r:0deg;--y:0px;flex:none;position:relative;width:clamp(108px,19vw,270px);margin-inline:clamp(-30px,-1.5vw,-8px);padding:8px 8px 30px;border-radius:26px;transform:translate(calc(var(--px,0)*var(--d)*14px),calc(var(--y) + var(--py,0)*var(--d)*-6px)) rotate(var(--r))}
.tp .fc img{width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;border-radius:18px}
.tp .fc b{position:absolute;left:18px;right:18px;bottom:9px;display:flex;justify-content:space-between;font:500 .56rem var(--disp);letter-spacing:.06em;color:var(--soft)}
.tp .fc.c1{--r:-9deg;--y:52px;--d:-1.5}.tp .fc.c2{--r:-3deg;--y:10px;--d:-.6;z-index:2}.tp .fc.c3{--r:3deg;--y:10px;--d:.6;z-index:2}.tp .fc.c4{--r:9deg;--y:52px;--d:1.5}
.tp .seal{position:absolute;z-index:5;left:50%;top:6px;transform:translateX(-50%);width:clamp(84px,9vw,112px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;text-align:center;font:500 .64rem/1.25 var(--disp);text-transform:uppercase;padding:10px}

/* who we represent: panels that open */
.tp .acc{display:flex;gap:14px;height:clamp(440px,64vh,600px);margin-top:46px}
.tp .ap{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border-radius:30px;cursor:pointer;transition:flex .7s cubic-bezier(.2,.7,.2,1),height .6s cubic-bezier(.2,.7,.2,1)}
.tp .ap.on{flex:3.4}
.tp .ap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.1);transition:transform 1.1s}.tp .ap.on img{transform:scale(1)}
.tp .ap:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(8,2,16,.05) 30%,rgba(8,2,16,.78));transition:background .6s}
.tp .ap:not(.on):before{background:linear-gradient(150deg,rgba(255,255,255,.12),transparent 45%,color-mix(in srgb,var(--pu) 45%,rgba(8,2,16,.6)))}
.tp .ap .in3{position:absolute;z-index:2;left:12px;right:12px;bottom:12px;padding:18px 20px;border-radius:22px;background:rgba(10,2,18,.5);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.12)}
.tp .ap small{display:block;font-weight:700;font-size:.78rem;color:var(--tx);margin-bottom:4px}
.tp .ap h3{font-size:clamp(1rem,1.5vw,1.5rem);overflow-wrap:anywhere}
.tp .ap p{color:var(--soft);font-size:.94rem;max-height:0;opacity:0;overflow:hidden;transition:max-height .6s,opacity .5s .1s,margin .6s}.tp .ap.on p{max-height:9em;opacity:1;margin-top:10px}
.tp .ap:focus-visible{outline-offset:-4px}

/* what it includes: bento */
.tp .bento{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;margin-top:46px}
.tp .bt{position:relative;overflow:hidden;grid-column:span 2;min-height:240px;padding:clamp(22px,2.6vw,38px);display:flex;flex-direction:column;justify-content:flex-end;border-radius:30px}
.tp .bt.w{grid-column:span 4}
.tp .bt:before{content:"";position:absolute;width:260px;height:260px;border-radius:50%;left:-70px;top:-100px;background:radial-gradient(circle,color-mix(in srgb,var(--pk) 38%,transparent),transparent 70%);pointer-events:none}
.tp .bt .n{position:absolute;top:12px;right:22px;font:300 clamp(3rem,6vw,5.4rem)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.2px rgba(255,255,255,.4)}
.tp .bt h3{position:relative;font-size:clamp(1.15rem,1.9vw,1.9rem);margin-bottom:10px}.tp .bt.w h3{font-size:clamp(1.4rem,2.6vw,2.6rem)}
.tp .bt p{position:relative;color:var(--soft);max-width:44ch}

/* signing: four glass steps on a glowing line */
.tp .hs{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:76px}
.tp .hs:before,.tp .hs:after{content:"";position:absolute;left:0;right:0;top:-36px;height:2px;background:rgba(255,255,255,.18)}
.tp .hs:after{background:linear-gradient(90deg,var(--b1),var(--tx));box-shadow:0 0 14px var(--b1);transform-origin:0 50%;transform:scaleX(var(--p,0))}
.tp .hs li{position:relative;padding:clamp(22px,2.4vw,34px);border-radius:30px}
.tp .hs li>i{position:absolute;top:-43px;left:32px;width:14px;height:14px;border-radius:50%;background:#000;border:3px solid var(--tx)}
.tp .hs .n{display:block;font:300 clamp(2.6rem,4.4vw,4.2rem)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.2px var(--tx);margin-bottom:18px}
.tp .hs h3{font-size:clamp(1.3rem,1.9vw,1.8rem);margin-bottom:10px}.tp .hs p{color:var(--soft);font-size:.95rem}
.tp .stepcta{margin-top:40px}

/* talents or talent management: a switch */
.tp .seg{display:inline-flex;padding:5px;gap:4px;border-radius:99px;margin-top:30px}
.tp .seg button{padding:12px 24px;border-radius:99px;font-weight:700;font-size:.92rem;text-align:center;color:var(--soft);transition:color .3s,background .3s}
.tp .seg button[aria-selected=true]{color:#fff;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 10px 26px -12px var(--b2)}
.tp .slab{display:grid;margin-top:22px;border-radius:36px;padding:clamp(26px,4vw,56px)}
.tp .pane{grid-area:1/1;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(20px,4vw,60px);align-items:center;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .45s,transform .45s,visibility .45s}
.tp .pane.on{opacity:1;visibility:visible;transform:none}
.tp .pane small{font-size:.8rem;font-weight:700;color:var(--tx)}.tp .pane h3{margin:8px 0 18px;font-size:clamp(1.5rem,3vw,2.8rem)}
.tp .pane li{display:flex;gap:10px;color:var(--soft);padding:10px 0;border-top:1px solid var(--line)}.tp .pane li:before{content:"✦";color:var(--tx);flex:none}
.tp .pane .btn{margin-top:22px}

/* faq: full width, numbered */
.tp .faq .gl{margin-top:36px;padding:6px clamp(18px,2.6vw,38px)}
.tp .q h3{font:600 1.08rem/1.4 'Plus Jakarta Sans',sans-serif;letter-spacing:-.01em}
.tp .q button{position:relative;z-index:1;display:flex;align-items:center;gap:18px;width:100%;padding:24px 0}
.tp .q .no{flex:none;font:500 .8rem var(--disp);color:var(--tx);width:2.2em}.tp .q .tt{flex:1}
.tp .q i{flex:none;width:16px;height:16px;background:linear-gradient(var(--tx) 0 0) 50%/100% 2px no-repeat,linear-gradient(var(--tx) 0 0) 50%/2px 100% no-repeat;transition:transform .4s}.tp .q.o i{transform:rotate(45deg)}
.tp .qa{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .45s,visibility .45s}.tp .q.o .qa{grid-template-rows:1fr;visibility:visible}
.tp .qa>div{overflow:hidden}.tp .qa p{color:var(--soft);padding:0 0 26px calc(2.2em + 18px);max-width:70ch}

@media(max-width:1100px){.tp .bento{grid-template-columns:repeat(2,minmax(0,1fr))}.tp .bt,.tp .bt.w{grid-column:span 1}.tp .bt.w{grid-column:span 2}}
@media(max-width:900px){
 .tp h1{font-size:clamp(1.65rem,6.6vw,2.7rem)}
 .tp .hs{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:46px}.tp .hs:before,.tp .hs:after,.tp .hs li>i{display:none}
 .tp .hero{padding-inline:20px}
 .tp .pane{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:760px){
 .tp .acc{flex-direction:column;height:auto;gap:10px}.tp .ap,.tp .ap.on{flex:none;height:96px}.tp .ap.on{height:min(430px,100vw)}
 .tp .ap .in3{padding:12px 16px}
 .tp .fan{margin-bottom:-40px}.tp .fc{padding:5px 5px 22px;border-radius:18px}.tp .fc img{border-radius:13px}.tp .fc b{display:none}
}
@media(max-width:560px){
 .tp .bento{grid-template-columns:minmax(0,1fr)}.tp .bt,.tp .bt.w{grid-column:span 1;min-height:190px}
 .tp .hs{grid-template-columns:minmax(0,1fr)}
 .tp .fc{width:30vw;margin-inline:-4vw}
 .tp .qa p{padding-left:0}.tp .q .no{width:1.8em}
 .tp .seg{display:flex}.tp .seg button{flex:1;padding:12px 10px;font-size:.84rem}
}

/* brand logos */
.tp .lg{flex:none;display:grid;place-items:center;width:clamp(120px,13vw,170px);height:clamp(66px,7vw,92px);padding:12px 16px;border-radius:18px;background:#fff;color:#000;box-shadow:0 14px 30px -16px rgba(0,0,0,.8)}
.tp .lg img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain}.tp .lg span{display:none;font-weight:700;text-align:center;line-height:1.2;font-size:.8rem}
.tp .mq{overflow:hidden;margin:34px calc(var(--pad)*-1) 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.tp .mq ul{display:flex;gap:16px;width:max-content;animation:tp-m 70s linear infinite}.tp .mq ul+ul{margin-top:16px;animation-direction:reverse;animation-duration:80s}
@keyframes tp-m{to{transform:translateX(-50%)}}
.tp .lgrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:34px}.tp .lgrid .lg{width:auto;height:clamp(64px,7vw,96px)}
@media(max-width:900px){.tp .mq{margin-inline:-20px}.tp .lgrid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:560px){.tp .lgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* what to send */
.tp .snd{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(24px,5vw,80px);align-items:center;padding:clamp(26px,4vw,60px);border-radius:36px}
.tp .snd ul{display:grid;gap:12px}
.tp .snd li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 16px;align-items:start;padding:20px 22px;border-radius:24px;background:rgba(255,255,255,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.1)}
.tp .snd li:before{content:"✓";grid-row:1/3;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.tp .snd b{font:500 1.05rem/1.3 var(--disp);letter-spacing:-.03em}.tp .snd li span{color:var(--soft);font-size:.94rem}
.tp .snd .sub{margin-bottom:26px}
/* start at the academy */
.tp .aca2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(24px,5vw,80px);align-items:center;padding:clamp(26px,4vw,60px);border-radius:40px}
.tp .arch{position:relative;aspect-ratio:3/4;max-height:520px;width:100%;justify-self:center;border-radius:999px 999px 30px 30px;overflow:hidden;padding:0}
.tp .fine{font-size:.82rem;line-height:1.55;color:rgba(255,255,255,.66);max-width:58ch;margin:18px 0 24px}
/* other divisions: rows */
.tp .dv{margin-top:40px}
.tp .dv li{position:relative;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr) 290px;gap:clamp(16px,3vw,50px);align-items:center;padding:26px clamp(20px,3vw,44px);transition:background .4s}
.tp .dv li+li{border-top:1px solid var(--line)}
@media(hover:hover){.tp .dv li:hover{background:rgba(255,255,255,.06)}}
.tp .dv h3{font-size:clamp(1.2rem,2vw,1.9rem)}.tp .dv p{color:var(--soft)}
.tp .dv a{display:flex;align-items:center;justify-content:flex-end;gap:12px;font-weight:700;font-size:.92rem}.tp .dv a:after{content:"";position:absolute;inset:0}
.tp .dv a i{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;font-style:normal;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
@media(max-width:900px){.tp .snd,.tp .aca2{grid-template-columns:minmax(0,1fr);border-radius:28px}.tp .arch{max-width:340px}.tp .dv li{grid-template-columns:minmax(0,1fr);gap:10px;padding:22px 18px}}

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

export default function InfluservTalent() {
  const root = useRef(null), cv = useRef(null);
  const [fq, setFq] = useState(0), [wi, setWi] = useState(0), [mode, setMode] = useState(0);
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
    const fan = q(".fan"), hs = q(".hs");
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const lite = innerWidth <= 900 || matchMedia("(pointer: coarse)").matches, k = calm ? 1 : 1 - Math.exp(-dt * (lite ? 9 : 4.6)), vh = innerHeight, s = calm ? 0 : (now - t0) / 1000;
      const box = el.getBoundingClientRect();
      if (box.bottom > 0 && box.top < vh && !document.hidden) {
        ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5;
        fan.style.setProperty("--px", ptr.sx.toFixed(3)); fan.style.setProperty("--py", ptr.sy.toFixed(3));
        const hr = hs.getBoundingClientRect(); hs.style.setProperty("--p", cl((vh * 0.8 - hr.top) / (hr.height + vh * 0.25)).toFixed(3));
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
    return () => { io.disconnect();  cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); removeEventListener("scroll", wake); removeEventListener("resize", wake); };
  }, []);

  const COMP = [[IM.k, "c1"], [IM.hero, "c2"], [IM.b, "c3"], [IM.i, "c4"]];
  return (
    <div className="tp" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* HERO */}
        <section className="hero">
          <nav className="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Influserv Talents</li></ol></nav>
          <h1>Modelling agency and artist management <em>in Kerala</em></h1>
          <p className="intro">Influserv Talents is the modelling agency and artist management division of Influserv Collective. We give models, actors, influencers and artists exclusive, long-term management from our base in Kochi, Kerala, and represent them to brands across India. Our job is to build careers, not just fill bookings: we shape each person's brand, find the right endorsements and plan the next step.</p>
          <div className="row">
            <a href="/contact?type=talent" className="btn">Apply to join Influserv Talents →</a>
            <a href="/creators" className="btn o">Hiring talent? See our roster →</a>
          </div>
          <div className="fan" aria-hidden="true">
            <div className="gl seal">Signed<br />talent</div>
            {COMP.map(([im, c], i) => <div className={"gl fc " + c} key={c}><img src={U(im, 600)} alt="" width="600" height="800" loading={i === 1 ? undefined : "lazy"} fetchpriority={i === 1 ? "high" : undefined} /><b><span>COMP CARD</span><span>0{i + 1}</span></b></div>)}
          </div>
        </section>

        {/* WHO WE REPRESENT */}
        <section className="sec" id="who" data-k="3" data-g=".5">
          <h2 className="fo" style={{ maxWidth: "14em" }}>Who we represent</h2>
          <p className="sub">We manage four kinds of talent, each with a dedicated manager.</p>
          <div className="acc">
            {WHO.map(([t, d, im, alt], i) => (
              <article className={"gl ap" + (wi === i ? " on" : "")} key={t} tabIndex={0} onMouseEnter={() => setWi(i)} onFocus={() => setWi(i)} onClick={() => setWi(i)}>
                <img src={U(im, 900)} alt={alt} width="900" height="1100" loading="lazy" />
                <div className="in3"><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* WHAT IT INCLUDES */}
        <section className="sec" id="includes" data-k="6" data-g=".9">
          <h2 className="fo" style={{ maxWidth: "17em" }}>What artist management includes</h2>
          <p className="sub">Artist management at Influserv covers everything around the work, so talent can focus on the work itself.</p>
          <div className="bento">
            {INCLUDES.map(([t, d], i) => (
              <article className={"gl bt rise" + (i === 0 ? " w" : "")} key={t}><span className="n" aria-hidden="true">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </section>


        {/* WHAT TO SEND */}
        <section className="sec" id="send" data-k="4" data-g=".6">
          <div className="gl snd rise">
            <div>
              <h2>What to send when you apply</h2>
              <p className="sub">No portfolio is needed before applying. If we sign you, we help you build a professional portfolio.</p>
              <a href="/contact?type=talent" className="btn">Apply to join Influserv Talents →</a>
            </div>
            <ul>
              <li><b>Recent photos</b><span>Clear, recent photos taken on a phone in natural light are enough to apply.</span></li>
              <li><b>Height and measurements</b><span>For modelling, include your height and measurements.</span></li>
              <li><b>Social media links</b><span>Add your Instagram, YouTube and other profiles, plus a short note about yourself.</span></li>
            </ul>
          </div>
        </section>
        {/* HOW SIGNING WORKS */}
        <section className="sec" id="signing" data-k="2" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "16em" }}>How signing with our modelling agency works</h2>
          <ol className="hs">
            {STEPS.map(([t, d], i) => (
              <li className="gl rise" key={t}><i aria-hidden="true" /><span className="n" aria-hidden="true">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
          <div className="stepcta"><a href="/contact?type=talent" className="btn">Apply to join Influserv Talents →</a></div>
        </section>


        {/* START AT THE ACADEMY */}
        <section className="sec" id="academy" data-k="5" data-g=".7">
          <div className="gl aca2 rise">
            <div>
              <h2>Start at the Talent Academy</h2>
              <p className="sub">Not ready to apply yet? New faces are developed through our Talent Academy: a modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.</p>
              <p className="fine">A course does not create an exclusive agreement or guarantee bookings. Selected participants may be introduced to opportunities through our talent divisions.</p>
              <a href="/academy" className="btn o">Explore the academy →</a>
            </div>
            <div className="gl arch"><img className="fill" src={U(IM.i, 800)} alt="Model training at the Influserv Talent Academy" width="800" height="1066" loading="lazy" /></div>
          </div>
        </section>
        {/* TALENTS OR TALENT MANAGEMENT */}
        <section className="sec" id="compare" data-k="0" data-g=".8">
          <h2 className="fo" style={{ maxWidth: "19em" }}>Influserv Talents or Talent Management?</h2>
          <p className="sub">Influserv Talents is exclusive and long term: we manage your whole career. Talent Management books freelance and non-exclusive talent for single jobs. If you're not ready to sign exclusively, you can still be booked through Talent Management.</p>
          <div className="gl seg" role="tablist" aria-label="Choose a service">
            {["Influserv Talents", "Talent Management"].map((n, i) => <button type="button" role="tab" key={n} aria-selected={mode === i} onClick={() => setMode(i)}>{n}</button>)}
          </div>
          <div className="gl slab rise">
            <div className={"pane" + (mode === 0 ? " on" : "")} aria-hidden={mode !== 0}>
              <div><small>Influserv Talents</small><h3>Exclusive and long term</h3><a href="/contact?type=talent" className="btn" tabIndex={mode === 0 ? 0 : -1}>Apply to Influserv Talents →</a></div>
              <ul><li>We manage your whole career</li><li>Personal branding and portfolio</li><li>Brand endorsements and contracts</li></ul>
            </div>
            <div className={"pane" + (mode === 1 ? " on" : "")} aria-hidden={mode !== 1}>
              <div><small>Talent Management</small><h3>Freelance, for single jobs</h3><a href="/talent-management" className="btn o" tabIndex={mode === 1 ? 0 : -1}>Explore casting and bookings →</a></div>
              <ul><li>Freelance and non-exclusive talent</li><li>Booked for one shoot, film or event</li><li>No exclusive agreement needed</li></ul>
            </div>
          </div>
        </section>


        {/* BRANDS */}
        <section className="sec" id="brands" data-k="3" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Brands we've worked with</h2>
          <p className="sub">Influencer, celebrity and event campaigns for leading Indian brands.</p>
          <div className="mq" aria-label="Brand logos">
            <ul>{[0, 1].map((k) => BRANDS.map(([n, src]) => <Logo key={n + k} n={n} src={src} />))}</ul>
            <ul aria-hidden="true">{[0, 1].map((k) => [...BRANDS].reverse().map(([n, src]) => <Logo key={n + k} n={n} src={src} />))}</ul>
          </div>
        </section>

        {/* OTHER DIVISIONS */}
        <section className="sec" id="divisions" data-k="6" data-g=".8">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Four more divisions, one connected team</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <ul className="gl dv rise">{DIVS.filter(([n]) => n !== "Influserv Talents").map(([n, t, , href, link]) => (
            <li key={n}><h3>{n}</h3><p>{t}</p><a href={href}><span>{link}</span><i aria-hidden="true">→</i></a></li>
          ))}</ul>
        </section>
        {/* FAQ */}
        <section className="sec faq" id="faq" data-k="5" data-g=".6">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="gl rise">{FAQ.map(([qq, a], k) => (
            <div className={"q" + (fq === k ? " o" : "")} key={qq}>
              <h3><button type="button" aria-expanded={fq === k} onClick={() => setFq(fq === k ? -1 : k)}><span className="no" aria-hidden="true">0{k + 1}</span><span className="tt">{qq}</span><i aria-hidden="true" /></button></h3>
              <div className="qa"><div><p>{a}</p></div></div>
            </div>
          ))}</div>
        </section>

        {/* CLOSING CALL */}
        <section className="sec last" id="apply" data-k="1" data-g=".9">
          <div className="gl rise">
            <h2>Ready to build your career?</h2>
            <p>Tell us about yourself and our talent team will get back to you.</p>
            <div className="row"><a href="/contact?type=talent" className="btn">Apply to Influserv Talents →</a><a href="/creators" className="btn o">Meet all our models &amp; influencers →</a></div>
          </div>
        </section>
      </main>
    </div>
  );
}