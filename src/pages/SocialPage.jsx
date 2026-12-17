import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* Influserv SOCIAL (/social): one glass phone, where every scroll is a swipe to the next reel. Content only, your header and footer stay separate.
   All text, headings, links, title, description and schema follow the SEO & Content document of 11 Dec 2026, section 5 (Influserv Social).
   No extra libraries. All styles start with .ifs, so they cannot change your other pages. */
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // glass colours; btn1 and btn2 are the buttons
// SPEED. Smaller numbers = slower and softer.
const SCROLL = { wheel: 0.75, glide: 4.2, follow: 4.6, touch: 9 }; // mouse wheel, how softly it stops, how softly the glass follows (computer, phone)


const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------------- FILL THESE IN. Anything left empty is simply not shown (or the sentence is shortened), so nothing unfinished goes live. ---------------- */
const FACTS = {
  creators: "", // [CONFIRM] number of creators, for example "250+"
  languages: ["Malayalam"], // [CONFIRM] the document suggests Malayalam, Tamil, Hindi and English
  shortlistDays: "", // [CONFIRM] for example "3"
  startPrice: "", // [CONFIRM] for example "₹50,000"
};
// [CONFIRM] Your own channels. "followers" may stay empty.
const CHANNELS = [
  { name: "Instagram", url: "https://www.instagram.com/influservcollective/", followers: "" },
  { name: "Facebook", url: "", followers: "" },
  { name: "YouTube", url: "", followers: "" },
];
// [CONFIRM] 2 or 3 case studies, real numbers only, with the brand's permission. The "Campaign results" section appears by itself when you add them, like this:
// { brand: "Brand name", goal: "Store launch in Kochi", creators: "12 micro influencers", platforms: "Instagram and YouTube", results: [["Reach", "1.2M"], ["Views", "900K"], ["Engagement rate", "6.1%"]], photo: "/img/brand-campaign.webp" },
const CASES = [];

// [CONFIRM] Sample photos. Replace with your own WebP files (Step 8 of the document).
const PIC = { open: "1534528741775-53994a69daeb", plan: "1516321497487-e288fb19713f", match: "1522202176988-66273c2fd55f", make: "1542038784456-1ea8e935640e", live: "1540575467063-178a50c2df87", report: "1519085360753-af0119f7cbe7" };
const FACES = ["1524504388940-b1c1722653e1", "1507003211169-0a1dd7228f2d", "1529626455594-4ff0802cfb7e", "1534528741775-53994a69daeb", "1500648767791-00dcc994a43e", "1517841905240-472988babdf9", "1506794778202-cad84cf45f1d", "1494790108377-be9c29b29330", "1488426862026-3ee34a7d66df"];

const SERVICES = [
  ["Campaign strategy", "Goals, audience, platforms, budget split and timeline.", PIC.plan],
  ["Creator matching", "We pick creators by audience, engagement and fit, not follower count alone.", PIC.match],
  ["Content production", "Briefs, scripts, shoots and reels, with your approval at every step.", PIC.make],
  ["Launch and amplification", "Coordinated posting, plus boosting on Influserv Social's channels and paid social.", PIC.live],
  ["Reporting", "Reach, engagement, clicks and sales, in one clear report after every campaign.", PIC.report],
];
const NICHES = [["Fashion", 1], ["Beauty", 0.84], ["Lifestyle", 0.9], ["Food", 0.7], ["Travel", 0.62], ["Tech", 0.66], ["Finance", 0.52], ["Comedy", 0.76], ["Dance", 0.56]]; // name and bubble size
const STEPS = [
  ["Brief", "You share the product, goal, audience, budget and dates."],
  ["Shortlist", `We send a creator shortlist with audience data and costs${FACTS.shortlistDays ? ` within ${FACTS.shortlistDays} days` : ""}.`],
  ["Content", "Creators make the content to an agreed brief, and you approve it before it goes live."],
  ["Go live", "Posts go out on schedule, and Influserv Social boosts the best ones."],
  ["Report", "You get a results report and what we'd change next time."],
];
const REELS = [["Live updates from across India", PIC.plan], ["Fashion week backstage and runway, as it happens", FACES[0]], ["A new influencer campaign with our creators", FACES[7]], ["Behind the scenes of an ad film shoot", PIC.make], ["A brand launch event, live", PIC.live]];
const FAQ = [
  ["How much does influencer marketing cost in India?", `It depends on the number and size of creators, the platforms and the content. ${FACTS.startPrice ? `Nano and micro influencer campaigns can start from ${FACTS.startPrice}, while celebrity campaigns cost much more.` : "Celebrity campaigns cost much more than nano and micro influencer campaigns."} Share your budget and we'll suggest the best mix.`],
  ["How do you choose the right influencers for my brand?", "We look at each creator's audience location, age and interests, their engagement rate, past brand work and content quality. Then we match them to your goal and budget, and you approve the final list."],
  ["Do you work with Malayalam influencers?", "Yes. We work with Malayalam creators across Kerala for regional campaigns, festivals like Onam and Vishu, and local launches, alongside creators who reach audiences across India."],
  ["How do you measure campaign results?", "We track reach, views, engagement, link clicks and, where possible, sales or leads using tracked links and codes. You get a report at the end of every campaign."],
];
const list = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0]);

