import { useEffect, useLayoutEffect as layoutEffect, useRef } from "react";
import { Link, useNavigationType, useParams, useSearchParams } from "react-router-dom";

/* Influserv CREATORS: the roster (/creators) and the profile of each person (/creators/full-name), in one file. Content only, your header and footer stay separate.
   Add both routes:  <Route path="/creators" element={<Creators />} />   and   <Route path="/creators/:slug" element={<Creators />} />
   All text, headings, title, description and schema follow the SEO & Content document of 11 Dec 2026, section 7 (Creators).
   No extra libraries. All styles start with .ifc, so they cannot change your other pages. */
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // glass colours; btn1 and btn2 are the buttons
// SPEED. Smaller numbers = slower and softer.
const SCROLL = { wheel: 0.75, glide: 4.2, follow: 4.6, touch: 9 }; // mouse wheel, how softly it stops, how softly the glass follows (computer, phone)


const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------------- THE ROSTER. Add real people here, only with their consent. Each one gets a card and a page at /creators/their-slug ----------------
   Leave out any line you don't have: it is simply not shown. "groups" decides the filters (one or more ids from FILTERS below).
  {
    slug: "full-name", name: "Full Name", category: "Beauty influencer", groups: ["beauty"], city: "Kochi",
    photo: "/img/full-name.webp",
    platforms: [["Instagram", "120K", "https://www.instagram.com/handle/"], ["YouTube", "45K", "https://www.youtube.com/@handle"]],
    bio: "One line about them, for the card.",
    about: "One or two sentences on their style, niche and audience. With the rest, aim for 150 to 250 words.",
    via: "talents",                       // "talents" = represented by Influserv Talents, "management" = available through Talent Management
    brands: ["Brand A", "Brand B"], work: "ad films and launches",      // only with the brand's permission
    niches: ["Skincare", "Makeup"], available: ["Brand campaigns", "Ad films", "Events", "Photoshoots"], languages: ["Malayalam", "English"],
    gallery: ["/img/full-name-1.webp", "/img/full-name-2.webp"],        // 6 to 10 photos
  }, */
const ROSTER = [];

// The nine categories from the document. The address changes when you pick one (/creators?type=models), so you can link straight to it.
const FILTERS = [
  ["models", "Models"], ["actors", "Actors"], ["fashion", "Fashion influencers"], ["beauty", "Beauty influencers"], ["lifestyle", "Lifestyle"],
  ["tech", "Tech"], ["food", "Food"], ["comedy", "Comedy"], ["artists", "Artists and hosts"],
];
// [CONFIRM] Sample photos, used in the opening wall and on the category cards until the roster is filled in.
const IMGS = ["1524504388940-b1c1722653e1", "1507003211169-0a1dd7228f2d", "1529626455594-4ff0802cfb7e", "1534528741775-53994a69daeb", "1500648767791-00dcc994a43e", "1519085360753-af0119f7cbe7", "1517841905240-472988babdf9", "1506794778202-cad84cf45f1d", "1539571696357-5a69c17a67c6", "1494790108377-be9c29b29330", "1488426862026-3ee34a7d66df", "1492562080023-ab3db95bfbce"];

// On your own computer (npm run dev) the empty roster is filled with blank sample people, so you can see the finished design. They never appear on the live site.
const DEV = !!(import.meta.env && import.meta.env.DEV);
const KINDS = ["Fashion model", "Actor", "Fashion influencer", "Beauty influencer", "Lifestyle influencer", "Tech influencer", "Food influencer", "Comedy creator", "Host"];
const SAMPLES = !DEV ? [] : FILTERS.map(([id], i) => ({
  slug: "sample-" + (i + 1), name: "Sample Name " + (i + 1), category: KINDS[i], groups: [id], city: "City", photo: U(IMGS[i], 900),
  platforms: [["Instagram", "00K", "https://www.instagram.com/"], ["YouTube", "00K", "https://www.youtube.com/"]], bio: "One line about this person goes here.",
  about: "One or two sentences on their style, niche and audience go here.", via: i % 2 ? "management" : "talents", brands: ["Brand A", "Brand B"], work: "type of work",
  niches: ["Niche one", "Niche two"], available: ["Brand campaigns", "Ad films", "Events", "Photoshoots"], languages: ["Language one", "Language two"], gallery: [0, 1, 2, 3, 4, 5].map((n) => U(IMGS[(i + n + 1) % 12], 900)),
}));
const PEOPLE = ROSTER.length ? ROSTER : SAMPLES;
const FACES = ROSTER.length > 5 ? ROSTER.map((p) => p.photo) : null; // the opening wall uses your own people once there are six or more
const first = (p) => p.name.split(" ")[0];
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const an = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + low(s);
const list = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0]);
const face = (p) => (p.startsWith("http") ? p.replace(/w=\d+/, "w=32") : p); // a tiny copy, stretched, gives the frosted look

const ASK = { fashion: "fashion influencers", beauty: "beauty influencers", lifestyle: "lifestyle influencers", tech: "tech influencers", food: "food influencers", comedy: "comedy creators" };

