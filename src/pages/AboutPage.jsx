import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* Influserv ABOUT PAGE (/about): five scattered panes of glass come together as one picture. Content only, your header and footer stay separate.
   All text, headings, title, description and schema follow the SEO & Content document of 11 Dec 2026, section 8 (About).
   No extra libraries. All styles start with .ifa, so they cannot change your other pages. */
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // glass colours; btn1 and btn2 are the buttons
// SPEED. Smaller numbers = slower and softer.
const SCROLL = { wheel: 0.75, glide: 4.2, follow: 4.6, touch: 9 }; // mouse wheel, how softly it stops, how softly the glass follows (computer, phone)


/* ---------------- FILL THESE IN. Anything left empty is simply not shown, so nothing unfinished goes live. ---------------- */
const COMPANY = {
  founded: "", // [CONFIRM] year, for example "2021"
  founder: "", // [CONFIRM] founder name(s). With the year, it completes the first line of "Our story"
  address: "", // [CONFIRM] street address and PIN, without "Kochi, Kerala". Must match your Google Business Profile
  email: "talent@influservcollective.com", // from your footer
  phone: "+91 70250 83904", // [CONFIRM] your WhatsApp number from the footer
};
// [CONFIRM] 2 to 4 people. The Leadership section appears by itself when you add them, like this:
// { name: "Full Name", role: "Founder", bio: "Two lines about them.", photo: "/img/full-name.webp", linkedin: "https://www.linkedin.com/in/..." },
const LEADERS = [];
const NAMED_BRANDS = []; // [CONFIRM] 4 to 6 brand names you may mention in the sentence, for example ["Joyalukkas", "Safari"]
const SOCIAL_URLS = ["https://www.instagram.com/influservcollective/"]; // [CONFIRM] add Facebook, YouTube, LinkedIn
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash

// [CONFIRM] Sample photos. Replace with your own WebP files (Step 8 of the document).
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const TEAM = "1522202176988-66273c2fd55f"; // the one picture made by the five panes: best is a wide photo of your own team
const CLEAR = "1517841905240-472988babdf9"; // the photo that clears at "No false promises"

// [CONFIRM] Read this once: it is the story suggested in the document.
const STORY = [
  (COMPANY.founded && COMPANY.founder ? `Influserv began in ${COMPANY.founded} when ${COMPANY.founder} saw that talent in Kerala was scattered: ` : "Talent in Kerala was scattered: ") + "models, creators and artists had skill but no clear path to brands, and brands had no single partner to find, train and promote them.",
  "Influserv Social came first, as a news and content channel. The other divisions followed, so a creator could train, be represented, get booked and be seen, all with one team.",
];
const DIVISIONS = [
  ["Influserv Social", "Influencer marketing and digital media.", "1516321497487-e288fb19713f", "Explore influencer marketing", "/social"],
  ["Influserv Talents", "Exclusive, long-term management for models, actors, creators and artists.", "1524504388940-b1c1722653e1", "Explore artist management", "/talent"],
  ["Talent Management", "Casting and bookings for brands, agencies and productions.", "1529626455594-4ff0802cfb7e", "Explore casting", "/talent-management"],
  ["Talent Academy", "Modelling, grooming, pageant and acting classes.", "1534528741775-53994a69daeb", "Explore the academy", "/academy"],
  ["Influserv Experiences", "Fashion shows, ad films, brand events and photoshoots.", "1540575467063-178a50c2df87", "Explore events", "/experiences"],
];
const BELIEFS = [
  ["Talent deserves a path.", "Training, representation and visibility should connect, not sit with separate companies."],
  ["Brands deserve results they can measure.", "Every campaign ends with a clear report."],
  ["No false promises.", "Our academy builds skills and portfolios. It never guarantees work."],
];
const PATH = "M70 350C170 350 150 224 262 224S350 92 448 92";
const L = "/videos/logos/";
const BRANDS = [
  ["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"],
  ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"],
  ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"],
  ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"],
  ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"],
].map(([n, f]) => [n, encodeURI(L + f)]);

// ---------- SEO (section 8 of the document) ----------
const URL_ = DOMAIN + "/about";
const SEO = {
  title: "About Influserv Collective | Talent Agency in Kerala",
  description: "Influserv Collective is a Kerala-based talent, media and events company with five divisions, from training new talent to running brand campaigns.",
};
// AboutPage, Organization, Person (each leader) and BreadcrumbList schema. It is printed inside the page, so it is in the HTML when you pre-render.
const ctx = "https://schema.org", id = DOMAIN + "/#org";
const SCHEMA = [
  { "@context": ctx, "@type": "AboutPage", name: SEO.title, description: SEO.description, url: URL_, inLanguage: "en-IN", mainEntity: { "@id": id } },
  { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], sameAs: SOCIAL_URLS, ...(COMPANY.founded ? { foundingDate: COMPANY.founded } : {}) },
  ...LEADERS.map((p) => ({ "@context": ctx, "@type": "Person", name: p.name, jobTitle: p.role, description: p.bio, image: p.photo.startsWith("http") ? p.photo : DOMAIN + p.photo, worksFor: { "@id": id }, ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) })),
  { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "About", item: URL_ }] },
];
// Page title, description, canonical and share tags. When src/seo.ts and <Seo path="/about" /> (Step 3) are in place, delete this function and its call.
function useSeo() {
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    document.title = SEO.title;
    const put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    put('meta[name="description"]', "meta", { name: "description", content: SEO.description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: URL_ });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", SEO.title], ["og:description", SEO.description], ["og:url", URL_], ["og:image", DOMAIN + "/og/about.jpg"], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
  }, []);
}