// ---------- SEO (section 5 of the document) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const SEO = {
  title: "Influencer Marketing Agency in Kerala & India | Influserv",
  description: "Influencer marketing agency in Kerala running creator campaigns across India on Instagram, YouTube and Facebook, from brief to reporting.",
};
// Organization, Service, BreadcrumbList and FAQPage schema. It is printed inside the page, so it is in the HTML when you pre-render.
const ctx = "https://schema.org", id = DOMAIN + "/#org", URL_ = DOMAIN + "/social";
const SCHEMA = [
  { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], sameAs: CHANNELS.map((c) => c.url).filter(Boolean) },
  { "@context": ctx, "@type": "Service", name: "Influencer marketing", description: "Influencer campaign strategy, creator matching, content production and reporting.", url: URL_, provider: { "@id": id }, areaServed: ["Kerala", "India"] },
  { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Influserv Social", item: URL_ }] },
  { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

// ---------- The ribbon: fine pink and purple threads that change shape from section to section ----------
// Shapes: 0 silk wave, 1 tunnel, 2 ring, 3 curtain, 4 twist, 5 low wave, 6 halo.
// A section picks one with data-k, its brightness with data-g and its sideways position with data-x. 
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

/* One loop for the whole page: the ribbon, the soft mouse wheel, and whatever each page adds in make(). */
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (t) => t * t * t * (t * (6 * t - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
function startPage(el, canvas, make) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, draw = makeRibbon(canvas), ptr = { x: 0, y: 0, sx: 0, sy: 0, on: 0 };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.25 });
  el.querySelectorAll(".fo").forEach((n) => io.observe(n));
  const secs = [...el.querySelectorAll("[data-k]")].map((n) => ({ n, v: [+n.dataset.k, +n.dataset.g, +(n.dataset.x || 0)] }));
  const env = { calm, ptr, W: 0, H: 0, wide: true, lite: false }, page = make(el, env);
  let raf = 0, last = 0, dirty = true, ride = scrollY, t0 = performance.now(), lw = 0, lh = 0;
  const frame = (now) => {
    raf = 0; const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const box = el.getBoundingClientRect(), vh = innerHeight;
    if (box.bottom > 0 && box.top < vh && !document.hidden) {
      if (dirty) { env.W = el.clientWidth; env.H = vh; env.wide = env.W > 900 || env.W > vh * 1.3; env.lite = env.W <= 900 || matchMedia("(pointer: coarse)").matches; lw = innerWidth; lh = vh; page.measure(); }
      const k = calm ? 1 : 1 - Math.exp(-dt * (env.lite ? SCROLL.touch : SCROLL.follow)), s = calm ? 0 : (now - t0) / 1000;
      if (!calm) { ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5; }
      page.frame(k, s, dirty); dirty = false;
      if (draw) {
        let a = secs[0].v, b = a, m = 0; secs.forEach((l, i) => { const top = l.n.getBoundingClientRect().top; if (i && top < vh) { a = secs[i - 1].v; b = l.v; m = cl(1 - top / vh); } });
        ride = mix(ride, scrollY, k); draw({ T: s + ride * 0.0022 + 4, K0: a[0], K1: b[0], M: m, G: mix(a[1], b[1], m) * (env.W > 900 ? 1 : 0.6), X: env.wide ? mix(a[2], b[2], m) : 0, x: ptr.sx, y: -ptr.sy });
      }
    }
    if (!calm) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); }, fit = () => { dirty = true; wake(); };
  const resize = () => { if (env.lite && innerWidth === lw && Math.abs(innerHeight - lh) < 130) return; fit(); }; // ignores the phone's address bar sliding away
  const move = (e) => {
    if (e.pointerType === "touch") return;
    ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1; ptr.on = performance.now();
    const g = e.target.closest(".gl"); if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); } // light on the glass follows the cursor
  };
  /* ---- softer mouse wheel (computers only), same as the other pages ---- */
  let wr = 0, wt = 0, wp = 0, wl = 0;
  const halt = () => { cancelAnimationFrame(wr); wr = 0; };
  const glide = (now) => { const dt = Math.min(0.05, (now - wl) / 1000); wl = now; wp = mix(wp, wt, 1 - Math.exp(-dt * SCROLL.glide)); if (Math.abs(wt - wp) < 0.5) { wp = wt; } scrollTo({ top: wp, behavior: "instant" }); wr = wp === wt ? 0 : requestAnimationFrame(glide); };
  const wheel = (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const doc = document.documentElement; if ([doc, document.body].some((n) => getComputedStyle(n).overflowY === "hidden")) return; // a menu or popup is open
    for (let n = e.target; n && n !== document.body && n !== doc; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
    e.preventDefault(); if (!wr) { wt = wp = scrollY; wl = performance.now(); }
    wt = cl(wt + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1) * SCROLL.wheel, 0, doc.scrollHeight - innerHeight);
    if (!wr) wr = requestAnimationFrame(glide);
  };
  const on = [[window, "scroll", wake], [window, "resize", resize], [el, "pointermove", move], [el, "ifs-fit", fit], [el, "ifs-halt", halt]];
  if (!calm && matchMedia("(hover:hover) and (pointer:fine)").matches) on.push([window, "wheel", wheel, false], [window, "pointerdown", halt], [window, "keydown", halt]);
  on.forEach(([n, t, fn, p = true]) => n.addEventListener(t, fn, { passive: p }));
  if (document.fonts) document.fonts.ready.then(fit);
  wake();
  return () => { io.disconnect(); halt(); cancelAnimationFrame(raf); raf = -1; on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
}
// Title, description, canonical and share tags. When src/seo.ts and <Seo path="/social" /> (Step 3) are in place, delete this function and its call.
function useSeo({ title, description, path, image }) {
  useEffect(() => {
    document.documentElement.lang = "en-IN"; document.title = title;
    const url = DOMAIN + path, put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    put('meta[name="description"]', "meta", { name: "description", content: description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", title], ["og:description", description], ["og:url", url], ["og:image", image], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
  }, [title, description, path, image]);
}

const CSS = `
/* Fonts: your own copy in public/fonts/ is used first. If it is not there yet, the same font comes from a CDN. */
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.ifs{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.ifs) *{box-sizing:border-box;margin:0;padding:0}
:where(.ifs) a{color:inherit;text-decoration:none}
:where(.ifs) ul,:where(.ifs) ol{list-style:none}
:where(.ifs) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.ifs) img{display:block;max-width:none}
.ifs :focus-visible{outline:3px solid #fff;outline-offset:4px}
.ifs h2,.ifs h3,.ifs .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.ifs h2{font-size:clamp(1.75rem,3.7vw,3.5rem)}
.ifs h3{font-size:clamp(1.45rem,2.5vw,2.4rem)}
.ifs .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.ifs .sec{position:relative;z-index:1;padding:clamp(90px,14vh,160px) var(--pad)}
.ifs .pin{position:relative;z-index:1}
.ifs .st{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
.ifs .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* the ribbon canvas stays behind everything and ends with this page, so it never covers your footer */
.ifs .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.ifs .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}

/* glass */
.ifs .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.ifs .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.ifs .gl:hover:after{opacity:1}}

.ifs .btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 30px;border-radius:99px;color:#fff;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;
 background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s,box-shadow .3s}
.ifs .btn:before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transition:left .7s;pointer-events:none}
@media(hover:hover){.ifs .btn:hover{filter:brightness(1.18)}.ifs .btn:hover:before{left:120%}}
.ifs .btn.o{background:linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2)}

/* section headings come into focus once */
.ifs .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity 1.2s,filter 1.4s,transform 1.5s cubic-bezier(.16,.8,.2,1)}
.ifs .fo.in{opacity:1;filter:none;transform:none}

/* faq */
.ifs .faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,6vw,100px);align-items:start;padding-bottom:clamp(60px,10vh,110px)}
.ifs .faq .gl{padding:6px clamp(18px,2.6vw,38px)}
.ifs .q+.q{border-top:1px solid var(--line)}
.ifs .q h3{font:600 1.08rem/1.4 'Plus Jakarta Sans',sans-serif;letter-spacing:-.01em}
.ifs .q button{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:20px;width:100%;padding:24px 0}
.ifs .q i{flex:none;width:16px;height:16px;background:linear-gradient(var(--tx) 0 0) 50%/100% 2px no-repeat,linear-gradient(var(--tx) 0 0) 50%/2px 100% no-repeat;transition:transform .4s}.ifs .q.o i{transform:rotate(45deg)}
.ifs .qa{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .45s,visibility .45s}.ifs .q.o .qa{grid-template-rows:1fr;visibility:visible}
.ifs .qa>div{overflow:hidden}.ifs .qa p{color:var(--soft);padding-bottom:26px;max-width:66ch}


.ifs p{text-wrap:pretty}
.ifs .row{display:flex;flex-wrap:wrap;gap:12px}
.ifs .crumb ol{display:flex;gap:10px;font-size:.92rem;font-weight:600}.ifs .crumb li+li:before{content:"›";margin-right:10px;opacity:.6}.ifs .crumb a{text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(255,255,255,.4)}
.ifs .lk{display:inline-flex;align-items:center;min-height:48px;font-weight:700;text-decoration:underline;text-decoration-color:var(--pk);text-decoration-thickness:2px;text-underline-offset:6px}
.ifs .mk{position:absolute;width:1px;height:1px;left:0}

/* ---- scene 1: one glass phone. Every scroll is a swipe to the next reel, and every reel is one service ---- */
.ifs .sw{height:calc(100vh + 5.5*88vh);height:calc(100svh + 5.5*88vh)}
.ifs .sw .st{perspective:1500px}
.ifs .hero,.ifs .srv{position:absolute;inset:0;z-index:4;pointer-events:none}
.ifs .hero>*{pointer-events:auto}
.ifs .hero{padding:104px var(--pad) clamp(28px,6vh,64px);display:flex;flex-direction:column;justify-content:space-between;will-change:transform,opacity}
.ifs h1{font:300 clamp(2.2rem,min(4.7vw,9.4vh),5.2rem)/1.07 var(--disp);letter-spacing:-.055em;max-width:11.6em;margin:auto 0;text-wrap:balance}
.ifs .hero .ld{max-width:min(60ch,50vw)}
.ifs .hero .ld p{font-size:clamp(.94rem,1.08vw,1.08rem);color:rgba(255,255,255,.9);margin-bottom:22px}
.ifs .ph{position:absolute;left:50%;top:50%;width:300px;height:600px;z-index:3;border-radius:var(--r,46px);background:linear-gradient(140deg,rgba(255,255,255,.62),rgba(255,255,255,.12) 40%,color-mix(in srgb,var(--pu) 55%,transparent));box-shadow:0 60px 120px -40px var(--pu),inset 0 1px 1px rgba(255,255,255,.8);will-change:transform,width,height}
.ifs .ph .sc{position:absolute;inset:8px;border-radius:calc(var(--r,46px) - 8px);overflow:hidden;background:#0d0518;isolation:isolate}
.ifs .gh{z-index:2;overflow:hidden;box-shadow:none}.ifs .gh img{position:absolute;inset:8px;width:calc(100% - 16px);height:calc(100% - 16px);object-fit:cover;border-radius:calc(var(--r,46px) - 8px)}
.ifs .gh:after{content:"";position:absolute;inset:8px;border-radius:calc(var(--r,46px) - 8px);background:linear-gradient(150deg,rgba(255,255,255,.34),transparent 45%,color-mix(in srgb,var(--pk) 50%,transparent)),color-mix(in srgb,var(--pu) 42%,rgba(0,0,0,.2))}
.ifs .bars{position:absolute;z-index:4;left:20px;right:20px;top:16px;display:flex;gap:5px}.ifs .bars i{flex:1;height:3px;border-radius:3px;background:linear-gradient(90deg,#fff 50%,rgba(255,255,255,.34) 50%) calc(100% - var(--v,0)*100%) 0/200% 100%}
.ifs .who{position:absolute;z-index:4;left:20px;top:29px;font-weight:700;font-size:.9rem;text-shadow:0 1px 8px rgba(0,0,0,.6)}
.ifs .rl{position:absolute;inset:0;overflow:hidden;will-change:transform;background:#0d0518}
.ifs .rl>img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;will-change:transform}
.ifs .rl .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,2,16,.62),rgba(20,4,36,.5) 55%,rgba(8,2,16,.72))}
.ifs .rl:first-child .sh{background:linear-gradient(180deg,rgba(8,2,16,.5),transparent 24%,transparent 60%,rgba(8,2,16,.5))}
.ifs .gx{position:absolute;left:8%;right:8%;top:10%;bottom:6%;display:grid;grid-template:100%/100%;place-items:center}
.ifs .gx svg{width:100%;height:100%;overflow:visible}
.ifs .slip{width:100%;display:grid;gap:clamp(7px,1.3vh,12px)}
.ifs .slip li{position:relative;overflow:hidden;padding:clamp(10px,1.7vh,16px) 16px;border-radius:17px;font-weight:600;font-size:clamp(.88rem,1.9vh,1.05rem);background:linear-gradient(140deg,rgba(255,255,255,.34),rgba(255,255,255,.1) 55%),rgba(30,8,50,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.14);--q:clamp(0,var(--p,0)*2.4 - var(--i)*.28,1);opacity:var(--q);transform:translateX(calc((1 - var(--q))*(var(--i)*14px + 60px)))}
.ifs .slip li:after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--pk),var(--pu));transform-origin:0 50%;transform:scaleX(calc(var(--q)*(.95 - var(--i)*.13)))}
.ifs .slip.ck li{padding-right:46px}.ifs .slip.ck li:after{display:none}
.ifs .slip.ck svg{position:absolute;overflow:visible;right:13px;top:50%;width:22px;height:22px;margin-top:-11px;opacity:clamp(0,var(--p,0)*3.2 - var(--i)*.5 - .9,1)}
.ifs .vf{position:absolute;inset:0;background:linear-gradient(#fff 0 0) 0 0/30px 3px,linear-gradient(#fff 0 0) 0 0/3px 30px,linear-gradient(#fff 0 0) 100% 0/30px 3px,linear-gradient(#fff 0 0) 100% 0/3px 30px,linear-gradient(#fff 0 0) 0 100%/30px 3px,linear-gradient(#fff 0 0) 0 100%/3px 30px,linear-gradient(#fff 0 0) 100% 100%/30px 3px,linear-gradient(#fff 0 0) 100% 100%/3px 30px;background-repeat:no-repeat;opacity:.85;transform:scale(calc(1.16 - .16*var(--p,0)))}
.ifs .fc{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(8px,1.4vh,14px);width:100%}
.ifs .fc li{position:relative;aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4);opacity:calc(1 - var(--p,0)*.6);transform:scale(calc(1 - var(--p,0)*.16))}
.ifs .fc li img{width:100%;height:100%;object-fit:cover}.ifs .fc li:after{content:"";position:absolute;inset:0;border-radius:50%;background:color-mix(in srgb,var(--pu) 45%,rgba(255,255,255,.12))}
.ifs .fc li.y{opacity:1;transform:scale(calc(1 + var(--p,0)*.13));z-index:1;box-shadow:0 0 0 calc(var(--p,0)*4px) #fff,0 10px 40px var(--pk)}.ifs .fc li.y:after{opacity:calc(1 - var(--p,0)*1.2)}

/* the words beside (computer) or on (phone) the reels */
.ifs .srv .tp{position:absolute;left:52%;right:var(--pad);top:clamp(116px,19vh,190px);will-change:opacity,transform}
.ifs .srv .tp h2{font-size:clamp(1.1rem,1.65vw,1.6rem);color:var(--tx)}.ifs .srv .tp p{color:var(--soft);margin-top:8px}
.ifs .srv article{position:absolute;left:52%;right:var(--pad);top:50%;will-change:opacity,transform}
.ifs .srv h3{font-size:clamp(1.9rem,4.1vw,4.2rem);letter-spacing:-.05em;line-height:1.08}
.ifs .srv article p{margin-top:20px;max-width:38ch;font-size:clamp(1.05rem,1.45vw,1.4rem);line-height:1.5;color:rgba(255,255,255,.88)}

/* ---- scene 2: the network. Glass bubbles with weight: small to big ---- */
.ifs .net{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(20px,4vw,70px);align-items:center;min-height:100vh}
.ifs .net .sub{font-size:clamp(1rem,1.25vw,1.2rem)}
.ifs .net .row{margin-top:28px}
.ifs .bub{position:relative;height:min(82vh,56vw);touch-action:pan-y;user-select:none}
.ifs .bub li{position:absolute;left:50%;top:50%;border-radius:50%;will-change:transform;cursor:grab}
.ifs .bub li:active{cursor:grabbing}
.ifs .bub li>div{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:#1a0b2b}
.ifs .bub img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.ifs .bub li>div:after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 14%,rgba(255,255,255,.55),transparent 30%),linear-gradient(0deg,rgba(26,4,44,.88),transparent 58%);box-shadow:inset 0 3px 5px rgba(255,255,255,.85),inset 0 -20px 44px -10px var(--pk),inset 0 0 0 1.5px rgba(255,255,255,.35)}
.ifs .bub span{position:absolute;left:0;right:0;bottom:17%;text-align:center;font-weight:700;font-size:clamp(.8rem,calc(var(--d)*.105),1.35rem);text-shadow:0 1px 10px #000;pointer-events:none}

/* ---- scene 3: the campaign as a chat ---- */
.ifs .how ol{position:relative;max-width:1080px;margin:clamp(36px,7vh,80px) auto 0;display:flex;flex-direction:column;gap:clamp(18px,3.4vh,34px)}
.ifs .how ol:before,.ifs .how ol:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:rgba(255,255,255,.16)}
.ifs .how ol:after{background:linear-gradient(var(--pk),var(--pu));transform-origin:50% 0;transform:scaleY(var(--g,0));box-shadow:0 0 18px var(--pk)}
.ifs .how li{position:relative;z-index:1;width:56%;will-change:transform,opacity}
.ifs .how li:nth-child(odd){align-self:flex-end;transform-origin:100% 100%}.ifs .how li:nth-child(even){transform-origin:0 100%}
.ifs .how .gl{display:grid;grid-template-columns:auto 1fr;gap:4px 24px;align-items:center;padding:clamp(22px,2.6vw,38px);border-radius:34px 34px 8px 34px;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 42%,color-mix(in srgb,var(--pk) 34%,transparent)),#1a0a29;-webkit-backdrop-filter:none;backdrop-filter:none}
.ifs .how li:nth-child(even) .gl{border-radius:34px 34px 34px 8px;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 42%,color-mix(in srgb,var(--pu) 40%,transparent)),#120a29}
.ifs .how .no{grid-row:span 2;align-self:start;font:300 clamp(2.6rem,4.8vw,4.6rem)/1 var(--disp);letter-spacing:-.06em;color:var(--tx);min-width:.72em}
.ifs .how h3{font-size:clamp(1.25rem,1.9vw,1.8rem)}.ifs .how p{color:rgba(255,255,255,.86);font-size:clamp(.98rem,1.15vw,1.12rem);line-height:1.55;margin-top:6px}

/* ---- campaign results (shown when CASES is filled in) ---- */
.ifs .cs{display:grid;gap:22px;margin-top:clamp(34px,6vh,60px)}
.ifs .cs li{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(20px,4vw,60px);padding:12px;align-items:center}
.ifs .cs img{width:100%;height:100%;min-height:280px;max-height:440px;object-fit:cover;border-radius:18px}
.ifs .cs .bd{padding:clamp(14px,2.4vw,34px) clamp(14px,2.4vw,34px) clamp(14px,2.4vw,34px) 0}.ifs .cs p{color:var(--soft);margin-top:10px}
.ifs .cs dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:18px 24px;margin-top:26px}.ifs .cs dl>div{display:flex;flex-direction:column-reverse}.ifs .cs dd{font:300 clamp(1.6rem,2.8vw,2.7rem)/1.1 var(--disp);letter-spacing:-.05em}.ifs .cs dt{color:var(--tx);font-weight:600;margin-top:4px}

/* ---- scene 4: news and reels, a wall of film that never stops ---- */
.ifs .news{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(30px,6vw,110px);align-items:center;padding-block:0}
.ifs .news .tx{padding-block:clamp(90px,14vh,150px)}
.ifs .news .lks{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.ifs .cols{display:grid;grid-template-columns:1fr 1fr;gap:18px;height:100vh;min-height:620px;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(transparent,#000 16%,#000 84%,transparent);transform:rotate(4deg) scale(1.06)}
.ifs .col{display:flex;flex-direction:column;height:max-content;animation:ifs-up 46s linear infinite;will-change:transform}.ifs .col+.col{animation-direction:reverse;animation-duration:54s}.ifs .off .col{animation-play-state:paused}
.ifs .col figure{position:relative;aspect-ratio:.64;margin-bottom:18px;border-radius:28px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);background:#150a22}
.ifs .col img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ifs .col figure:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(0deg,rgba(10,2,18,.9),transparent 48%);box-shadow:inset 0 2px 2px rgba(255,255,255,.5),inset 0 0 0 5px rgba(255,255,255,.12)}
.ifs .col figcaption{position:absolute;z-index:1;left:20px;right:20px;bottom:20px;font-weight:600;font-size:clamp(.92rem,1.15vw,1.1rem);line-height:1.4}
@keyframes ifs-up{to{transform:translateY(-50%)}}@keyframes ifs-left{to{transform:translateX(-50%)}}

/* ---- closing ---- */
.ifs .end{padding-bottom:clamp(110px,18vh,190px)}
.ifs .end .gl{max-width:1060px;margin-inline:auto;text-align:center;padding:clamp(40px,7vw,96px) clamp(20px,5vw,80px);border-radius:44px;will-change:transform}
.ifs .end h2{font-size:clamp(1.9rem,4.6vw,4.4rem)}.ifs .end p{max-width:46ch;margin:20px auto 32px;color:rgba(255,255,255,.86);font-size:1.08rem}.ifs .end .lk{margin-top:16px}.ifs .end .c{display:flex;flex-direction:column;align-items:center}

/* ---- phones and upright tablets: the reel fills the screen, the words sit on it ---- */
@media(max-width:900px){
 .ifs .faq{grid-template-columns:1fr}
 .ifs .gl{-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}
 .ifs .net{grid-template-columns:1fr;min-height:0;padding-bottom:30px}.ifs .bub{height:min(112vw,74svh);margin-inline:calc(var(--pad)*-1 + 4px)}
 .ifs .how ol:before,.ifs .how ol:after{display:none}.ifs .how li{width:91%}
 .ifs .how .gl{padding:18px 18px 20px;column-gap:16px;border-radius:26px 26px 8px 26px}.ifs .how li:nth-child(even) .gl{border-radius:26px 26px 26px 8px}
 .ifs .cs li{grid-template-columns:1fr}.ifs .cs img{height:56vw;min-height:0}.ifs .cs .bd{padding:4px 12px 16px}
 .ifs .news{display:block}.ifs .news .tx{padding-block:80px 30px}
 .ifs .cols{display:block;height:auto;min-height:0;margin-inline:calc(var(--pad)*-1);padding-bottom:50px;transform:none;-webkit-mask-image:none;mask-image:none}
 .ifs .col{flex-direction:row;width:max-content;animation-name:ifs-left}.ifs .col+.col{display:none}
 .ifs .col figure{width:min(54vw,250px);margin:0 14px 0 0;flex:none}
}
@media(max-width:900px) and (max-aspect-ratio:13/10){
 .ifs .sw{height:calc(100svh + 5.5*76vh)}
 .ifs .hero{padding:84px 14px 14px;justify-content:flex-start}
 .ifs .crumb{padding-inline:6px}.ifs .crumb ol{font-size:.84rem}
 .ifs h1{font-size:clamp(1.5rem,min(7.5vw,4.9svh),3.9rem);line-height:1.12;margin:10px 6px auto;max-width:none}
 .ifs .hero .ld{max-width:none;padding:16px 16px 14px;border-radius:26px;background:linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%),rgba(8,2,16,.74);-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -26px 50px -30px var(--pk)}
 .ifs .hero .ld p{font-size:clamp(.78rem,min(3.5vw,2.1svh),1.08rem);line-height:1.46;margin-bottom:12px}
 .ifs .hero .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ifs .hero .btn{min-height:50px;padding:7px 10px;font-size:clamp(.8rem,3.4vw,.95rem)}
 .ifs .srv .tp{left:30px;right:30px;top:calc(84px + 58px)}.ifs .srv .tp h2{font-size:clamp(1rem,4.6vw,1.6rem);color:#fff}.ifs .srv .tp p{font-size:clamp(.82rem,3.5vw,1.05rem);line-height:1.4;margin-top:3px;color:rgba(255,255,255,.86)}
 .ifs .srv article{left:26px;right:26px;top:auto;bottom:30px;padding:16px 18px 18px;border-radius:24px;background:linear-gradient(140deg,rgba(255,255,255,.18),rgba(255,255,255,.04) 45%),rgba(10,3,19,.78);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12)}
 .ifs .srv h3{font-size:clamp(1.2rem,5.9vw,2.4rem)}.ifs .srv article p{font-size:clamp(.88rem,3.8vw,1.2rem);line-height:1.45;margin-top:7px;padding-right:46px}
 .ifs .gx{top:calc(var(--gt,130px));bottom:calc(var(--gb,170px));left:10%;right:10%}
 .ifs .rl .sh{background:linear-gradient(180deg,rgba(8,2,16,.8),rgba(20,4,36,.52) 40%,rgba(8,2,16,.86))}
}
/* phone held sideways */
@media(max-height:520px) and (min-aspect-ratio:13/10){
 .ifs .hero{padding:78px var(--pad) 12px}.ifs h1{font-size:min(3.5vw,8vh);margin:6px 0}.ifs .hero .ld{max-width:62vw}.ifs .hero .ld p{font-size:.76rem;line-height:1.42;margin-bottom:9px}.ifs .hero .btn{min-height:42px;padding:6px 15px;font-size:.78rem}.ifs .crumb ol{font-size:.8rem}
 .ifs .srv .tp{top:80px}.ifs .srv .tp p{font-size:.8rem;margin-top:2px}.ifs .srv article{top:58%}.ifs .srv h3{font-size:1.5rem}.ifs .srv article p{font-size:.92rem;margin-top:8px}
 .ifs .slip li{padding:6px 10px;font-size:.68rem;border-radius:10px}.ifs .slip{gap:4px}.ifs .who{display:none}.ifs .slip.ck svg{width:13px;height:13px;margin-top:-6px;right:7px}
 .ifs .net{grid-template-columns:1fr 1fr}.ifs .bub{height:84vh;margin:0}
}
@media(prefers-reduced-motion:reduce){.ifs *{transition-duration:.01s!important;animation:none!important}.ifs .fo{opacity:1;filter:none;transform:none}}
`;

const Tick = () => <svg viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="11" fill={BRAND.pink} /><path d="M6.4 11.3l3.1 3.1 6-6.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const LINE = "M4 246C50 232 62 190 104 196S160 150 196 138 250 96 296 34";
// what you see inside each reel. --p runs from 0 to 1 while the reel arrives
const GRAPHICS = [
  <ul className="slip" key="a">{["Goals", "Audience", "Platforms", "Budget split", "Timeline"].map((t, i) => <li key={t} style={{ "--i": i }}>{t}</li>)}</ul>,
  <ul className="fc" key="b">{FACES.map((f, i) => <li key={f} className={[1, 3, 8].includes(i) ? "y" : undefined}><img src={U(f, 200)} alt="" width="200" height="200" loading="lazy" /></li>)}</ul>,
  <div key="c" style={{ position: "relative", width: "100%", padding: "34px 22px" }}><div className="vf" /><ul className="slip ck">{["Brief", "Script", "Shoot", "Reel"].map((t, i) => <li key={t} style={{ "--i": i }}>{t}<Tick /></li>)}</ul></div>,
  <svg key="d" viewBox="0 0 300 300"><defs><linearGradient id="ifs-g" x1="0" y1="1" x2="1" y2="0"><stop stopColor={BRAND.pink} /><stop offset="1" stopColor="#B98BFF" /></linearGradient></defs>
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="150" cy="150" r={62 + i * 24} fill="none" stroke="url(#ifs-g)" strokeWidth={4 - i * 0.5} style={{ transformOrigin: "150px 150px", transform: `scale(calc(.5 + .5 * clamp(0, var(--p,0) * 2 - ${i * 0.2}, 1)))`, opacity: `calc(clamp(0, var(--p,0) * 2.2 - ${i * 0.24}, 1) * ${1 - i * 0.15})` }} />)}
    <circle cx="150" cy="150" r="42" fill="#fff" /><path d="M138 130l32 20-32 20z" fill={BRAND.btn1} stroke={BRAND.btn1} strokeWidth="5" strokeLinejoin="round" /></svg>,
  <svg key="e" viewBox="0 0 300 300">{["Reach", "Engagement", "Clicks", "Sales"].map((t, i) => <g key={t}><rect x={6 + i * 76} y={[60, 96, 130, 158][i]} width="60" height={[200, 164, 130, 102][i]} rx="14" fill="rgba(255,255,255,.26)" stroke="rgba(255,255,255,.5)" style={{ transformOrigin: "0 260px", transform: `scaleY(clamp(0, var(--p,0) * 2 - ${i * 0.22}, 1))` }} /><text x={36 + i * 76} y="284" textAnchor="middle" fill="#fff" style={{ font: "600 13.5px 'Plus Jakarta Sans',sans-serif" }}>{t}</text></g>)}
    <path d={LINE} fill="none" stroke="url(#ifs-g)" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1 1.1" style={{ strokeDashoffset: "calc(1.02 - var(--p,0) * 1.02)" }} /></svg>,
];

