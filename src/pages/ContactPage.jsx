import { useEffect, useRef, useState } from "react";

/* Influserv CONTACT page (/contact): content only, no header or footer.
   Copy, headings, form fields, thank-you message, title/description and schema follow the SEO & Content document, section 9 and Step 5.
   Glass look, same family as the other Influserv pages (own layout). Plain React, no extra libraries.
   Swap <a href> for <Link to> if you use react-router.
   Everything marked [CONFIRM] below is left empty on purpose: an empty value is simply not shown on the page. */

const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const PATH = "/contact";

// ---------- Contact details: fill these in once the Influserv team confirms them ----------
// The name, address and phone must match the footer and the Google Business Profile exactly.
const WHATSAPP = "";   // [CONFIRM] digits only, with 91 in front, e.g. "919XXXXXXXXX"
const PHONE = "";      // [CONFIRM] e.g. "+91 9XXXXXXXXX"
const EMAIL = "";      // [CONFIRM] ideally an address on the new domain
const ADDRESS = "";    // [CONFIRM] full street address (the page adds "Kochi, Kerala" itself)
const PIN = "";        // [CONFIRM]
const HOURS = "";      // [CONFIRM] e.g. "Monday to Saturday, 10 am to 7 pm IST"
const HOURS_SCHEMA = ""; // [CONFIRM] same hours for search engines, e.g. "Mo-Sa 10:00-19:00"
const REPLY = "";      // [CONFIRM] reply time, e.g. "one working day"
const MAP_EMBED = "";  // [CONFIRM] Google Maps > Share > Embed a map: paste only the src="..." address of the iframe
const SOCIALS = { Instagram: "", Facebook: "", YouTube: "", LinkedIn: "" }; // [CONFIRM] full profile URLs
// Where the form goes: a form service such as Formspree or Web3Forms (or your own backend that accepts JSON).
// [CONFIRM] Route each enquiry type to the inbox the Influserv team gives you. The form sends `enquiry_type` and `team` with every enquiry.
const FORM_ENDPOINT = "";
const COMPANY = "Influserv Social Ventures Private Limited";

const SEO = {
  title: "Contact Influserv | Hire Models, Influencers & Talent",
  description: "Hire models or influencers, brief a campaign, join our roster or enrol at the academy. Contact Influserv Collective in Kochi, Kerala.",
};

// enquiry types: [key, label shown in the dropdown, team that receives it]
const TYPES = [
  ["hire", "Hire talent", "Talent Management"],
  ["influencer", "Influencer campaign", "Influserv Social"],
  ["event", "Event, fashion show or ad film", "Influserv Experiences"],
  ["roster", "Join the roster", "Influserv Talents"],
  ["academy", "Academy enquiry", "Talent Academy"],
  ["other", "Something else", "Influserv"],
];
// links across the site use /contact?type=talent | booking | brand | academy
const FROM_URL = { booking: "hire", brand: "influencer", event: "event", talent: "roster", academy: "academy" };
const TEAMS = [
  ["Influserv Talents", "Join our roster: exclusive, long-term artist management.", "/talent", "Apply to join"],
  ["Talent Management", "Hire models, actors and influencers for your brand or production.", "/talent-management", "Hire talent"],
  ["Influserv Social", "Influencer marketing and digital media for your campaign.", "/social", "Brief a campaign"],
  ["Talent Academy", "Modelling, grooming, acting and pageant classes in Kochi.", "/academy", "Explore classes"],
  ["Influserv Experiences", "Fashion shows, ad films, brand events and photoshoots.", "/experiences", "Plan an event"],
];
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // same glass colours as the Home page
const socialList = Object.entries(SOCIALS).filter(([, u]) => u);
const initialType = () => { if (typeof window === "undefined") return "hire"; const t = new URLSearchParams(window.location.search).get("type"); return FROM_URL[t] || "hire"; };
const initialMessage = () => { if (typeof window === "undefined") return ""; const s = new URLSearchParams(window.location.search).get("talent"); return s ? "I'd like to book " + s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) + "." : ""; };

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
    const local = { "@context": ctx, "@type": "EntertainmentBusiness", name: "Influserv Collective", parentOrganization: { "@id": DOMAIN + "/#org" }, url: DOMAIN + "/", image: DOMAIN + "/og/default.jpg", areaServed: ["Kerala", "India"],
      address: { "@type": "PostalAddress", ...(ADDRESS ? { streetAddress: ADDRESS } : {}), addressLocality: "Kochi", addressRegion: "Kerala", ...(PIN ? { postalCode: PIN } : {}), addressCountry: "IN" } };
    if (PHONE) local.telephone = PHONE;
    if (EMAIL) local.email = EMAIL;
    if (HOURS_SCHEMA) local.openingHours = HOURS_SCHEMA;
    if (socialList.length) local.sameAs = socialList.map(([, u]) => u);
    const data = [
      local,
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Contact", item: url }] },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="contact-${i}"]`, "script", { type: "application/ld+json", "data-ld": "contact-" + i }); n.textContent = JSON.stringify(o); return n; });
    return () => nodes.forEach((n) => n.remove());
  }, []);
}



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