// ---------- The ribbon: fine pink and purple threads that change shape from section to section ----------
// Shapes: 0 silk wave, 1 tunnel, 2 ring, 3 curtain, 4 twist, 5 low wave, 6 halo.
// A section picks one with data-k, its brightness with data-g and its sideways position with data-x. The first scene uses RIB below.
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
const RIB = [[0, 0.95, 0], [4, 1, -0.28], [5, 0.9, 0], [5, 0.9, 0], [5, 0.9, 0], [5, 0.9, 0], [5, 0.9, 0], [5, 0.7, 0]]; // one per stop of the first scene

const CSS = `
/* Fonts: your own copy in public/fonts/ is used first. If it is not there yet, the same font comes from a CDN. */
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.ifa{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.ifa) *{box-sizing:border-box;margin:0;padding:0}
:where(.ifa) a{color:inherit;text-decoration:none}
:where(.ifa) ul,:where(.ifa) ol{list-style:none}
:where(.ifa) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.ifa) img{display:block;max-width:none}
.ifa :focus-visible{outline:3px solid #fff;outline-offset:4px}
.ifa h2,.ifa h3,.ifa .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.ifa h2{font-size:clamp(1.75rem,3.7vw,3.5rem)}
.ifa h3{font-size:clamp(1.45rem,2.5vw,2.4rem)}
.ifa .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.ifa .sec{position:relative;z-index:1;padding:clamp(90px,14vh,160px) var(--pad)}
.ifa .pin{position:relative;z-index:1}
.ifa .st{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
.ifa .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* the ribbon canvas stays behind everything and ends with this page, so it never covers your footer */
.ifa .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.ifa .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}

/* glass */
.ifa .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.ifa .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.ifa .gl:hover:after{opacity:1}}

.ifa .btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 30px;border-radius:99px;color:#fff;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;
 background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s,box-shadow .3s}
.ifa .btn:before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transition:left .7s;pointer-events:none}
@media(hover:hover){.ifa .btn:hover{filter:brightness(1.18)}.ifa .btn:hover:before{left:120%}}
.ifa .btn.o{background:linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2)}

/* section headings come into focus once */
.ifa .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity 1.2s,filter 1.4s,transform 1.5s cubic-bezier(.16,.8,.2,1)}
.ifa .fo.in{opacity:1;filter:none;transform:none}


.ifa p{text-wrap:pretty}
.ifa .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

/* ---- scene 1: five panes of one photo. Scattered at first, then one picture ---- */
.ifa .jn{height:calc(100vh + 7*92vh);height:calc(100svh + 7*92vh)}
.ifa .jn .st{perspective:1500px}
.ifa .sh{position:absolute;left:50%;top:50%;z-index:2;width:200px;height:400px;display:block;background:linear-gradient(140deg,rgba(255,255,255,.5),rgba(255,255,255,.12) 42%,color-mix(in srgb,var(--pu) 45%,transparent));border-radius:var(--ro,26px);will-change:transform,width,height;box-shadow:0 40px 80px -30px #000}
.ifa .sh .w{position:absolute;inset:var(--fr,6px);border-radius:var(--ri,20px);overflow:hidden;background:#0d0518;isolation:isolate}
.ifa .sh .im{position:absolute;left:0;top:0;max-width:none;object-fit:cover;will-change:transform}
.ifa .sh .own,.ifa .sh .fz{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ifa .sh .fz{inset:-12%;width:124%;height:124%;filter:blur(10px) brightness(.85)}
.ifa .sh .tint{position:absolute;inset:0;background:linear-gradient(150deg,rgba(255,255,255,.34),transparent 45%,color-mix(in srgb,var(--pk) 45%,transparent)),color-mix(in srgb,var(--pu) 30%,transparent)}
.ifa .sh .sd{position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,1,12,.94),rgba(6,1,12,.72) 34%,transparent 78%)}
.ifa .sh .tx{position:absolute;left:clamp(9px,1.15vw,22px);bottom:clamp(14px,1.6vw,24px);width:var(--tw,300px)}
.ifa .sh h3{font-size:clamp(.68rem,1.12vw,1.16rem);line-height:1.25;transform-origin:0 100%;will-change:transform}
.ifa .sh .d{padding-top:14px}
.ifa .sh .d p{font-size:clamp(.9rem,1.05vw,1.06rem);line-height:1.5;color:rgba(255,255,255,.88)}
.ifa .sh .d a{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:700;font-size:.95rem;text-decoration:underline;text-decoration-color:var(--pk);text-decoration-thickness:2px;text-underline-offset:6px}
@media(hover:hover){.ifa .sh .d a:hover{text-decoration-color:#fff}}

.ifa .hero,.ifa .sty,.ifa .five{position:absolute;inset:0;z-index:3;pointer-events:none;will-change:transform,opacity}
.ifa .hero>*,.ifa .sty>*{pointer-events:auto}
.ifa .hero{padding:104px var(--pad) clamp(28px,6vh,60px);display:flex;flex-direction:column;justify-content:space-between}
.ifa .crumb ol{display:flex;gap:10px;font-size:.92rem;font-weight:600}.ifa .crumb li+li:before{content:"›";margin-right:10px;opacity:.6}.ifa .crumb a{text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(255,255,255,.4)}
.ifa h1{font:300 clamp(2.5rem,min(6.3vw,12vh),6.6rem)/1.04 var(--disp);letter-spacing:-.055em;margin:auto 0}.ifa h1 span{display:block}
.ifa .hero .ld{max-width:62ch;color:rgba(255,255,255,.9);font-size:clamp(.95rem,1.1vw,1.08rem)}
.ifa .sty{display:flex;align-items:center;justify-content:flex-end;padding:90px var(--pad) 30px}
.ifa .sty .bx{width:min(46vw,640px)}
.ifa .sty .bx p:nth-of-type(1){font:300 clamp(1.1rem,1.72vw,1.7rem)/1.5 var(--disp);letter-spacing:-.03em;margin:22px 0 20px}
.ifa .sty .bx p:nth-of-type(2){color:var(--soft);font-size:clamp(.95rem,1.1vw,1.08rem)}
.ifa .sty h2,.ifa .five h2{font-size:clamp(1.6rem,3vw,2.9rem)}
.ifa .five{padding:calc(var(--h2t,104px)) var(--pad) 0;text-align:center}

/* ---- scene 2: what we believe. One glass plate, three pictures drawn by your scroll ---- */
.ifa .bel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:clamp(40px,7vw,120px)}
.ifa .bel>h2{grid-column:1/-1}
.ifa .fg{position:sticky;top:calc(50vh - min(19vw,36vh) + 24px);height:min(38vw,72vh);overflow:hidden;align-self:start;margin-top:8vh}
.ifa .fg>div{position:absolute;inset:0;display:grid;place-items:center;opacity:0}
.ifa .fg>div:first-child{opacity:1}
.ifa .fg svg{position:absolute;left:6%;top:6%;width:88%;height:88%}
.ifa .fg text{font:600 17px 'Plus Jakarta Sans',sans-serif;fill:#fff}
.ifa .fg .ph{position:absolute;inset:12px;border-radius:18px;overflow:hidden}
.ifa .fg .ph .fz{position:absolute;inset:0;clip-path:inset(0 0 0 calc(var(--p,0)*100%))}.ifa .fg .ph .fz img{position:absolute;inset:-8%;width:116%;height:116%;object-fit:cover;filter:blur(12px)}
.ifa .fg .ph .fz i{position:absolute;inset:0;background:linear-gradient(140deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 45%,color-mix(in srgb,var(--pk) 45%,transparent)),color-mix(in srgb,var(--pu) 30%,transparent)}
.ifa .fg .ph .ed{position:absolute;top:0;bottom:0;left:0;width:100%;transform:translateX(calc(var(--p,0)*100%));border-left:2px solid rgba(255,255,255,.85)}
.ifa .tl article{min-height:78vh;display:flex;flex-direction:column;justify-content:center}
.ifa .tl h3{font-size:clamp(1.6rem,3.1vw,3rem)}
.ifa .tl p{max-width:44ch;margin-top:18px;color:var(--soft);font-size:clamp(1rem,1.2vw,1.16rem)}

/* ---- leadership (shown when LEADERS is filled in) ---- */
.ifa .ldr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:18px;margin-top:48px}
.ifa .ldr li{padding:10px 10px 22px;max-width:420px}.ifa .ldr img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:19px}
.ifa .ldr h3{font-size:1.25rem;margin:20px 12px 0}.ifa .ldr p{margin:6px 12px 0;color:var(--soft);font-size:.95rem}.ifa .ldr .r{color:var(--tx);font-weight:600}.ifa .ldr a{display:inline-block;margin:10px 12px 0;padding:8px 0;font-weight:700;text-decoration:underline;text-underline-offset:5px}

/* ---- brands: two glass drums turning opposite ways ---- */
.ifa .brd{text-align:center;overflow:clip}
.ifa .brd .sub{margin-inline:auto}
.ifa .drum{--t:clamp(116px,15.5vw,250px);--r:calc(var(--t)*3.62);height:calc(var(--t)*1.62);margin-top:clamp(40px,7vh,70px);perspective:calc(var(--t)*8.5);-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.ifa .drum ul{position:relative;height:calc(var(--t)*.58);margin-bottom:calc(var(--t)*.2);transform-style:preserve-3d;animation:ifa-turn 64s linear infinite;will-change:transform}
.ifa .drum ul+ul{animation-direction:reverse;animation-duration:78s}
.ifa .drum li{position:absolute;left:50%;top:0;width:var(--t);height:100%;margin-left:calc(var(--t)/-2);padding:calc(var(--t)*.085);display:grid;place-items:center;border-radius:calc(var(--t)*.13);background:#fff;color:#000;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(calc(var(--i)*20deg)) translateZ(var(--r))}
.ifa .drum img{max-width:100%;max-height:100%;width:auto;height:auto;min-height:0;object-fit:contain}.ifa .drum span{display:none;font-weight:700;line-height:1.2;font-size:calc(var(--t)*.1)}
.ifa .drum.off ul{animation-play-state:paused}
@keyframes ifa-turn{from{transform:translateZ(calc(var(--r)*-1)) rotateY(0)}to{transform:translateZ(calc(var(--r)*-1)) rotateY(-360deg)}}

/* ---- company details: an engraved glass plate ---- */
.ifa .co{perspective:1400px;padding-bottom:clamp(110px,18vh,190px)}
.ifa .plate{max-width:1060px;margin-inline:auto;padding:clamp(26px,4.4vw,64px);will-change:transform}
.ifa .plate dl{margin-top:clamp(24px,4vh,44px)}
.ifa .plate dl>div{display:grid;grid-template-columns:minmax(130px,.42fr) 1fr;gap:6px 24px;align-items:baseline;padding:17px 0;border-top:1px solid var(--line)}
.ifa .plate dt{color:var(--tx);font-weight:600}
.ifa .plate dd{font:300 clamp(1rem,1.5vw,1.36rem)/1.45 var(--disp);letter-spacing:-.03em;overflow-wrap:anywhere}
.ifa .plate dd a+a{white-space:nowrap}.ifa .plate dd a{text-decoration:underline;text-decoration-color:rgba(255,255,255,.4);text-decoration-thickness:1px;text-underline-offset:6px}.ifa .plate dd:has(a){display:flex;flex-wrap:wrap;gap:6px 26px}
.ifa .plate .btn{margin-top:clamp(22px,4vh,40px)}

/* ---- phones and upright tablets ---- */
@media(max-width:900px) and (max-aspect-ratio:13/10){
 .ifa .jn{height:calc(100svh + 7*78vh)}
 .ifa .hero{padding:84px 16px 14px;justify-content:flex-start}
 .ifa .crumb{padding-inline:4px}.ifa .crumb ol{font-size:.84rem}
 .ifa h1{margin:10px 4px auto;font-size:clamp(2.1rem,min(11.4vw,7.6svh),5rem)}
 .ifa .hero .ld,.ifa .sty .bx{padding:18px 18px 20px;border-radius:26px;max-width:none;background:linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%),rgba(8,2,16,.66);-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12),inset 0 -26px 50px -30px var(--pk)}
 .ifa .hero .ld{font-size:clamp(.84rem,min(3.7vw,2.3svh),1.1rem);line-height:1.5}
 .ifa .sty{align-items:flex-end;padding:84px 16px 14px}.ifa .sty .bx{width:100%}
 .ifa .sty .bx p:nth-of-type(1){font-size:clamp(.9rem,min(4vw,2.5svh),1.4rem);line-height:1.46;margin:12px 0}
 .ifa .sty .bx p:nth-of-type(2){font-size:clamp(.84rem,min(3.7vw,2.3svh),1.1rem);line-height:1.5;padding-right:44px}
 .ifa .sty h2{font-size:clamp(1.4rem,6.4vw,2.6rem)}.ifa .five h2{font-size:clamp(1.3rem,5.9vw,2.6rem)}
 .ifa .five{padding-inline:16px}
 .ifa .sh .tx{left:16px;bottom:15px}.ifa .sh h3{font-size:clamp(.98rem,4.3vw,1.3rem)}.ifa .sh h3 br{display:none}
 .ifa .sh .d{padding-top:8px}.ifa .sh .d p{font-size:clamp(.86rem,3.7vw,1.1rem);line-height:1.42}.ifa .sh .d a{margin-top:0;font-size:.9rem}
 .ifa .sh .sd{background:linear-gradient(0deg,rgba(6,1,12,.94),rgba(6,1,12,.6) 60%,rgba(6,1,12,.1))}
}
@media(max-width:900px){
 .ifa .bel{display:block}
 .ifa .fg{top:82px;height:min(40svh,86vw);margin-top:30px;z-index:2;-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,rgba(138,63,252,.16)),#0d0518}
 .ifa .tl article{min-height:54svh;justify-content:flex-start;padding-top:34px}.ifa .tl article:last-child{min-height:44svh}.ifa .tl p{margin-top:12px}
 .ifa .tl h3{font-size:clamp(1.5rem,6.8vw,2.6rem)}
 .ifa .fg text{font-size:21px}
 .ifa .plate{-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}
}
@media(max-width:620px){.ifa .plate dl>div{grid-template-columns:1fr;padding:13px 0}.ifa .plate dd a+a{white-space:nowrap}.ifa .plate dd a{padding:5px 0}.ifa .plate .btn{width:100%}}
/* phone held sideways */
@media(max-height:520px) and (min-aspect-ratio:13/10){
 .ifa .hero{padding:80px var(--pad) 14px}.ifa h1{font-size:min(5.4vw,11.5vh)}.ifa .hero .ld{font-size:.8rem;line-height:1.45;max-width:58vw}.ifa .crumb ol{font-size:.8rem}
 .ifa .sty{padding:76px var(--pad) 10px}.ifa .sty .bx{width:56vw}.ifa .sty h2,.ifa .five h2{font-size:1.25rem}.ifa .sty .bx p:nth-of-type(1){font-size:.88rem;line-height:1.4;margin:8px 0}.ifa .sty .bx p:nth-of-type(2){font-size:.82rem;line-height:1.45}
 .ifa .sh .d{padding-top:6px}.ifa .sh .d p{font-size:.82rem;line-height:1.4}.ifa .sh .d a{min-height:36px;margin-top:0;font-size:.84rem}.ifa .sh h3{font-size:min(.68rem,1.22vw)}.ifa .sh:last-child .tx{bottom:50px}
 .ifa .bel{display:grid}.ifa .fg{top:82px;height:calc(100vh - 100px);margin-top:20px}.ifa .tl article{min-height:86vh;justify-content:center;padding-top:60px}.ifa .tl h3{font-size:1.5rem}.ifa .tl p{font-size:.92rem;margin-top:8px;padding-right:50px}
}
@media(prefers-reduced-motion:reduce){.ifa *{transition-duration:.01s!important;animation:none!important}.ifa .drum ul{transform:translateZ(calc(var(--r)*-1))}.ifa .fo{opacity:1;filter:none;transform:none}}
`;