export default function InfluservSocial() {
  const root = useRef(null), cv = useRef(null), [fq, setFq] = useState(0), [more, setMore] = useState(false);
  useSeo({ title: SEO.title, description: SEO.description, path: "/social", image: DOMAIN + "/og/social.jpg" });
  // the reels behind the first one load after the opening is on screen
  useEffect(() => { const go = () => setMore(true), t = setTimeout(go, 1600); addEventListener("scroll", go, { once: true, passive: true }); return () => { clearTimeout(t); removeEventListener("scroll", go); }; }, []);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const step = (v, rest) => { const f = Math.floor(v); return f + sm(cl((v - f - rest) / (1 - 2 * rest))); }; // moves, then rests at each stop
    const sw = q(".sw"), st = q(".sw .st"), hero = q(".hero"), h1 = q("h1"), ld = q(".ld"), ph = q(".ph:not(.gh)"), gh = qa(".gh"), tp = q(".tp"), arts = qa(".srv article"), bars = qa(".bars i"), who = q(".who");
    const reels = qa(".rl").map((n) => ({ n, im: n.querySelector("img"), g: n.querySelector(".gx") }));
    const field = q(".bub"), balls = [...field.children].map((n, i) => ({ n, f: NICHES[i][1], x: 0, y: 0, vx: 0, vy: 0, r: 50, a: Math.random() * 6 }));
    const ol = q(".how ol"), steps = qa(".how li"), end = q(".end .gl"), cols = q(".cols");
    let pos = -1, A = [], B = [], G = [], T = 14, bw = 0, bh = 0, held = null, ready = false; const hand = { x: 0, y: 0, on: 0 };
    const bo = new IntersectionObserver(([e]) => cols.classList.toggle("off", !e.isIntersecting), { rootMargin: "100px" }); bo.observe(cols);

    // the bubbles: pulled to the middle, pushed apart when they touch, pushed away by your mouse
    const physics = (n, s) => {
      for (let j = 0; j < n; j++) {
        balls.forEach((b) => {
          if (b === held) { b.vx = (hand.x - b.x) * 0.3; b.vy = (hand.y - b.y) * 0.3; b.x += b.vx; b.y += b.vy; return; }
          b.vx += -b.x * 0.0009 * Math.min(1, bh / bw) + Math.sin(s * 0.5 + b.a) * 0.012; b.vy += -b.y * 0.0009 * Math.min(1, bw / bh) + Math.cos(s * 0.43 + b.a * 2) * 0.012;
          if (hand.on && !held) { const dx = b.x - hand.x, dy = b.y - hand.y, d = Math.hypot(dx, dy) || 1, w = b.r + 70; if (d < w) { b.vx += (dx / d) * (1 - d / w) * 0.9; b.vy += (dy / d) * (1 - d / w) * 0.9; } }
          b.vx *= 0.95; b.vy *= 0.95; b.x += b.vx; b.y += b.vy;
          const mx = bw / 2 - b.r, my = bh / 2 - b.r; if (Math.abs(b.x) > mx) { b.x = Math.sign(b.x) * mx; b.vx *= -0.4; } if (Math.abs(b.y) > my) { b.y = Math.sign(b.y) * my; b.vy *= -0.4; }
        });
        for (let i = 0; i < balls.length; i++) for (let k = i + 1; k < balls.length; k++) { const a = balls[i], b = balls[k], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, o = a.r + b.r + T - d; if (o > 0) { const ux = dx / d, uy = dy / d, m = a.r + b.r, pa = a === held ? 0 : b.r / m, pb = b === held ? 0 : a.r / m; a.x -= ux * o * pa * 0.5; a.y -= uy * o * pa * 0.5; b.x += ux * o * pb * 0.5; b.y += uy * o * pb * 0.5; a.vx -= ux * o * pa * 0.03; a.vy -= uy * o * pa * 0.03; b.vx += ux * o * pb * 0.03; b.vy += uy * o * pb * 0.03; } }
      }
    };
    const at = (e) => { const r = field.getBoundingClientRect(); hand.x = e.clientX - r.left - r.width / 2; hand.y = e.clientY - r.top - r.height / 2; };
    const bm = (e) => { if (e.pointerType === "touch") return; at(e); hand.on = 1; }, bl = () => { if (!held) hand.on = 0; }, bd = (e) => { at(e); const n = e.target.closest("li"); if (e.pointerType === "touch") { hand.on = 1; setTimeout(() => { hand.on = 0; }, 260); return; } held = balls.find((b) => b.n === n) || null; if (held) e.preventDefault(); }, bu = () => { held = null; };
    const on = [[field, "pointermove", bm], [window, "pointermove", (e) => { if (held) at(e); }], [field, "pointerleave", bl], [field, "pointerdown", bd], [window, "pointerup", bu], [window, "pointercancel", bu], [field, "dragstart", (e) => e.preventDefault()]]; on.forEach(([n, t, fn]) => n.addEventListener(t, fn));

    const stop = startPage(el, cv.current, (_, env) => ({
      // the phone at the opening (A) and while you swipe (B): x, y from the centre, width, height, tilt, turn, corner
      measure() {
        const W = st.clientWidth, H = st.clientHeight, low = H < 520;
        if (env.wide) {
          const h = Math.min(H * (low ? 0.94 : 0.8), 820), w = h * 0.5, top = low ? 74 : 92, h2 = low ? H - 84 : Math.min(H - top - 34, 860);
          A = [W * (low ? 0.36 : 0.265), H * 0.045, w, h, 7, -20, 46]; B = [-W * 0.235, (low ? 76 : top) + h2 / 2 - H / 2, Math.min(h2 * (low ? 0.78 : 0.56), W * 0.36), h2, 0, 0, low ? 26 : 48];
          G = [[-0.11 * W, -0.02 * H, 0.82, -7, -14], [0.12 * W, 0.05 * H, 0.82, 17, -26]];
        } else {
          const b = st.getBoundingClientRect(), t = h1.getBoundingClientRect().bottom - b.top, y = ld.getBoundingClientRect().top - b.top, room = y - t, w = Math.max(W * 0.34, Math.min(W * 0.5, room * 0.74)), h = w * 1.9;
          A = [0, t + 14 + h / 2 - H / 2, w, h, -5, 14, 34]; B = [0, 76 + (H - 76 - 10) / 2 - H / 2, W - 20, H - 86, 0, 0, 34];
          G = [[-W * 0.29, 22, 0.84, -15, 20], [W * 0.29, 22, 0.84, 13, -20]];
          const big = Math.max(...arts.map((n) => n.offsetHeight)); ph.style.setProperty("--gt", tp.offsetHeight + 84 + "px"); ph.style.setProperty("--gb", big + 34 + "px");
        }
        ph.style.width = B[2] + "px"; ph.style.height = B[3] + "px"; // short phones: the drawings shrink to the room between the words
        reels.forEach((l) => { const c = l.g && l.g.firstElementChild; if (c && c.offsetHeight) c.style.scale = Math.min(1, l.g.clientHeight / c.offsetHeight).toFixed(3); });
        bw = field.clientWidth; bh = field.clientHeight; const R = Math.sqrt((bw * bh * 0.57) / (Math.PI * balls.reduce((n, b) => n + b.f * b.f, 0))); T = env.lite ? 8 : 14;
        balls.forEach((b, i) => { b.r = Math.min(R * b.f, bw * 0.25); b.n.style.width = b.n.style.height = b.r * 2 + "px"; b.n.style.margin = -b.r + "px"; b.n.style.setProperty("--d", b.r * 2 + "px"); if (!ready) { b.x = Math.cos(i * 2.4) * (20 + i * 22); b.y = Math.sin(i * 2.4) * (20 + i * 22); } });
        ready = true; physics(500, 0);
      },
      frame(k, s, fresh) {
        const { ptr, lite, calm, wide, W, H } = env, r = sw.getBoundingClientRect(), to = cl(-r.top / Math.max(1, r.height - st.clientHeight)), vh = H;
        if (r.bottom > 0) {
          pos = pos < 0 || fresh || calm ? to : mix(pos, to, k);
          const t = pos * 5.5, u = step(Math.min(t, 5), 0.14), f = sm(cl(u * 1.05)), v = A.map((a, i) => mix(a, B[i], f)), free = 1 - f;
          ph.style.width = v[2].toFixed(1) + "px"; ph.style.height = v[3].toFixed(1) + "px"; ph.style.setProperty("--r", v[6].toFixed(1) + "px");
          const bob = Math.sin(s * 0.8) * 7 * free, sway = lite ? 0 : ptr.sx * (6 + 8 * free);
          ph.style.transform = `translate(-50%,-50%) translate3d(${v[0].toFixed(1)}px,${(v[1] + bob).toFixed(1)}px,0) rotateY(${(v[5] + sway).toFixed(2)}deg) rotateX(${(lite ? 0 : -ptr.sy * 5).toFixed(2)}deg) rotate(${v[4].toFixed(2)}deg)`;
          gh.forEach((n, i) => { const g = G[i], o = 1 - sm(cl(u * 2.2)); n.style.opacity = o; n.style.visibility = o > 0.003 ? "visible" : "hidden"; n.style.width = A[2] + "px"; n.style.height = A[3] + "px"; n.style.transform = `translate(-50%,-50%) translate3d(${(A[0] + g[0] * (1 - f * 0.9)).toFixed(1)}px,${(A[1] + g[1] - Math.sin(s * 0.7 + i * 2) * 8).toFixed(1)}px,0) scale(${g[2]}) rotateY(${g[4] + sway}deg) rotate(${g[3] * (1 - f)}deg)`; });
          reels.forEach((l, i) => {
            const d = i - u, near = Math.abs(d) < 1; l.n.style.visibility = near ? "visible" : "hidden"; if (!near) return;
            l.n.style.transform = `translate3d(0,${(d * 100).toFixed(2)}%,0)`; l.im.style.transform = `translate3d(0,${(-d * 22).toFixed(2)}%,0) scale(${1 + Math.abs(d) * 0.06})`;
            if (l.g) l.g.style.setProperty("--p", calm ? 1 : cl((t - i + 0.55) / 0.55).toFixed(3));
          });
          bars.forEach((n, i) => n.style.setProperty("--v", cl(t - i - 0.4).toFixed(3))); who.style.opacity = who.previousSibling.style.opacity = wide ? 1 : f.toFixed(3);
          const fade = (n, o, y) => { if (o < 0.003 && n.style.visibility === "hidden") return; n.style.opacity = o.toFixed(3); n.style.visibility = o > 0.003 ? "visible" : "hidden"; n.style.transform = `translateY(${y.toFixed(1)}px)`; };
          fade(hero, 1 - sm(cl(u * 2.3)), -u * 70); const ti = sm(cl((u - 0.5) * 2.2)); fade(tp, ti, (1 - ti) * 24);
          arts.forEach((n, i) => { const d = u - 1 - i, o = 1 - sm(cl((Math.abs(d) - 0.05) * 1.8)); if (o < 0.003 && n.style.visibility === "hidden") return; n.style.opacity = o.toFixed(3); n.style.visibility = o > 0.003 ? "visible" : "hidden"; n.style.transform = wide ? `translateY(calc(-50% + ${(-d * 110).toFixed(1)}px))` : `translateY(${(-d * 60).toFixed(1)}px)`; });
        }
        if (r.bottom > vh * 1.4) return;
        const b = field.getBoundingClientRect();
        if (b.top < vh && b.bottom > 0) { if (!calm) physics(2, s); const g = calm ? 1 : cl((vh - b.top) / (vh * 0.75)); balls.forEach((o, i) => { const e = sm(cl(g * 1.9 - i * 0.1)); o.n.style.transform = `translate3d(${o.x.toFixed(2)}px,${o.y.toFixed(2)}px,0) scale(${e.toFixed(3)})`; }); }
        const c = ol.getBoundingClientRect();
        if (c.top < vh * 1.1 && c.bottom > -50) { // each message pops out of its corner, one after the other
          ol.style.setProperty("--g", calm ? 1 : cl((vh * 0.66 - c.top) / c.height).toFixed(4));
          steps.forEach((n) => { const y = c.top + n.offsetTop, o = calm ? 1 : sm(cl((vh * 0.97 - y) / (vh * 0.3))); n.style.opacity = o.toFixed(3); n.style.transform = o === 1 ? "none" : `scale(${(0.72 + 0.28 * o).toFixed(3)}) translateY(${((1 - o) * 40).toFixed(1)}px)`; });
        }
        const z = end.parentNode.getBoundingClientRect(); if (z.top < vh * 1.1 && z.bottom > 0) { const o = calm ? 1 : sm(cl((vh * 1.02 - z.top) / (vh * 0.7))); end.style.transform = o === 1 ? "none" : `translateY(${((1 - o) * 80).toFixed(1)}px) scale(${(0.86 + 0.14 * o).toFixed(3)})`; end.style.opacity = 0.1 + 0.9 * o; }
      },
    }));
    return () => { stop(); bo.disconnect(); on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
  }, []);

  const open = CHANNELS.filter((c) => c.url), known = CHANNELS.filter((c) => c.followers);
  return (
    <div className="ifs" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <div className="bg"><canvas ref={cv} aria-hidden="true" /></div>

      {/* SCENE 1: the opening, then the five services as five reels */}
      <div className="pin sw" data-k="0" data-g="0.95">
        <i className="mk" style={{ top: "24%" }} data-k="4" data-g="0.9" data-x="-0.24" /><i className="mk" style={{ top: "58%" }} data-k="5" data-g="0.9" />
        <div className="st">
          <header className="hero">
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li><li aria-current="page">Influserv Social</li></ol></nav>
            <h1>Influencer Marketing Agency in Kerala and India</h1>
            <div className="ld">
              <p>Influserv Social is the influencer marketing agency and digital media division of Influserv Collective. We plan and run influencer campaigns for brands across Kerala and India, from finding the right creators to producing content and reporting results. We also run our own news and reels channels on Instagram, Facebook and YouTube, so every campaign gets extra reach beyond the creators' own followers.</p>
              <div className="row"><Link className="btn" to="/contact?type=brand">Brief us on your campaign</Link><Link className="btn o" to="/creators">See our influencers</Link></div>
            </div>
          </header>
          {[FACES[1], FACES[2]].map((f) => <div className="ph gh" key={f} aria-hidden="true"><img src={U(f, 60)} alt="" /></div>)}
          <div className="ph" aria-hidden="true"><div className="sc">
            <div className="rl"><img src={U(PIC.open, 800)} alt="" width="600" height="1100" fetchPriority="high" /><div className="sh" /></div>
            {SERVICES.map(([n, , im], i) => <div className="rl" key={n}><img src={more ? U(im, 800) : undefined} alt="" width="600" height="1100" /><div className="sh" /><div className="gx">{GRAPHICS[i]}</div></div>)}
            <div className="bars">{SERVICES.map(([n]) => <i key={n} />)}</div><span className="who">influserv.social</span>
          </div></div>
          <section className="srv" aria-labelledby="ifs-srv">
            <div className="tp"><h2 id="ifs-srv">Influencer marketing services</h2><p>We run the whole campaign, or just the part you need.</p></div>
            {SERVICES.map(([n, p]) => <article key={n}><h3>{n}</h3><p>{p}</p></article>)}
          </section>
        </div>
      </div>

      {/* SCENE 2: the network */}
      <section className="sec net" data-k="1" data-g="0.75" data-x="0.2">
        <div>
          <h2 className="fo">Our network of influencers in Kerala and India</h2>
          <p className="sub">We work with {FACTS.creators && FACTS.creators + " "}creators across Kerala and India, from nano influencers with highly engaged local audiences to celebrity creators with national reach.</p>
          <p className="sub">Niches include fashion, beauty, lifestyle, food, travel, tech, finance, comedy and dance{FACTS.languages.length > 0 && `, and we work with ${list(FACTS.languages)} creators`}.</p>
          <div className="row"><Link className="btn o" to="/creators">See our influencers</Link></div>
        </div>
        <ul className="bub" aria-hidden="true">{NICHES.map(([n], i) => <li key={n}><div><img src={U(FACES[i], 420)} alt="" width="300" height="300" loading="lazy" draggable="false" /></div><span>{n}</span></li>)}</ul>
      </section>

      {/* SCENE 3: five steps as a chat between you (right) and us (left) */}
      <section className="sec how" data-k="4" data-g="0.55">
        <h2 className="fo" style={{ textAlign: "center", transformOrigin: "50% 50%" }}>How an influencer campaign works</h2>
        <ol>{STEPS.map(([n, p], i) => <li key={n}><div className="gl"><span className="no" aria-hidden="true">{i + 1}</span><h3>{n}</h3><p>{p}</p></div></li>)}</ol>
      </section>

      {/* CAMPAIGN RESULTS: appears by itself when CASES is filled in */}
      {CASES.length > 0 && (
        <section className="sec" data-k="3" data-g="0.5">
          <h2 className="fo">Campaign results</h2>
          <ul className="cs">{CASES.map((c) => <li className="gl" key={c.brand}><img src={c.photo} alt={`${c.brand} influencer campaign, Influserv Social`} width="600" height="440" loading="lazy" /><div className="bd"><h3>{c.brand}</h3><p>{c.goal}. {c.creators} on {c.platforms}.</p><dl>{c.results.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl></div></li>)}</ul>
        </section>
      )}

      {/* SCENE 4: news and reels */}
      <section className="sec news" data-k="0" data-g="0.8">
        <div className="tx">
          <h2 className="fo">Influserv Social: news and reels</h2>
          <p className="sub">Influserv Social publishes breaking news, fashion week coverage, creator stories and brand campaign highlights for an audience across India{known.length > 0 && ` (${list(known.map((c) => `${c.followers} on ${c.name}`))})`}. Brands working with us can feature on these channels as part of their campaign.</p>
          <div className="lks">{open.map((c, i) => <a key={c.name} className={"btn" + (i ? " o" : "")} href={c.url} target="_blank" rel="me noopener noreferrer">Follow us on {c.name}</a>)}</div>
        </div>
        <div className="cols">{[REELS, [...REELS.slice(2), ...REELS.slice(0, 2)]].map((r, n) => <div className="col" key={n} aria-hidden={n ? true : undefined}>{[...r, ...r].map(([t, f], i) => <figure key={i} aria-hidden={i >= r.length || undefined}><img src={U(f, 500)} alt="" width="400" height="625" loading="lazy" /><figcaption>{t}</figcaption></figure>)}</div>)}</div>
      </section>

      {/* FAQ: the same text goes into the FAQ schema */}
      <section className="sec faq" data-k="3" data-g="0.5">
        <h2 className="fo">Frequently asked questions</h2>
        <div className="gl">{FAQ.map(([h, a], k) => (
          <div className={"q" + (fq === k ? " o" : "")} key={h}><h3><button type="button" aria-expanded={fq === k} onClick={() => setFq(fq === k ? -1 : k)}>{h}<i aria-hidden="true" /></button></h3><div className="qa"><div><p>{a}</p></div></div></div>
        ))}</div>
      </section>

      <section className="sec end" data-k="2" data-g="0.95">
        <div className="gl"><h2>Ready to launch a campaign?</h2><p>Tell us about your brand and goals, and we'll come back with a creator plan.</p><div className="c"><Link className="btn" to="/contact?type=brand">Brief us on your campaign</Link><Link className="lk" to="/experiences">Planning an event or ad film too?</Link></div></div>
      </section>
    </div>
  );
}