// ---------- SEO (section 7 of the document) ----------
const SOCIAL_URLS = ["https://www.instagram.com/influservcollective/"]; // [CONFIRM] add Facebook, YouTube, LinkedIn
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const SEO = {
  title: "Models & Influencers in Kerala | Influserv Collective",
  description: "Meet the models, actors and influencers in Kerala represented by Influserv Collective. View profiles and book talent for your next campaign.",
};
const ctx = "https://schema.org", id = DOMAIN + "/#org";
const ORG = { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], sameAs: SOCIAL_URLS };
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
  const on = [[window, "scroll", wake], [window, "resize", resize], [el, "pointermove", move], [el, "ifc-fit", fit], [el, "ifc-halt", halt]];
  if (!calm && matchMedia("(hover:hover) and (pointer:fine)").matches) on.push([window, "wheel", wheel, false], [window, "pointerdown", halt], [window, "keydown", halt]);
  on.forEach(([n, t, fn, p = true]) => n.addEventListener(t, fn, { passive: p }));
  if (document.fonts) document.fonts.ready.then(fit);
  wake();
  return () => { io.disconnect(); halt(); cancelAnimationFrame(raf); raf = -1; on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
}
// Title, description, canonical and share tags. The canonical of the list is always /creators, also when a filter is in the address.
// When src/seo.ts and <Seo path="/creators" /> (Step 3) are in place, delete the call in Roster. Profiles still need this one.
function useSeo({ title, description, path, image, hidden }) {
  useEffect(() => {
    document.documentElement.lang = "en-IN"; document.title = title;
    const url = DOMAIN + path, put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    put('meta[name="description"]', "meta", { name: "description", content: description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", title], ["og:description", description], ["og:url", url], ["og:image", image], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
    if (!hidden) return; const r = put('meta[name="robots"]', "meta", { name: "robots", content: "noindex" }); return () => r.remove();
  }, [title, description, path, image, hidden]);
}
const full = (src) => (src.startsWith("http") ? src : DOMAIN + src);
const crumbs = (...a) => ({ "@context": ctx, "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Creators", "/creators"], ...a].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: DOMAIN + p })) });
const LIST_SCHEMA = [
  { "@context": ctx, "@type": "CollectionPage", name: SEO.title, description: SEO.description, url: DOMAIN + "/creators", inLanguage: "en-IN", about: { "@id": id }, ...(ROSTER.length ? { mainEntity: { "@type": "ItemList", itemListElement: ROSTER.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: DOMAIN + "/creators/" + p.slug })) } } : {}) },
  ORG,
  crumbs(),
];
const useLayoutEffect = typeof window === "undefined" ? useEffect : layoutEffect; // no warnings when you pre-render