export default function InfluservAbout() {
  const root = useRef(null), cv = useRef(null);
  const [more, setMore] = useState(false);
  useSeo();

  // the division photos load after the opening is on screen
  useEffect(() => {
    const go = () => setMore(true), t = setTimeout(go, 1800);
    addEventListener("scroll", go, { once: true, passive: true });
    return () => { clearTimeout(t); removeEventListener("scroll", go); };
  }, []);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (t) => t * t * t * (t * (6 * t - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
    const step = (v, rest) => { const f = Math.floor(v); return f + sm(cl((v - f - rest) / (1 - 2 * rest))); }; // moves, then rests at each stop
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.25 });
    qa(".fo").forEach((n) => io.observe(n));

    const draw = makeRibbon(cv.current), jn = q(".jn"), st = q(".jn .st"), hero = q(".hero"), sty = q(".sty"), five = q(".five"), fh = q(".five h2");
    const panes = qa(".sh").map((n) => ({ n, w: n.querySelector(".w"), im: n.querySelector(".im"), own: n.querySelector(".own"), ice: n.querySelector(".ice"), sd: n.querySelector(".sd"), h: n.querySelector("h3"), d: n.querySelector(".d"), dh: 0 }));
    const figs = qa(".fg>div"), arts = qa(".tl article"), fg = q(".fg"), plate = q(".plate"), later = qa("[data-k]").map((n) => ({ n, v: [+n.dataset.k, +n.dataset.g, +(n.dataset.x || 0)] }));
    const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
    let W = 0, H = 0, wide = true, lite = false, K = [], box = { w: 0, h: 0, y: 0 };

    /* Where every pane is at each stop: x, y (from the centre of the screen), width, height, tilt, turn, frame, corner, frost, and which part of the photo it shows.
       Stops: 0 opening, 1 our story, 2 to 6 the five divisions, 7 one picture. */
    const measure = () => {
      W = st.clientWidth; H = st.clientHeight; wide = W > 900 || W > H * 1.3; lite = W <= 900 || matchMedia("(pointer: coarse)").matches;
      const low = H < 520, nav = W > 999 ? 104 : low ? 76 : 84, pad = wide ? Math.max(20, Math.min(80, W * 0.05)) : 12;
      five.style.setProperty("--h2t", nav + "px");
      const top = nav + fh.offsetHeight + (low ? 10 : wide ? Math.min(34, H * 0.035) : 14), bw = Math.min(W - pad * 2, 1480), bh = H - top - (low ? 10 : wide ? Math.max(24, H * 0.05) : 14);
      box = { w: bw, h: bh, y: top + bh / 2 - H / 2 };
      const gap = wide ? 12 : 8, full = (wide ? bw : bh) - gap * 4, big = wide ? (low ? 0.46 : 0.42) : Math.max(0.42, Math.min(0.56, 196 / full)), thin = (1 - big) / 4;
      panes.forEach((p) => { p.im.style.width = bw + "px"; p.im.style.height = bh + "px"; p.n.style.setProperty("--tw", (wide ? full * big - (low ? 40 : 60) : bw - 46) + "px"); });
      panes.forEach((p) => { p.dh = p.d.offsetHeight; p.rest = wide ? p.dh : p.dh + 15 - (full * thin - 8 - p.h.offsetHeight) / 2; }); // phones: a closed pane keeps its name in the middle
      // the two scattered stops
      const loose = (i, c, f) => { const w = c[2], h = c[3]; return [c[0], c[1], w, h, c[4], c[5], f, 24, 1, cl((i + 0.5) / 5 * bw - w / 2, 0, bw - w), cl(bh * 0.36 - h / 2, 0, Math.max(0, bh - h))]; };
      let a, b;
      if (wide) {
        const s = Math.min(W / 1440, H / 800), w = 176 * s + 8, h = 348 * s;
        a = [[0.03, -0.25, w * 0.72, h * 0.72, -16, 22], [0.145, 0.02, w, h, 7, -18], [0.265, -0.17, w * 1.12, h * 1.12, -5, 14], [0.375, 0.17, w * 0.9, h * 0.9, 12, -20], [0.455, -0.2, w * 0.8, h * 0.8, -11, 24]];
        b = [[-0.45, 0.16, w * 1.05, h * 1.05, -21, 26], [-0.355, -0.22, w * 0.86, h * 0.86, 13, -22], [-0.245, 0.2, w * 0.95, h * 0.95, 24, 18], [-0.155, -0.14, w * 0.74, h * 0.74, -15, -26], [low ? -0.17 : -0.065, low ? 0.36 : 0.32, w * 0.6, h * 0.6, 34, 20]];
      } else {
        const h1 = q("h1").getBoundingClientRect().bottom - st.getBoundingClientRect().top, ld = q(".ld").getBoundingClientRect(), t1 = ld.top - st.getBoundingClientRect().top, bx = q(".bx").offsetHeight;
        const place = (t, b2, set) => { const m = (t + b2) / 2 - H / 2, r = b2 - t; return set.map(([x, y, k, z, ry]) => [x, (m + y * r) / H, Math.min(W * 0.27, r * 0.44) * k, Math.min(W * 0.46, r * 0.74) * k, z, ry]); };
        a = place(h1 - 4, t1 + 34, [[-0.36, 0.06, 0.92, -13, 18], [-0.17, -0.1, 1.06, 6, -14], [0.04, 0.1, 1.18, -4, 12], [0.23, -0.1, 1.02, 10, -18], [0.4, 0.1, 0.9, -8, 20]]);
        b = place(80, H - bx + 10, [[-0.4, 0.16, 1.05, -24, 24], [-0.2, -0.14, 0.9, 15, -20], [0.03, 0.2, 0.98, 26, 16], [0.22, -0.16, 0.84, -16, -24], [0.42, 0.14, 1, 20, 18]]);
      }
      K = panes.map((_, i) => {
        const at = (act) => { // a row of panes on a computer, a stack on a phone
          const size = (j) => (act < 0 ? full / 5 : full * (j === act ? big : thin)); let o = 0; for (let j = 0; j < i; j++) o += size(j) + gap; const s = size(i);
          return wide ? [(o + s / 2 - bw / 2) / W, box.y / H, s, bh, 0, 0, 5, 24, 0, o, 0] : [0, (box.y + o + s / 2 - bh / 2) / H, bw, s, 0, 0, 4, 20, 0, 0, o];
        };
        const part = (wide ? bw : bh) / 5, lap = i < 4 ? 1.5 : 0, one = wide ? [((i + 0.5) * part + lap / 2 - bw / 2) / W, box.y / H, part + lap, bh, 0, 0, 0, 0, 0, i * part, 0] : [0, (box.y + (i + 0.5) * part + lap / 2 - bh / 2) / H, bw, part + lap, 0, 0, 0, 0, 0, 0, i * part];
        return [loose(i, a[i], 6), loose(i, b[i], 6), at(0), at(1), at(2), at(3), at(4), one];
      });
    };

    const fade = (n, o) => { if (o < 0.003 && n.style.visibility === "hidden") return; n.style.opacity = o; n.style.visibility = o > 0.003 ? "visible" : "hidden"; if (!lite) n.style.filter = o < 0.995 ? `blur(${((1 - o) * 9).toFixed(2)}px)` : "none"; };
    const scene = (pos, s) => {
      const t = pos * 7.25, u = step(Math.min(t, 7), 0.13), a = Math.min(6, Math.floor(u)), f = u - a;
      fade(hero, 1 - sm(cl(u * 2.3))); hero.style.transform = `translateY(${-u * 60}px)`;
      const d1 = u - 1; fade(sty, 1 - sm(cl((Math.abs(d1) - 0.08) * 1.8))); sty.style.transform = `translateY(${-d1 * (wide ? 80 : 46)}px)`;
      fade(five, sm(cl((u - 1.45) * 2))); five.style.transform = `translateY(${(1 - sm(cl((u - 1.45) * 2))) * 30}px)`;
      const free = 1 - cl(u - 1), join = cl(u - 6);
      panes.forEach((p, i) => {
        // panes arrive one after the other when the picture comes together
        const g = a === 1 ? sm(cl(f * 1.5 - i * 0.12)) : f, A = K[i][a], B = K[i][a + 1], k = A.map((v, n) => mix(v, B[n], g)), act = sm(cl(1 - Math.abs(u - 2 - i) * (a === 1 ? 2 : 1))) * (a === 1 && i === 0 ? sm(cl((f - 0.6) * 2.5)) : 1), N = p.n.style;
        const fl = free * (wide ? 9 : 5), dx = Math.sin(s * 0.55 + i * 1.9) * fl * 0.6 + ptr.sx * free * (14 + i * 7), dy = Math.sin(s * 0.7 + i * 1.3) * fl + ptr.sy * free * (10 + i * 5);
        N.width = k[2].toFixed(2) + "px"; N.height = k[3].toFixed(2) + "px";
        N.transform = `translate(-50%,-50%) translate3d(${(k[0] * W + dx).toFixed(2)}px,${(k[1] * H + dy).toFixed(2)}px,0) rotate(${(k[4] + Math.sin(s * 0.5 + i) * free * 1.6).toFixed(2)}deg) rotateY(${k[5].toFixed(2)}deg)`;
        const R = 26 * join, first = i === 0, lastP = i === 4, c = k[7]; // joined: only the outer corners stay round
        const rad = join ? (wide ? [first ? Math.max(c, R) : c, lastP ? Math.max(c, R) : c, lastP ? Math.max(c, R) : c, first ? Math.max(c, R) : c] : [first ? Math.max(c, R) : c, first ? Math.max(c, R) : c, lastP ? Math.max(c, R) : c, lastP ? Math.max(c, R) : c]) : null;
        N.setProperty("--fr", k[6].toFixed(2) + "px"); N.setProperty("--ro", rad ? rad.map((v) => v.toFixed(1) + "px").join(" ") : c.toFixed(1) + "px"); N.setProperty("--ri", rad ? rad.map((v) => Math.max(0, v - k[6]).toFixed(1) + "px").join(" ") : Math.max(0, c - k[6]).toFixed(1) + "px");
        p.im.style.transform = `translate3d(${(-k[9] - k[6]).toFixed(2)}px,${(-k[10] - k[6]).toFixed(2)}px,0)`;
        p.ice.style.opacity = k[8] * 0.94; p.ice.style.visibility = k[8] > 0.01 ? "visible" : "hidden";
        p.own.style.opacity = act; p.own.style.visibility = act > 0.003 ? "visible" : "hidden"; N.boxShadow = join > 0.05 ? "none" : ""; N.background = p.w.style.background = join > 0.98 ? "none" : "";
        const name = cl((u - 1.6) * 3) * (1 - cl(join * 2.2));
        p.sd.style.opacity = name; p.h.style.opacity = name; p.h.style.transform = `translateY(${((1 - act) * p.rest).toFixed(2)}px) scale(${1 + act * (wide ? 0.5 : 0.16)})`;
        const o = sm(cl(act * 2 - 1)) * name; p.d.style.opacity = o; p.d.style.pointerEvents = o > 0.5 ? "" : "none"; p.d.style.transform = `translateY(${((1 - o) * 16).toFixed(1)}px)`;
        N.zIndex = act > 0.5 ? 4 : 2;
      });
      return [a, f];
    };

    let raf = 0, last = 0, dirty = true, ride = scrollY, pos = -1, leg = [0, 0], bp = -1, t0 = performance.now();
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const k = calm ? 1 : 1 - Math.exp(-dt * (lite ? SCROLL.touch : SCROLL.follow)), vh = innerHeight, page = el.getBoundingClientRect(), s = calm ? 0 : (now - t0) / 1000;
      if (page.bottom > 0 && page.top < vh && !document.hidden) {
        const fresh = dirty; if (dirty) { measure(); dirty = false; }
        if (!calm) { ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5; }
        const r = jn.getBoundingClientRect(), to = cl(-r.top / Math.max(1, r.height - H)), seen = r.bottom > 0;
        if (fresh || pos !== to || (seen && pos * 7.25 < 2.2)) { pos = pos < 0 || !seen || Math.abs(to - pos) < 0.00005 ? to : mix(pos, to, k); leg = scene(pos, s); }
        const below = r.bottom < vh * 1.5;
        if (below) {
          const fr = fg.getBoundingClientRect();
          if (fr.top < vh * 1.1 && fr.bottom > -80) {
            const mid = W > 900 || W > H * 1.3 ? vh * 0.56 : fr.bottom + (vh - fr.bottom) * 0.62, tops = arts.map((n) => n.getBoundingClientRect());
            // which belief is in view, and how far it has come. The glass plate follows it.
            let v = cl((mid - tops[0].top) / tops[0].height, -1, 0); tops.forEach((b, i) => { if (mid >= b.top) v = i + cl((mid - b.top) / b.height); }); bp = bp < -0.99 ? v : mix(bp, v, k);
            figs.forEach((n, i) => { const x = bp - i, o = sm(cl(i ? (x + 0.04) * 7 : 1)) * (i < 2 ? 1 - sm(cl((x - 0.82) * 7)) : 1); n.style.opacity = o; n.style.visibility = o > 0.003 ? "visible" : "hidden"; n.style.setProperty("--p", sm(cl((x - 0.02) / 0.5)).toFixed(4)); });
            const row = W > 900 || W > H * 1.3;
            arts.forEach((n, i) => { const b = tops[i], c = row ? 1 - Math.abs(b.top + b.height / 2 - vh / 2) / (vh * 0.62) : Math.min((b.top + 46 - fr.bottom) / 46, (vh - b.top) / (vh * 0.2)); n.style.opacity = (row ? 0.16 + 0.84 * sm(cl(c * 1.6)) : cl(c)).toFixed(3); });
          }
          const pb = plate.parentNode.getBoundingClientRect(); // the plate tips up towards you as it arrives
          if (pb.top < vh * 1.1 && pb.bottom > 0) { const o = sm(cl((vh * 1.02 - pb.top) / (vh * 0.75))); plate.style.transform = calm || o === 1 ? (lite ? "none" : `rotateY(${(ptr.sx * 4).toFixed(2)}deg) rotateX(${(-ptr.sy * 3).toFixed(2)}deg)`) : `translateY(${((1 - o) * 90).toFixed(1)}px) rotateX(${((1 - o) * (lite ? 14 : 26)).toFixed(2)}deg) scale(${(0.93 + 0.07 * o).toFixed(3)})`; plate.style.opacity = 0.1 + 0.9 * o; }
        }
        if (draw) {
          let a = RIB[leg[0]], b = RIB[leg[0] + 1], m = leg[1];
          if (below) later.forEach((l, n) => { const top = l.n.getBoundingClientRect().top; if (top < vh) { a = n ? later[n - 1].v : RIB[7]; b = l.v; m = cl(1 - top / vh); } });
          ride = mix(ride, scrollY, k);
          draw({ T: s + ride * 0.0022 + 4, K0: a[0], K1: b[0], M: m, G: mix(a[1], b[1], m) * (W > 900 ? 1 : 0.6), X: wide ? mix(a[2], b[2], m) : 0, x: ptr.sx, y: -ptr.sy });
        }
      }
      if (!calm) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    let lw = innerWidth, lh = innerHeight;
    const resize = () => { if (lite && innerWidth === lw && Math.abs(innerHeight - lh) < 130 && pos >= 0) return; lw = innerWidth; lh = innerHeight; dirty = true; wake(); }; // ignores the phone's address bar sliding away
    const move = (e) => {
      if (e.pointerType === "touch") return;
      ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1;
      const g = e.target.closest(".gl"); if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); } // light on the glass follows the cursor
    };
    const go = (i, behavior) => { halt(); scrollTo({ top: jn.getBoundingClientRect().top + scrollY + ((2 + i) / 7.25) * (jn.offsetHeight - H), behavior: calm ? "auto" : behavior }); };
    const click = (e) => { const n = e.target.closest(".sh"); if (n && !e.target.closest("a")) go(panes.findIndex((p) => p.n === n), "smooth"); };
    // the Tab key: moving to a link inside a pane opens that pane
    const focus = (e) => { const i = e.target.dataset.pane; if (i !== undefined && e.target.matches(":focus-visible")) go(+i, "auto"); };

    /* ---- softer mouse wheel (computers only), same as the home page ---- */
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
    const soft = !calm && matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (soft) { addEventListener("wheel", wheel, { passive: false }); addEventListener("pointerdown", halt); addEventListener("keydown", halt); }
    const drum = q(".drum"), bo = new IntersectionObserver(([e]) => drum.classList.toggle("off", !e.isIntersecting), { rootMargin: "100px" }); bo.observe(drum);

    wake();
    const on = [[window, "scroll", wake], [window, "resize", resize], [el, "pointermove", move], [el, "click", click], [el, "focusin", focus]];
    on.forEach(([n, t, fn]) => n.addEventListener(t, fn, { passive: true }));
    if (document.fonts) document.fonts.ready.then(() => { dirty = true; wake(); });
    return () => { io.disconnect(); bo.disconnect(); halt(); if (soft) { removeEventListener("wheel", wheel); removeEventListener("pointerdown", halt); removeEventListener("keydown", halt); } cancelAnimationFrame(raf); on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
  }, []);

  const noLogo = (e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; };
  const names = NAMED_BRANDS.length > 1 ? NAMED_BRANDS.slice(0, -1).join(", ") + " and " + NAMED_BRANDS.at(-1) : NAMED_BRANDS[0];
  const rows = [BRANDS.slice(0, 9), BRANDS.slice(8)];

  return (
    <div className="ifa" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <div className="bg"><canvas ref={cv} aria-hidden="true" /></div>

      {/* SCENE 1: scattered panes (opening, our story) come together as five divisions, then as one picture */}
      <div className="pin jn">
        <div className="st">
          <header className="hero">
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li><li aria-current="page">About</li></ol></nav>
            <h1><span>About </span><span>Influserv </span><span>Collective</span></h1>
            <p className="ld">Influserv Collective is a talent agency and media company based in Kochi, Kerala, building India's talent, media and creative ecosystem. Through five connected divisions, we train new talent, manage and book models and creators, run influencer campaigns, and produce fashion shows, ad films and brand events. The company is registered as Influserv Social Ventures Private Limited.</p>
          </header>
          <section className="sty" aria-labelledby="ifa-story"><div className="bx">
            <h2 id="ifa-story">Our story</h2>
            <p>{STORY[0]}</p>
            <p>{STORY[1]}</p>
          </div></section>
          <section className="five-wrap" aria-labelledby="ifa-five">
            <div className="five"><h2 id="ifa-five">Five divisions, one team</h2></div>
            {DIVISIONS.map(([n, p, im, cta, to], i) => (
              <article className="sh" key={n}><div className="w">
                <img className="im" src={U(TEAM, 1400)} alt={i ? "" : "The Influserv Collective team"} width="1400" height="800" fetchPriority={i ? "auto" : "high"} />
                <img className="own" src={more ? U(im, 900) : undefined} alt="" width="900" height="900" />
                <div className="ice"><img className="fz" src={U(TEAM, 48)} alt="" /><div className="tint" /></div>
                <div className="sd" />
                <div className="tx"><h3>{n.split(" ")[0]} <br />{n.split(" ")[1]}</h3><div className="d"><p>{p}</p><Link to={to} data-pane={i}>{cta}</Link></div></div>
              </div></article>
            ))}
          </section>
        </div>
      </div>

      {/* SCENE 2: what we believe */}
      <section className="sec bel" data-k="3" data-g="0.55">
        <h2 className="fo">What we believe</h2>
        <div className="gl fg" aria-hidden="true">
          <div>
            <svg viewBox="0 0 520 440"><defs><linearGradient id="ifa-g" x1="0" y1="1" x2="1" y2="0"><stop stopColor={BRAND.pink} /><stop offset="1" stopColor={BRAND.purple} /></linearGradient><radialGradient id="ifa-b" cx=".34" cy=".24" r=".85"><stop stopColor="#fff" /><stop offset=".32" stopColor="#EBA3D2" /><stop offset="1" stopColor={BRAND.purple} /></radialGradient></defs>
              <path d={PATH} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
              <path d={PATH} fill="none" stroke="url(#ifa-g)" strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray="1 1.1" style={{ strokeDashoffset: "calc(1.02 - var(--p,0)*1.02)" }} />
              {[[70, 350, "Training", 0.02, 70, "middle"], [262, 224, "Representation", 0.44, 262, "middle"], [448, 92, "Visibility", 0.86, 448, "middle"]].map(([x, y, n, at, tx, an]) => <g key={n} style={{ opacity: `calc(.28 + (var(--p,0) - ${at}) * 7)` }}><circle cx={x} cy={y} r="25" fill="url(#ifa-b)" /><text x={tx} y={y + 58} textAnchor={an}>{n}</text></g>)}
            </svg>
          </div>
          <div>
            <svg viewBox="0 0 440 440"><defs><mask id="ifa-m"><circle cx="220" cy="220" r="168" fill="none" stroke="#fff" strokeWidth="60" pathLength="1" strokeDasharray="1 1.1" transform="rotate(-90 220 220)" style={{ strokeDashoffset: "calc(1 - var(--p,0))" }} /></mask></defs>
              <circle cx="220" cy="220" r="168" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="34" pathLength="720" strokeDasharray="2 8" />
              <g mask="url(#ifa-m)"><circle cx="220" cy="220" r="168" fill="none" stroke="url(#ifa-g)" strokeWidth="48" pathLength="720" strokeDasharray="3 7" /></g>
              <circle cx="220" cy="220" r="104" fill="url(#ifa-b)" opacity=".92" /><path d="M176 224l31 31 60-66" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 1.2" style={{ strokeDashoffset: "calc(1.1 - clamp(0, (var(--p,0) - .55) * 2.6, 1) * 1.1)" }} />
            </svg>
          </div>
          <div><div className="ph"><img className="fill" src={U(CLEAR, 900)} alt="" width="900" height="900" loading="lazy" /><div className="fz"><img src={U(CLEAR, 48)} alt="" /><i /></div><div className="ed" /></div></div>
        </div>
        <div className="tl">{BELIEFS.map(([h, p]) => <article key={h}><h3>{h}</h3><p>{p}</p></article>)}</div>
      </section>

      {/* LEADERSHIP: appears by itself when LEADERS is filled in */}
      {LEADERS.length > 0 && (
        <section className="sec" data-k="4" data-g="0.6" data-x="0.3">
          <h2 className="fo">Leadership</h2>
          <ul className="ldr">{LEADERS.map((p) => <li className="gl" key={p.name}><img src={p.photo} alt={`${p.name}, ${p.role}, Influserv Collective`} width="400" height="500" loading="lazy" /><h3>{p.name}</h3><p className="r">{p.role}</p><p>{p.bio}</p>{p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer">{p.name.split(" ")[0]} on LinkedIn</a>}</li>)}</ul>
        </section>
      )}

      {/* BRANDS */}
      <section className="sec brd" data-k="0" data-g="0.9">
        <h2 className="fo" style={{ transformOrigin: "50% 50%" }}>Brands we've worked with</h2>
        <p className="sub">Influserv has run influencer, celebrity and event campaigns for {BRANDS.length} brands{names ? ", including " + names : ""}.</p>
        <div className="drum">{rows.map((r, n) => <ul key={n}>{Array.from({ length: 18 }, (_, i) => { const [b, src] = r[i % r.length], copy = i >= r.length || (n === 1 && i === 0); return <li key={i} style={{ "--i": i }} aria-hidden={copy || undefined}><img src={src} alt={copy ? "" : b + " logo"} width="160" height="80" loading="lazy" onError={noLogo} /><span>{b}</span></li>; })}</ul>)}</div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="sec co" data-k="2" data-g="0.95">
        <div className="gl plate">
          <h2>Company details</h2>
          <dl>
            <div><dt>Brand name</dt><dd>Influserv Collective</dd></div>
            <div><dt>Registered name</dt><dd>Influserv Social Ventures Private Limited</dd></div>
            {COMPANY.founded && <div><dt>Founded</dt><dd>{COMPANY.founded}</dd></div>}
            <div><dt>Office</dt><dd>{COMPANY.address ? COMPANY.address + ", " : ""}Kochi, Kerala</dd></div>
            <div><dt>Serves</dt><dd>Kerala and all of India</dd></div>
            <div><dt>Contact</dt><dd><a href={"mailto:" + COMPANY.email}>{COMPANY.email}</a><a href={"tel:" + COMPANY.phone.replace(/[^+\d]/g, "")}>{COMPANY.phone}</a></dd></div>
          </dl>
          <Link className="btn" to="/contact">Work with us</Link>
        </div>
      </section>
    </div>
  );
}