/* hero: headline and the six "what do you need" tiles */
.tp .hero{position:relative;z-index:1;display:grid;gap:clamp(30px,5vh,52px);padding:clamp(100px,15vh,140px) var(--pad) clamp(20px,4vh,40px)}
.tp .hero .txt{max-width:900px}
.tp h1{font-size:clamp(1.9rem,4.4vw,4.2rem);line-height:1.1}
.tp .pick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;list-style:none;margin:0;padding:0}
.tp .pick button{position:relative;width:100%;height:100%;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:6px;padding:20px 22px;border-radius:24px;color:#fff;font:inherit;border:0;transition:transform .35s,box-shadow .35s}
.tp .pick b{font:400 clamp(1rem,1.35vw,1.25rem)/1.2 var(--disp);letter-spacing:-.025em;padding-right:34px}
.tp .pick small{font-size:.76rem;font-weight:700;color:var(--tx);letter-spacing:.03em}
.tp .pick i{position:absolute;right:20px;top:20px;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4);transition:.3s}
.tp .pick button[aria-pressed="true"]{box-shadow:0 0 0 1.5px var(--tx),0 18px 50px -20px var(--pk),inset 0 1px 0 rgba(255,255,255,.5);background:linear-gradient(140deg,rgba(242,87,154,.22),rgba(138,63,252,.2))}
.tp .pick button[aria-pressed="true"] i{background:radial-gradient(circle,#fff 0 28%,var(--b1) 32%);box-shadow:0 0 0 2px var(--tx),0 0 16px var(--pk)}
@media(hover:hover){.tp .pick button:hover{transform:translateY(-4px)}}
.tp .pick button:focus-visible,.tp .fld input:focus-visible,.tp .fld select:focus-visible,.tp .fld textarea:focus-visible{outline:2px solid var(--tx);outline-offset:3px}

/* form + reach us */
.tp .ct{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.85fr);gap:clamp(18px,3vw,40px);align-items:start}
.tp .formp{padding:clamp(26px,4vw,56px);border-radius:38px}
.tp .formp h2{font-size:clamp(1.5rem,2.6vw,2.4rem)}
.tp .formp .sub{margin-top:10px}
.tp .frm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:30px}
.tp .fld{display:grid;gap:8px;min-width:0}.tp .fld.w{grid-column:1/-1}
.tp .fld label{font:700 .76rem 'Plus Jakarta Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--tx)}
.tp .fld label em{font-style:normal;text-transform:none;letter-spacing:0;font-weight:500;color:rgba(255,255,255,.62)}
.tp .fld input,.tp .fld select,.tp .fld textarea{width:100%;min-height:52px;padding:14px 18px;border-radius:16px;border:0;color:#fff;font:500 1rem 'Plus Jakarta Sans',sans-serif;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.14);transition:box-shadow .25s,background .25s}
.tp .fld textarea{min-height:150px;resize:vertical;line-height:1.55}
.tp .fld input::placeholder,.tp .fld textarea::placeholder{color:rgba(255,255,255,.48)}
.tp .fld input:focus,.tp .fld select:focus,.tp .fld textarea:focus{background:rgba(255,255,255,.11);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1.5px var(--tx),0 0 24px -6px var(--pk)}
.tp .fld input:user-invalid,.tp .fld textarea:user-invalid{box-shadow:inset 0 0 0 1.5px #ff7aa8}
.tp .fld select{appearance:none;-webkit-appearance:none;padding-right:48px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%23DDB0F2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m1 1 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 20px center}
.tp .fld select option{background:#14061f;color:#fff}
.tp .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.tp .send{display:flex;flex-wrap:wrap;align-items:center;gap:16px;grid-column:1/-1;margin-top:6px}
.tp .send .btn{border:0;cursor:pointer;font-family:inherit}.tp .send .btn[disabled]{opacity:.6;cursor:progress}
.tp .team{font-size:.86rem;color:var(--soft)}.tp .team b{color:#fff}
.tp .err{grid-column:1/-1;padding:14px 18px;border-radius:16px;font-size:.92rem;color:#fff;background:rgba(255,90,140,.16);box-shadow:inset 0 0 0 1px rgba(255,122,168,.5)}
.tp .err a{color:var(--tx);font-weight:700}
.tp .done{display:grid;justify-items:start;gap:16px;padding:clamp(8px,2vw,20px) 0;outline:0}
.tp .done .ck{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:1.7rem;background:linear-gradient(135deg,var(--b1),var(--b2));box-shadow:0 14px 40px -10px var(--b2),inset 0 1px 0 rgba(255,255,255,.5)}
.tp .done h2{font-size:clamp(1.6rem,3vw,2.6rem)}.tp .done p{color:var(--soft);max-width:48ch}

.tp .reach{position:sticky;top:104px;display:grid;gap:14px}
.tp .reach h2{font-size:clamp(1.3rem,2vw,1.8rem);margin:0 4px 4px}
.tp .rc{display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 16px;align-items:center;padding:18px 22px;border-radius:24px;color:#fff;transition:transform .35s}
.tp .rc i{grid-row:span 2;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:500 .72rem var(--disp);font-style:normal;color:var(--tx);background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.tp .rc small{font:700 .7rem 'Plus Jakarta Sans',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--tx)}
.tp .rc span,.tp .rc address{font-style:normal;font-weight:600;line-height:1.5;overflow-wrap:anywhere}
.tp .rc.wa{background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 18px 40px -18px var(--b2)}
.tp .rc.wa small{color:#fff}.tp .rc.wa i{color:#fff;background:rgba(255,255,255,.18)}
@media(hover:hover){.tp a.rc:hover{transform:translateY(-3px)}}

/* office */
.tp .off{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:0;overflow:hidden;border-radius:38px;min-height:380px}
.tp .off .in{display:flex;flex-direction:column;justify-content:center;gap:14px;padding:clamp(28px,4vw,56px)}
.tp .off h2{font-size:clamp(1.5rem,2.6vw,2.4rem)}.tp .off p,.tp .off address{font-style:normal;color:var(--soft)}.tp .off .nm{color:#fff;font-weight:700}
.tp .off .mapw{position:relative;min-height:320px;background:rgba(255,255,255,.04)}
.tp .off iframe{position:absolute;inset:0;width:100%;height:100%;border:0;filter:grayscale(.55) invert(.9) hue-rotate(180deg) contrast(.9)}
.tp .off .city{position:absolute;inset:0;display:grid;place-items:center;font:300 clamp(4rem,12vw,10rem)/1 var(--disp);letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1.4px rgba(255,255,255,.28);overflow:hidden}
.tp .off.solo{grid-template-columns:minmax(0,1fr)}

/* social */
.tp .soc{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.tp .soc a{padding:16px 28px;border-radius:99px;font:500 1.05rem var(--disp);letter-spacing:-.02em;color:#fff;transition:transform .35s}
@media(hover:hover){.tp .soc a:hover{transform:translateY(-4px)}}

/* teams */
.tp .tm5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:40px}
.tp .tm5 a{display:flex;flex-direction:column;gap:10px;padding:24px 22px;border-radius:26px;min-height:240px;transition:transform .4s}
.tp .tm5 h3{font-size:clamp(1.05rem,1.35vw,1.3rem)}.tp .tm5 p{color:var(--soft);font-size:.9rem}
.tp .tm5 em{margin-top:auto;font-style:normal;font-weight:700;font-size:.88rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
@media(hover:hover){.tp .tm5 a:hover{transform:translateY(-6px)}}

@media(max-width:1100px){.tp .tm5{grid-template-columns:repeat(3,minmax(0,1fr))}.tp .pick{gap:12px}}
@media(max-width:900px){
 .tp .hero{padding:96px 20px 10px}.tp h1{font-size:clamp(1.8rem,7.4vw,3rem)}
 .tp .ct{grid-template-columns:minmax(0,1fr)}.tp .reach{position:relative;top:0}
 .tp .off{grid-template-columns:minmax(0,1fr)}.tp .off .mapw{min-height:300px}
 .tp .pick{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:640px){
 .tp .frm{grid-template-columns:minmax(0,1fr)}.tp .tm5{grid-template-columns:minmax(0,1fr)}.tp .tm5 a{min-height:0}
 .tp .pick button{padding:16px 16px}.tp .pick i{right:14px;top:16px;width:18px;height:18px}.tp .pick b{padding-right:26px;font-size:.95rem}
 .tp .send .btn{width:100%}
}
@media(max-width:420px){.tp .pick{grid-template-columns:minmax(0,1fr)}}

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

const gtag = (...a) => { try { if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag(...a); } catch (e) {} };

export default function InfluservContact() {
  const root = useRef(null), cv = useRef(null), doneRef = useRef(null);
  const [type, setType] = useState(initialType);
  const [msg, setMsg] = useState(initialMessage);
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [first, setFirst] = useState("");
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
    return () => { io.disconnect();  cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); removeEventListener("scroll", wake); removeEventListener("resize", wake); };
  }, []);

  const current = TYPES.find((t) => t[0] === type) || TYPES[0];
  const waLink = WHATSAPP ? "https://wa.me/" + WHATSAPP.replace(/\D/g, "") : "";
  const reply = REPLY ? "within " + REPLY : "as soon as we can";

  useEffect(() => { if (state === "done" && doneRef.current) doneRef.current.focus(); }, [state]);

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) { setFirst("there"); setState("done"); return; } // spam trap (hidden field): pretend success
    const name = String(fd.get("name") || "").trim();
    setState("sending");
    try {
      if (!FORM_ENDPOINT) throw new Error("form endpoint not set");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Website enquiry: " + current[1], enquiry_type: current[1], team: current[2], name, phone: fd.get("phone"), email: fd.get("email"), company: fd.get("company"), message: fd.get("message"), page: window.location.href }),
      });
      if (!res.ok) throw new Error("send failed");
      setFirst(name.split(/\s+/)[0] || "there");
      setState("done");
      gtag("event", "generate_lead", { enquiry_type: current[1] });
    } catch (err) { setState("error"); }
  }

  return (
    <div className="tp" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* HERO */}
        <section className="hero" data-k="2" data-g=".6">
          <div className="txt">
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol></nav>
            <h1>Contact <em>Influserv Collective</em></h1>
            <p className="intro">Tell us what you need and the right Influserv team will reply{REPLY ? " within " + REPLY : ""}. Whether you want to hire models or influencers, run a campaign, plan an event, join our roster or enrol at the academy, start here.</p>
          </div>
          <ul className="pick" aria-label="What do you need?">
            {TYPES.map(([k, label, team]) => (
              <li key={k}><button type="button" className="gl" aria-pressed={type === k} onClick={() => setType(k)}><i aria-hidden="true" /><b>{label}</b><small>→ {team}</small></button></li>
            ))}
          </ul>
        </section>

        {/* FORM + OTHER WAYS */}
        <section className="sec ct" id="enquiry" data-k="5" data-g=".7" data-x=".4">
          <div className="gl formp rise">
            {state === "done" ? (
              <div className="done" role="status" tabIndex={-1} ref={doneRef}>
                <span className="ck" aria-hidden="true">✓</span>
                <h2>Thanks, {first}.</h2>
                <p>Your enquiry has reached our {current[2]} team, and we'll reply {reply}.</p>
                <button type="button" className="btn o" onClick={() => { setState("idle"); setMsg(""); }}>Send another enquiry</button>
              </div>
            ) : (
              <>
                <h2>Send us an enquiry</h2>
                <p className="sub">Pick what you need and fill in your details. It goes straight to the right team.</p>
                <form className="frm" onSubmit={onSubmit} noValidate={false} aria-busy={state === "sending"}>
                  <div className="fld w"><label htmlFor="ct-type">What do you need?</label>
                    <select id="ct-type" name="type" value={type} onChange={(e) => setType(e.target.value)}>{TYPES.map(([k, label]) => <option key={k} value={k}>{label}</option>)}</select></div>
                  <div className="fld"><label htmlFor="ct-name">Name</label><input id="ct-name" name="name" type="text" autoComplete="name" required /></div>
                  <div className="fld"><label htmlFor="ct-phone">Phone (WhatsApp)</label><input id="ct-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9+\s\-()]{7,}" title="Enter a phone number with digits only, for example +91 98XXXXXXXX" /></div>
                  <div className="fld"><label htmlFor="ct-email">Email</label><input id="ct-email" name="email" type="email" autoComplete="email" required /></div>
                  <div className="fld"><label htmlFor="ct-co">Company or brand <em>(optional)</em></label><input id="ct-co" name="company" type="text" autoComplete="organization" /></div>
                  <div className="fld w"><label htmlFor="ct-msg">Message</label><textarea id="ct-msg" name="message" required value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
                  <div className="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
                  {state === "error" && <p className="err" role="alert">Sorry, we couldn't send your enquiry just now. Please try again{waLink ? <> or <a href={waLink} onClick={() => gtag("event", "whatsapp_click")}>message us on WhatsApp</a></> : EMAIL ? <> or email <a href={"mailto:" + EMAIL}>{EMAIL}</a></> : ""}.</p>}
                  <div className="send">
                    <button type="submit" className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</button>
                    <span className="team">Goes to: <b>{current[2]}</b></span>
                  </div>
                </form>
              </>
            )}
          </div>

          <aside className="reach rise" aria-labelledby="reach-h">
            <h2 id="reach-h">Other ways to reach us</h2>
            {waLink && <a className="gl rc wa" href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => gtag("event", "whatsapp_click")}><i aria-hidden="true">WA</i><small>WhatsApp</small><span>Message us on WhatsApp</span></a>}
            {PHONE && <a className="gl rc" href={"tel:" + PHONE.replace(/[^\d+]/g, "")}><i aria-hidden="true">Ph</i><small>Phone</small><span>{PHONE}</span></a>}
            {EMAIL && <a className="gl rc" href={"mailto:" + EMAIL}><i aria-hidden="true">@</i><small>Email</small><span>{EMAIL}</span></a>}
            <div className="gl rc"><i aria-hidden="true">Of</i><small>Office</small><address>{COMPANY}{ADDRESS ? ", " + ADDRESS : ""}, Kochi, Kerala{PIN ? " " + PIN : ""}</address></div>
            {HOURS && <div className="gl rc"><i aria-hidden="true">Hr</i><small>Hours</small><span>{HOURS}</span></div>}
          </aside>
        </section>

        {/* OFFICE + MAP */}
        <section className="sec" id="office" data-k="3" data-g=".6">
          <div className={"gl off rise" + (MAP_EMBED ? "" : "")}>
            <div className="in">
              <h2>Visit our office</h2>
              <p className="nm">{COMPANY}</p>
              <address>{ADDRESS ? ADDRESS + ", " : ""}Kochi, Kerala{PIN ? " " + PIN : ""}, India</address>
              <p>We serve brands and talent across Kerala and all of India.</p>
            </div>
            <div className="mapw">
              {MAP_EMBED ? <iframe src={MAP_EMBED} title="Influserv office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /> : <div className="city" aria-hidden="true">Kochi</div>}
            </div>
          </div>
        </section>

        {/* FOLLOW */}
        {socialList.length > 0 && (
          <section className="sec" id="follow" data-k="6" data-g=".8">
            <h2 className="fo">Follow Influserv</h2>
            <div className="soc">{socialList.map(([n, u]) => <a key={n} className="gl rise" href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}</div>
          </section>
        )}

        {/* FIND THE RIGHT TEAM */}
        <section className="sec" id="teams" data-k="1" data-g=".7" style={{ paddingTop: "clamp(60px,10vh,120px)", paddingBottom: "clamp(90px,16vh,170px)" }}>
          <h2 className="fo" style={{ maxWidth: "16em" }}>Not sure who to talk to? Meet the five divisions</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <div className="tm5">{TEAMS.map(([n, t, href, link]) => <a className="gl rise" key={n} href={href}><h3>{n}</h3><p>{t}</p><em>{link} →</em></a>)}</div>
        </section>
      </main>
    </div>
  );
}