const CSS = `
/* Fonts: your own copy in public/fonts/ is used first. If it is not there yet, the same font comes from a CDN. */
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.ifc{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.ifc) *{box-sizing:border-box;margin:0;padding:0}
:where(.ifc) a{color:inherit;text-decoration:none}
:where(.ifc) ul,:where(.ifc) ol{list-style:none}
:where(.ifc) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.ifc) img{display:block;max-width:none}
.ifc :focus-visible{outline:3px solid #fff;outline-offset:4px}
.ifc h2,.ifc h3,.ifc .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.ifc h2{font-size:clamp(1.75rem,3.7vw,3.5rem)}
.ifc h3{font-size:clamp(1.45rem,2.5vw,2.4rem)}
.ifc .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.ifc .sec{position:relative;z-index:1;padding:clamp(90px,14vh,160px) var(--pad)}
.ifc .pin{position:relative;z-index:1}
.ifc .st{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
.ifc .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* the ribbon canvas stays behind everything and ends with this page, so it never covers your footer */
.ifc .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.ifc .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}

/* glass */
.ifc .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.ifc .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.ifc .gl:hover:after{opacity:1}}

.ifc .btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 30px;border-radius:99px;color:#fff;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;
 background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s,box-shadow .3s}
.ifc .btn:before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transition:left .7s;pointer-events:none}
@media(hover:hover){.ifc .btn:hover{filter:brightness(1.18)}.ifc .btn:hover:before{left:120%}}
.ifc .btn.o{background:linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2)}

/* section headings come into focus once */
.ifc .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity 1.2s,filter 1.4s,transform 1.5s cubic-bezier(.16,.8,.2,1)}
.ifc .fo.in{opacity:1;filter:none;transform:none}


.ifc p{text-wrap:pretty}
.ifc .row{display:flex;flex-wrap:wrap;gap:12px}
.ifc .crumb ol{display:flex;flex-wrap:wrap;gap:2px 10px;font-size:.92rem;font-weight:600}.ifc .crumb li+li:before{content:"›";margin-right:10px;opacity:.6}.ifc .crumb li{padding:4px 0}.ifc .crumb a{text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(255,255,255,.4)}
.ifc h1{font:300 clamp(2.3rem,min(5.6vw,11vh),6rem)/1.05 var(--disp);letter-spacing:-.055em;text-wrap:balance}

/* ---- opening: a curved wall of faces. A soft light moves along it and clears whoever it falls on ---- */
.ifc .hero{height:calc(100vh + 85vh);height:calc(100svh + 85vh)}
.ifc .wall{--h:35vh;--w:calc(var(--h)*.74);position:absolute;left:50%;top:44%;width:0;height:0;transform-style:preserve-3d;will-change:transform}
.ifc .wl{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 42%}
.ifc .wall li{position:absolute;left:calc(var(--w)/-2);top:calc(var(--h)/-2);width:var(--w);height:var(--h);border-radius:24px;overflow:hidden;background:#150a22;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.ifc .wall img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ifc .wall .ice,.ifc .cd .ice{position:absolute;inset:0;overflow:hidden}
.ifc .wall .ice:after,.ifc .cd .ice:after,.ifc .pic .ice:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(150deg,rgba(255,255,255,.34),transparent 45%,color-mix(in srgb,var(--pk) 50%,transparent)),color-mix(in srgb,var(--pu) 38%,rgba(0,0,0,.18))}
.ifc .wall li:after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 2px 2px rgba(255,255,255,.5),inset 0 0 0 5px rgba(255,255,255,.12)}
.ifc .hero .veil{position:absolute;inset:0;background:linear-gradient(0deg,#000 14%,rgba(0,0,0,.84) 38%,transparent 68%),linear-gradient(180deg,rgba(0,0,0,.6),transparent 22%)}
.ifc .hero .ct{position:absolute;left:0;right:0;bottom:0;padding:0 var(--pad) clamp(28px,6vh,64px);display:grid;grid-template-columns:1.06fr .94fr;column-gap:clamp(30px,5vw,90px);align-items:end}
.ifc .hero .crumb{position:absolute;left:var(--pad);top:104px;z-index:2}
.ifc .hero .ld p{font-size:clamp(.94rem,1.08vw,1.08rem);color:rgba(255,255,255,.9);margin-bottom:22px;max-width:62ch}

/* ---- the roster ---- */
.ifc .ros{margin-top:-42vh;padding-top:clamp(40px,8vh,90px)}
.ifc .ros>h2{scroll-margin-top:110px}
.ifc .rail{position:sticky;top:92px;z-index:5;width:fit-content;max-width:100%;margin:clamp(22px,4vh,38px) 0 clamp(30px,6vh,60px);border-radius:99px;padding:6px;background:linear-gradient(140deg,rgba(255,255,255,.18),rgba(255,255,255,.04) 45%,color-mix(in srgb,var(--pu) 22%,transparent)),rgba(10,3,18,.72)}
.ifc .rail .sc{position:relative;display:flex;overflow-x:auto;scrollbar-width:none;border-radius:99px}.ifc .rail .sc::-webkit-scrollbar{display:none}
.ifc .rail button{position:relative;z-index:1;flex:none;min-height:46px;padding:0 clamp(13px,1.35vw,21px);font-weight:600;font-size:.93rem;white-space:nowrap;border-radius:99px}
.ifc .rail button:focus-visible{outline-offset:-4px}
.ifc .rail .ln{position:absolute;z-index:0;left:0;top:0;height:100%;width:100px;border-radius:99px;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18);transition:transform .6s cubic-bezier(.3,.9,.25,1),width .6s cubic-bezier(.3,.9,.25,1)}
.ifc .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,1.8vw,28px);padding-bottom:50px;min-height:50vh}
.ifc .grid>li{min-width:0}
.ifc .cd{position:relative;display:block;aspect-ratio:.76;padding:9px;border-radius:32px;background:linear-gradient(140deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 42%,color-mix(in srgb,var(--pu) 42%,transparent));box-shadow:0 40px 70px -40px #000;transition:opacity .5s}
.ifc .cd .w{position:absolute;inset:8px;border-radius:24px;overflow:hidden;background:#0d0518;isolation:isolate}
.ifc .cd .ph,.ifc .cd .ice img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ifc .cd .ph{transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
.ifc .cd .pl{position:absolute;left:10px;right:10px;bottom:10px;padding:18px 20px;border-radius:18px;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 45%),rgba(9,2,17,.66);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12)}
.ifc .cd h3{font-size:clamp(1.12rem,1.6vw,1.5rem);line-height:1.2;overflow-wrap:anywhere}
.ifc .cd .k{margin-top:5px;font-weight:600;font-size:.95rem;line-height:1.4;color:var(--tx)}
.ifc .cd .mo{display:grid;grid-template-rows:1fr}
.ifc .cd .mo>div{min-height:0;overflow:hidden}
.ifc .cd .mo p{margin-top:10px;font-size:.94rem;line-height:1.5;color:rgba(255,255,255,.9)}.ifc .cd .mo .pf{font-weight:600;color:#fff}
.ifc .cd .go{display:inline-flex;align-items:center;min-height:44px;margin-top:4px;font-weight:700;text-decoration:underline;text-decoration-color:var(--pk);text-decoration-thickness:2px;text-underline-offset:6px}
.ifc .cd .go:after{content:"";position:absolute;inset:-400px;z-index:1}
.ifc .cd .go:focus-visible{outline:0}.ifc .cd:has(.go:focus-visible){outline:3px solid #fff;outline-offset:4px}
@media(hover:hover) and (min-width:901px){
 .ifc .cd .mo{grid-template-rows:0fr;opacity:0;transition:grid-template-rows .6s cubic-bezier(.3,.9,.25,1),opacity .45s}
 .ifc .cd:hover .mo,.ifc .cd:focus-within .mo{grid-template-rows:1fr;opacity:1}
 .ifc .cd:hover .ph{transform:scale(1.05)}
 .ifc .grid:has(.cd:hover) .cd:not(:hover){opacity:.42}
}
.ifc .none{grid-column:1/-1;padding:clamp(28px,4vw,56px);align-self:start;max-width:640px}.ifc .none p{margin:0 0 22px;font-size:1.08rem}

/* ---- two ways in ---- */
.ifc .two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,1.8vw,28px);perspective:1500px;padding-bottom:clamp(110px,18vh,180px)}
.ifc .two .gl{padding:clamp(26px,3.6vw,56px);min-height:clamp(300px,48vh,460px);display:flex;flex-direction:column;align-items:flex-start;will-change:transform}
.ifc .two p{color:var(--soft);margin:18px 0 30px;max-width:44ch;font-size:1.06rem}.ifc .two .btn{margin-top:auto}

/* ---- profile page ---- */
.ifc .pro{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);column-gap:clamp(36px,6vw,110px);align-items:center;min-height:100vh;padding:116px var(--pad) 60px}
.ifc .pro .crumb{grid-column:1/-1;margin-bottom:26px}
.ifc .pic{position:relative;width:100%;max-width:min(100%,58vh);aspect-ratio:.8;justify-self:center;border-radius:36px;background:linear-gradient(140deg,rgba(255,255,255,.5),rgba(255,255,255,.1) 42%,color-mix(in srgb,var(--pu) 50%,transparent));box-shadow:0 60px 110px -50px var(--pu);will-change:transform}
.ifc .pic>div{position:absolute;inset:10px;border-radius:27px;overflow:hidden;background:#0d0518}
.ifc .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ifc .pic .clr{clip-path:circle(150% at 50% 38%);animation:ifc-open 2.2s cubic-bezier(.5,0,.1,1) both}
@keyframes ifc-open{0%{clip-path:circle(0 at 50% 38%)}45%{clip-path:circle(24% at 50% 38%)}100%{clip-path:circle(150% at 50% 38%)}}
.ifc .pro h1{font-size:clamp(2.1rem,min(5vw,10vh),5.2rem);overflow-wrap:anywhere}.ifc .pro h1 span{display:block}.ifc .pro h1 .s{font-size:.46em;letter-spacing:-.04em;line-height:1.25;margin-top:.5em;color:var(--tx)}
.ifc .pro .tx{color:rgba(255,255,255,.9);margin:26px 0 30px;max-width:58ch;font-size:clamp(1rem,1.15vw,1.12rem)}
.ifc .fx dl{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,5vw,80px)}
.ifc .fx dl>div{padding:22px 0;border-top:1px solid var(--line)}
.ifc .fx{padding:clamp(22px,3.6vw,52px)}
.ifc .fx dl>div:nth-child(-n+2){border-top:0}.ifc .fx dt{color:var(--tx);font-weight:600;margin-bottom:6px}.ifc .fx dd{font:300 clamp(1rem,1.45vw,1.3rem)/1.5 var(--disp);letter-spacing:-.03em}
.ifc .fx dd a{display:table;padding:4px 0;text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:rgba(255,255,255,.45);text-underline-offset:6px}
.ifc .gal{position:relative;z-index:1;padding:clamp(60px,10vh,110px) 0}
.ifc .gal h2{padding:0 var(--pad);margin-bottom:28px}
.ifc .gal ul{display:flex;gap:clamp(12px,1.6vw,24px);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);padding:0 var(--pad);scrollbar-width:none}.ifc .gal ul::-webkit-scrollbar{display:none}
.ifc .gal li{position:relative;flex:none;height:min(62vh,120vw);aspect-ratio:.76;scroll-snap-align:center;padding:8px;border-radius:30px;background:linear-gradient(140deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 42%,color-mix(in srgb,var(--pu) 42%,transparent))}.ifc .gal li:nth-child(3n+2){aspect-ratio:1.06}
.ifc .gal img{width:100%;height:100%;object-fit:cover;border-radius:23px}
.ifc .gal.pinned{padding:0}.ifc .gal.pinned .gs{position:sticky;top:0;height:100vh;overflow:clip;display:flex;flex-direction:column;justify-content:center;padding-top:70px}.ifc .gal.pinned ul{overflow:visible;width:max-content;will-change:transform}
.ifc .end{padding-top:60px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.ifc .bk{display:inline-flex;align-items:center;min-height:48px;font-weight:700;text-decoration:underline;text-decoration-color:var(--pk);text-decoration-thickness:2px;text-underline-offset:6px}
.ifc .lost{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:24px}

/* ---- tablets and phones ---- */
@media(max-width:1100px){.ifc .rail{width:auto}}
@media(max-width:900px){
 .ifc .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .ifc .rail{top:78px;margin-inline:calc(var(--pad)*-1 + 10px);max-width:none;-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}
 .ifc .cd .pl{-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(140deg,rgba(255,255,255,.14),rgba(255,255,255,.02) 45%),rgba(12,4,22,.88);padding:15px 16px 9px}
 .ifc .cd{aspect-ratio:.64}
 .ifc .two .gl,.ifc .fx{-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}
}
@media(max-width:900px) and (max-aspect-ratio:13/10){
 .ifc .hero{height:calc(100svh + 62vh)}
 .ifc .wall{--h:23svh;top:calc(64px + 23svh)}
 .ifc .wl{perspective:760px;perspective-origin:50% 30%}
 .ifc .hero .crumb{left:20px;top:80px;text-shadow:0 1px 12px #000}.ifc .crumb ol{font-size:.84rem}
 .ifc .hero .veil{background:linear-gradient(0deg,#000 20%,rgba(0,0,0,.8) 48%,transparent 74%),linear-gradient(180deg,rgba(0,0,0,.7),transparent 24%)}
 .ifc .hero .ct{display:block;padding:0 14px 14px}
 .ifc .hero h1{font-size:clamp(1.8rem,min(9.6vw,6.6svh),4.6rem);margin:0 6px 14px;text-shadow:0 2px 24px rgba(0,0,0,.7)}
 .ifc .hero .ld{padding:16px 16px 14px;border-radius:26px;background:linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%),rgba(8,2,16,.7);-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -26px 50px -30px var(--pk)}
 .ifc .hero .ld p{font-size:clamp(.8rem,min(3.6vw,2.2svh),1.08rem);line-height:1.48;margin-bottom:13px;max-width:none}
 .ifc .hero .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ifc .hero .btn{min-height:50px;padding:7px 10px;font-size:clamp(.8rem,3.4vw,.95rem)}
 .ifc .pro{display:block;min-height:0;padding:84px 14px 20px}.ifc .pro .crumb{margin:0 6px 12px}
 .ifc .pic{max-width:none;aspect-ratio:auto;height:min(58svh,120vw);border-radius:32px}.ifc .pic>div{inset:8px;border-radius:25px}
 .ifc .pro .bd{position:relative;z-index:2;margin:-74px 8px 0;padding:22px 18px 18px;border-radius:26px;background:linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%),rgba(10,3,19,.8);-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -26px 50px -30px var(--pk)}
 .ifc .pro h1{font-size:clamp(1.8rem,8.6vw,3.6rem)}.ifc .pro .tx{margin:16px 0 20px}
}
@media(max-width:620px){
 .ifc .grid{grid-template-columns:1fr;gap:20px}.ifc .cd{aspect-ratio:auto;height:clamp(440px,min(84svh,140vw),600px)}
 .ifc .two{grid-template-columns:1fr}.ifc .two .gl{min-height:0}.ifc .two .btn,.ifc .pro .btn{width:100%}
 .ifc .fx dl{grid-template-columns:1fr}.ifc .fx dl>div{padding:15px 0}.ifc .fx dl>div:nth-child(2){border-top:1px solid var(--line)}
 .ifc .fxs{padding-inline:14px}
}
/* phone held sideways */
@media(max-height:520px) and (min-aspect-ratio:13/10){
 .ifc .wall{--h:40vh}.ifc .hero .crumb{top:74px}.ifc h1,.ifc .pro h1{font-size:1.9rem}.ifc .hero .ct{padding-bottom:14px;grid-template-columns:.8fr 1.2fr;column-gap:26px}
 .ifc .hero .ld p{font-size:.78rem;line-height:1.42;margin-bottom:10px}.ifc .hero .row{gap:8px;flex-wrap:nowrap}.ifc .hero .btn{min-height:42px;padding:6px 15px;font-size:.78rem}
 .ifc .cd{aspect-ratio:.8}.ifc .pro{padding-top:84px}.ifc .pic{max-width:none;height:74vh;aspect-ratio:.8;width:auto}.ifc .gal li{height:74vh}
}
@media(prefers-reduced-motion:reduce){.ifc *{transition-duration:.01s!important;animation:none!important}.ifc .fo{opacity:1;filter:none;transform:none}}
`;

const Page = ({ refs, schema, children }) => (
  <div className="ifc" ref={refs[0]} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
    <style>{CSS}</style>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className="bg"><canvas ref={refs[1]} aria-hidden="true" /></div>
    {children}
  </div>
);
const Crumb = ({ here }) => <nav className="crumb" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li>{here ? <><li><Link to="/creators">Creators</Link></li><li aria-current="page">{here}</li></> : <li aria-current="page">Creators</li>}</ol></nav>;

// One component for both addresses: /creators shows the roster, /creators/:slug shows one person.
export default function InfluservCreators() {
  const { slug } = useParams(), type = useNavigationType();
  useEffect(() => { if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" }); }, [slug]);
  if (!slug) return <Roster />;
  const p = PEOPLE.find((x) => x.slug === slug);
  return p ? <Profile key={slug} p={p} /> : <Lost />;
}

/* ================= /creators ================= */
const COLS = 16, TURN = 360 / COLS;
function Roster() {
  const root = useRef(null), cv = useRef(null), rail = useRef(null), grid = useRef(null), was = useRef(new Map());
  const [params, setParams] = useSearchParams(), want = params.get("type"), pick = FILTERS.some(([id]) => id === want) ? want : "all";
  const people = pick === "all" ? PEOPLE : PEOPLE.filter((p) => p.groups.includes(pick));
  useSeo({ title: SEO.title, description: SEO.description, path: "/creators", image: DOMAIN + "/og/creators.jpg" });

  useEffect(() => startPage(root.current, cv.current, (el, env) => {
    const q = (s) => el.querySelector(s), hero = q(".hero"), wall = q(".wall"), wl = q(".wl"), ct = q(".hero .ct"), crumb = q(".hero .crumb"), veil = q(".veil"), list = q(".grid"), two = [...el.querySelectorAll(".two .gl")];
    const tiles = [...wall.children].map((n, i) => ({ n, c: i % COLS, r: Math.floor(i / COLS), ice: n.querySelector(".ice"), v: -1, seen: null }));
    let R = 600, HH = 0, pos = 0, lx = 0, ly = 0, cards = [], Hs = 0;
    return {
      measure() {
        tiles[0].n.style.display = ""; tiles[0].seen = null; const w = tiles[0].n.offsetWidth, h = tiles[0].n.offsetHeight, gap = env.W > 900 ? 16 : 10; R = ((w + gap) * COLS) / 6.2832; HH = h + gap; Hs = hero.offsetHeight - env.H;
        tiles.forEach((t) => { t.n.style.transform = `rotateY(${-t.c * TURN}deg) translate3d(0,${(t.r - 0.5) * HH}px,${-R}px)`; });
        const left = [...new Set([...list.children].map((n) => n.offsetLeft))].sort((a, b) => a - b);
        cards = [...list.children].map((n) => ({ n, col: left.indexOf(n.offsetLeft), of: left.length, ice: n.querySelector(".ice"), v: -1 }));
      },
      frame(k, s, fresh) {
        const { ptr, calm, lite, H } = env, top = hero.getBoundingClientRect(), to = cl(-top.top / Math.max(1, Hs)); pos = fresh || calm ? to : mix(pos, to, k);
        if (top.bottom > 0) {
          // walk towards the wall: it opens up and passes you on both sides
          const p = sm(pos), spin = s * 2.6 + 11.25 + pos * 26; // degrees
          wall.style.transform = `translateZ(${(R + p * (lite ? 380 : 620)).toFixed(1)}px) rotateX(${(ptr.sy * 2.5).toFixed(2)}deg) rotateY(${(spin + ptr.sx * 5).toFixed(3)}deg)`;
          wl.style.opacity = 1 - sm(cl((pos - 0.52) * 2.1)); wl.style.visibility = pos > 0.995 ? "hidden" : "visible";
          const o = 1 - sm(cl(pos * 2.6)); ct.style.opacity = crumb.style.opacity = o; ct.style.visibility = crumb.style.visibility = o > 0.003 ? "visible" : "hidden"; ct.style.transform = `translateY(${-pos * 90}px)`; veil.style.opacity = 1 - 0.75 * sm(cl(pos * 1.6));
          // the light: follows your mouse, or wanders by itself
          const mine = performance.now() - ptr.on < 2600 && ptr.on; lx = mix(lx, mine ? ptr.x * 46 : 30 * Math.sin(s * 0.42), calm ? 1 : k * 0.35); ly = mix(ly, mine ? cl((ptr.y + 0.55) * 1.6) : 0.5 + 0.5 * Math.sin(s * 0.63 + 1), calm ? 1 : k * 0.35);
          tiles.forEach((t) => {
            const a = ((((spin - t.c * TURN) % 360) + 540) % 360) - 180, near = Math.abs(a) < 74, d = (a + lx) / 17, e = t.r - ly; // a: where this face is, in degrees from the middle
            if (near !== t.seen) { t.seen = near; t.n.style.display = near ? "" : "none"; }
            if (!near) return; const v = cl(Math.max(Math.exp(-d * d - e * e * 1.7) * 1.25, pos * 1.8)); if (Math.abs(v - t.v) > 0.008) { t.v = v; t.ice.style.opacity = (1 - v).toFixed(3); }
          });
        }
        if (top.bottom < H * 1.4) {
          const g = list.getBoundingClientRect();
          if (g.bottom > -100) cards.forEach((c) => {
            const b = c.n.getBoundingClientRect(); if (b.bottom < -200 || b.top > H + 260) return;
            if (!calm && env.W > 900) c.n.style.transform = `translateY(${([0, 1, 0.35][c.col] * cl((b.top + b.height / 2 - H / 2) / H, -1, 1) * 46).toFixed(1)}px)`; // columns drift at their own pace
            const v = calm ? 1 : sm(cl((H * 1.0 - b.top) / (H * 0.46))); if (Math.abs(v - c.v) > 0.006) { c.v = v; c.ice.style.opacity = (1 - v).toFixed(3); c.ice.style.visibility = v > 0.995 ? "hidden" : "visible"; }
          });
          const b = two[0].parentNode.getBoundingClientRect(); // the two doors swing shut towards each other
          if (b.top < H * 1.1 && b.bottom > 0) two.forEach((n, i) => { const row = env.W > 620, y = row ? b.top : n.parentNode.offsetTop && b.top + n.offsetTop - two[0].offsetTop, o = calm ? 1 : sm(cl((H * 1.02 - y) / (H * 0.62))), d = i ? -1 : 1; n.style.transformOrigin = row ? (i ? "100% 50%" : "0% 50%") : "50% 0%"; n.style.transform = o === 1 ? "none" : row ? `rotateY(${(d * (1 - o) * 42).toFixed(2)}deg)` : `translateY(${((1 - o) * 60).toFixed(1)}px) rotateX(${(-(1 - o) * 16).toFixed(2)}deg)`; n.style.opacity = 0.15 + 0.85 * o; });
        }
      },
    };
  }), []);

  // the bright pill slides to the chosen filter
  useLayoutEffect(() => {
    const r = rail.current; if (!r) return;
    const set = () => { const b = r.querySelector('[aria-pressed="true"]'), l = r.querySelector(".ln"); l.style.width = b.offsetWidth + "px"; l.style.transform = `translateX(${b.offsetLeft}px)`; return b; };
    const b = set(); r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    if (document.fonts) document.fonts.ready.then(() => r.isConnected && set()); addEventListener("resize", set); return () => removeEventListener("resize", set);
  }, [pick]);
  // cards glide to their new places when the filter changes
  useLayoutEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, old = was.current, now = new Map(), started = old.size > 0;
    [...grid.current.children].forEach((n) => {
      const id = n.dataset.id; if (!id) return; const at = [n.offsetLeft, n.offsetTop], from = old.get(id), c = n.firstElementChild; now.set(id, at);
      if (calm || !started || !c.animate) return;
      if (from && (from[0] !== at[0] || from[1] !== at[1])) c.animate([{ transform: `translate(${from[0] - at[0]}px,${cl(from[1] - at[1], -innerHeight, innerHeight)}px)` }, { transform: "none" }], { duration: 850, easing: "cubic-bezier(.3,.9,.25,1)" });
      else if (!from) c.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 800, easing: "cubic-bezier(.3,.9,.25,1)" });
    });
    was.current = now; root.current.dispatchEvent(new Event("ifc-fit"));
  }, [pick]);
  const choose = (id) => {
    const next = new URLSearchParams(params); if (id === "all") next.delete("type"); else next.set("type", id);
    root.current.dispatchEvent(new Event("ifc-halt"));
    const y = grid.current.getBoundingClientRect().top - rail.current.parentNode.offsetHeight - 120; if (y < -40) window.scrollTo({ top: scrollY + y, behavior: "instant" }); // back to the first row of the new list
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <Page refs={[root, cv]} schema={LIST_SCHEMA}>
      <header className="pin hero" data-k="5" data-g="0.7">
        <div className="st">
          <div className="wl"><ul className="wall" aria-hidden="true">{Array.from({ length: COLS * 2 }, (_, i) => { const n = i < COLS ? i : i * 5 + 3, f = FACES ? FACES[n % FACES.length] : U(IMGS[n % IMGS.length], 360); return <li key={i}><img src={f} alt="" width="260" height="350" decoding="async" /><div className="ice"><img src={face(f)} alt="" /></div></li>; })}</ul></div>
          <div className="veil" />
          <Crumb />
          <div className="ct">
            <h1>Our Models and Influencers</h1>
            <div className="ld">
              <p>Meet the models, actors, influencers and artists represented by Influserv Talents and booked through Talent Management. Our roster brings together Kerala models and creators with audiences across India, in fashion, beauty, lifestyle, food, tech, comedy and more. Browse by category, open a profile, and request the talent you want for your next campaign, shoot or event.</p>
              <div className="row"><Link className="btn" to="/contact?type=booking">Request talent</Link><Link className="btn o" to="/talent">Want to join the roster?</Link></div>
            </div>
          </div>
        </div>
      </header>

      <section className="sec ros" data-k="3" data-g="0.5">
        <h2 className="fo">Browse by category</h2>
        {PEOPLE.length > 0 && (
          <div className="gl rail" role="group" aria-label="Filter by category"><div className="sc" ref={rail}><i className="ln" />{[["all", "All"], ...FILTERS].map(([id, n]) => <button type="button" key={id} aria-pressed={pick === id} onClick={() => choose(id)}>{n}</button>)}</div></div>
        )}
        <ul className="grid" ref={grid} style={PEOPLE.length ? undefined : { marginTop: 40 }}>
          {PEOPLE.length > 0 ? people.map((p) => (
            <li key={p.slug} data-id={p.slug}><article className="cd"><div className="w">
              <img className="ph" src={p.photo} alt={`${p.name}, ${p.category}, Influserv Collective`} width="600" height="790" loading="lazy" />
              <div className="ice"><img src={face(p.photo)} alt="" loading="lazy" /></div>
              <div className="pl">
                <h3>{p.name}</h3><p className="k">{p.category}{p.city && <><br />{p.city}</>}</p>
                <div className="mo"><div>{p.platforms?.length > 0 && <p className="pf">{p.platforms.map(([n, c]) => `${n} ${c}`).join(" · ")}</p>}{p.bio && <p>{p.bio}</p>}<Link className="go" to={"/creators/" + p.slug}>View {first(p)}'s profile</Link></div></div>
              </div>
            </div></article></li>
          )) : FILTERS.map(([id, n], i) => (
            <li key={id} data-id={id}><article className="cd"><div className="w">
              <img className="ph" src={U(IMGS[i], 900)} alt="" width="600" height="790" loading="lazy" />
              <div className="ice"><img src={U(IMGS[i], 32)} alt="" loading="lazy" /></div>
              <div className="pl"><h3>{n}</h3><Link className="go" to="/contact?type=booking">Request {ASK[id] || low(n)}</Link></div>
            </div></article></li>
          ))}
          {PEOPLE.length > 0 && people.length === 0 && <li className="gl none"><p>Nobody is listed in this category yet. Tell our casting team who you need.</p><Link className="btn" to="/contact?type=booking">Request talent</Link></li>}
        </ul>
      </section>

      <section className="sec two" data-k="0" data-g="0.9">
        <div className="gl"><h2>Request talent</h2><p>Talent Management books freelance and non-exclusive talent for single jobs. Share your brief and our casting team will send a shortlist.</p><Link className="btn" to="/contact?type=booking">Request talent</Link></div>
        <div className="gl"><h2>Want to join the roster?</h2><p>Influserv Talents is exclusive and long term: we manage your whole career.</p><Link className="btn" to="/talent">Join Influserv Talents</Link></div>
      </section>
    </Page>
  );
}

/* ================= /creators/:slug ================= */
function Profile({ p }) {
  const root = useRef(null), cv = useRef(null), title = `${p.name}, ${p.category}${p.city ? " in " + p.city : ""}`, url = "/creators/" + p.slug;
  const line = `${p.name} is ${an(p.category)}${p.city ? " based in " + p.city : ""}, ${p.via === "management" ? "available through Talent Management" : "represented by Influserv Talents"}.`;
  const words = [p.bio && `${title}. ${p.bio}`, line].filter(Boolean).join(" "), description = words.length > 155 ? words.slice(0, 152).replace(/\s\S*$/, "") + "..." : words;
  useSeo({ title: title + " | Influserv", description, path: url, image: full(p.photo) });
  const schema = [ORG, crumbs([p.name, url]), { "@context": ctx, "@type": "Person", name: p.name, jobTitle: p.category, image: full(p.photo), description: p.bio || line, url: DOMAIN + url, ...(p.platforms?.some((x) => x[2]) ? { sameAs: p.platforms.map((x) => x[2]).filter(Boolean) } : {}) }];

  useEffect(() => startPage(root.current, cv.current, (el, env) => {
    const pic = el.querySelector(".pic"), gal = el.querySelector(".gal"), ul = gal && gal.querySelector("ul"); let far = 0, pos = 0;
    return {
      measure() { // computers: the gallery moves sideways while you scroll down. Phones: swipe it.
        if (!gal) return; const pin = env.W > 900 && env.H > 560 && !env.lite && !env.calm; gal.classList.toggle("pinned", pin); far = pin ? Math.max(0, ul.offsetWidth - env.W) : 0; gal.style.height = pin ? env.H + far + "px" : ""; if (!pin) ul.style.transform = "";
      },
      frame(k, s, fresh) {
        const { ptr, lite, calm } = env; if (!lite && !calm) pic.style.transform = `perspective(1200px) rotateY(${(ptr.sx * 9).toFixed(2)}deg) rotateX(${(-ptr.sy * 7).toFixed(2)}deg)`;
        if (far) { const to = cl(-gal.getBoundingClientRect().top, 0, far); pos = fresh ? to : mix(pos, to, k); ul.style.transform = `translate3d(${-pos.toFixed(1)}px,0,0)`; }
      },
    };
  }), []);

  const facts = [["Niches", p.niches], ["Platforms", p.platforms?.map(([n, c, u]) => { const t = `${n} ${c}`; return u ? <a key={n} href={u} target="_blank" rel="noopener noreferrer">{t}</a> : <span key={n}>{t} </span>; }), 1], ["Available for", p.available], ["Languages", p.languages]].filter((f) => f[1]?.length);
  return (
    <Page refs={[root, cv]} schema={schema}>
      <header className="pin pro" data-k="5" data-g="0.9">
        <Crumb here={p.name} />
        <div className="pic"><div><img src={face(p.photo)} alt="" /><div className="ice" /><img className="clr" src={p.photo} alt={`${p.name}, ${p.category}, Influserv Collective`} width="800" height="1000" fetchPriority="high" /></div></div>
        <div className="bd">
          <h1><span>{p.name}, </span><span className="s">{low(p.category)}{p.city && " in " + p.city}</span></h1>
          <p className="tx">{line} {p.about} {p.brands?.length > 0 && `${first(p)} has worked with ${list(p.brands)}${p.work ? " on " + p.work : ""}.`}</p>
          <div className="row"><Link className="btn" to={`/contact?type=booking&talent=${p.slug}`}>Book {first(p)}</Link></div>
        </div>
      </header>
      {facts.length > 0 && <section className="sec fxs" data-k="3" data-g="0.5" aria-label={"About " + p.name}><div className="gl fx"><dl>{facts.map(([n, v, raw]) => <div key={n}><dt>{n}</dt><dd>{raw ? v : v.join(", ")}</dd></div>)}</dl></div></section>}
      {p.gallery?.length > 0 && <section className="gal" data-k="0" data-g="0.8"><div className="gs"><h2>Gallery</h2><ul tabIndex={0} aria-label={`Photos of ${p.name}`}>{p.gallery.map((g, i) => <li key={g}><img src={g} alt={`${p.name}, ${p.category}, Influserv Collective, photo ${i + 1}`} width="600" height="790" loading="lazy" draggable="false" /></li>)}</ul></div></section>}
      <section className="sec end" data-k="2" data-g="0.8"><Link className="btn" to={`/contact?type=booking&talent=${p.slug}`}>Book {first(p)}</Link><Link className="bk" to="/creators">Back to all models & influencers</Link></section>
    </Page>
  );
}

// an address with no person behind it
function Lost() {
  const root = useRef(null), cv = useRef(null);
  useSeo({ title: "Profile not found | Influserv", description: "This profile is not on the Influserv Collective roster.", path: "/creators", image: DOMAIN + "/og/creators.jpg", hidden: true });
  useEffect(() => startPage(root.current, cv.current, () => ({ measure() {}, frame() {} })), []);
  return <Page refs={[root, cv]} schema={[ORG]}><section className="sec lost" data-k="6" data-g="0.9" data-x="0.56"><h1>Profile not found</h1><p className="sub" style={{ margin: 0 }}>This person is not on our roster, or the address has changed.</p><Link className="btn" to="/creators">See all our models & influencers</Link></section></Page>;
}