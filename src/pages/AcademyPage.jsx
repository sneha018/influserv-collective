import { useEffect, useRef, useState } from "react";

/* Influserv TALENT ACADEMY page (/academy): content only, no header or footer.
   Copy, headings, links, title/description and schema follow the SEO & Content document, section 4.
   Glass look, same family as the Home, Talents and Talent Management pages (own layout).
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router.
   Facts the Influserv team still has to confirm are marked [CONFIRM] in comments (not shown on the page). */

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`; // [CONFIRM] sample photos: replace with your own WebP files
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", d: "1542038784456-1ea8e935640e", f: "1507003211169-0a1dd7228f2d", i: "1517841905240-472988babdf9", k: "1529626455594-4ff0802cfb7e" };

// ---------- SEO (document section 4) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const PATH = "/academy";
const SEO = {
  title: "Modelling Academy & Grooming Classes in Kochi | Influserv",
  description: "Fashion modelling course and grooming classes in Kochi: runway, pageant, acting, makeup and portfolio training at the Influserv Talent Academy.",
};
const COURSES = [
  ["Runway and ramp walk classes", "Posture, walk, turns, pacing and stage presence for fashion shows and pageants.", "Aspiring fashion models", "Classroom"],
  ["Pageant training", "Stage walk, introductions, question-and-answer rounds, styling and confidence for beauty pageants.", "Pageant contestants of all levels"],
  ["Acting and camera classes", "Screen acting, expressions, auditions and working in front of the camera for ads, films and reels.", "Aspiring actors and creators"],
  ["Grooming, personality and etiquette", "Personal grooming, skincare, wardrobe, body language, communication and etiquette.", "Anyone building confidence, including students and professionals"],
  ["Hair and makeup", "Everyday, camera-ready and runway makeup and hairstyling for models and creators.", "Models and creators"],
  ["Photography for models", "Posing, angles and working with photographers, plus basics of shooting your own content.", "Models and creators"],
  ["Model portfolio and test shoots", "A professional portfolio shoot with styling and direction, and a digital comp card.", "Models building a portfolio"],
  ["Audition preparation", "How to read a brief, prepare self-tapes and walk into castings with confidence.", "Anyone heading into castings"],
];
// [CONFIRM] Duration, fee and next batch per course. While a row is empty the table says "Fees on request" / "Ask our team".
// Example: COURSE_INFO["Pageant training"] = { duration: "4 weeks", fee: "Rs 0", batch: "January 2027" }
const COURSE_INFO = {};
const FEE_ROWS = ["Runway and ramp walk", "Pageant training", "Acting and camera", "Grooming and personality", "Full fashion modelling programme"];
// [CONFIRM] Course length, for example "Single-skill classes run 4 weeks. The full fashion modelling programme runs 3 months, with classes 3 days a week and a portfolio shoot at the end."
// While this is empty, the "How long is the course?" question is hidden.
const COURSE_LENGTH = "";
// [CONFIRM] Kids' age range, class days, Kochi studio address, online options, trainer profiles and 2-3 student testimonials.
// None of these are shown until confirmed (the doc says do not publish pages with [CONFIRM] in them).
const FAQ = [
  ["How do I become a model in Kerala?", "Start with good photos and training in runway, posing and grooming. Then build a portfolio and apply to a modelling agency. The Influserv Talent Academy teaches these skills in Kochi, and selected students may be introduced to Influserv Talents."],
  ["What is taught in grooming classes?", "Grooming classes cover personal care, skincare, hair, wardrobe and styling, posture, body language, communication and etiquette. At Influserv they're open to aspiring models and to students and professionals who want more confidence."],
  ...(COURSE_LENGTH ? [["How long is the fashion modelling course?", COURSE_LENGTH]] : []),
  ["Is there an age limit for modelling classes?", "No upper age limit. We run separate batches for kids, teens and adults, so everyone trains with people at a similar stage."],
  ["Will I get modelling work after the course?", "Work is not guaranteed. The course gives you skills, confidence and a portfolio. Selected students may be introduced to opportunities through Influserv's talent divisions, and every booking depends on the client's choice."],
];
const PATHWAY = [
  ["Get good photos", "Clear, recent photos are where every application starts."],
  ["Train your skills", "Runway, posing and grooming training gives you the basics to work from."],
  ["Build a portfolio", "A professional portfolio shoot shows casting teams what you can do."],
  ["Apply to an agency", "Apply to a modelling agency. Selected Academy students may be introduced to Influserv Talents."],
];
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // same glass colours as the Home page

// ---------- more of Influserv (text from the Home section of the document) ----------
const DIVS = [
  ["Influserv Social", "Influencer marketing and digital media: news, reels and a showcase of every brand campaign across Instagram, Facebook and YouTube.", ["Influencer marketing", "Reels", "Campaign portfolio"], "/social", "Explore influencer marketing"],
  ["Influserv Talents", "Exclusive, long-term artist management for models, actors, influencers and creators, from personal branding to brand endorsements.", ["Personal branding", "Brand endorsements", "Career growth"], "/talent", "Explore artist management"],
  ["Talent Management", "A casting agency for brands, ad agencies and production houses: we source and book models, actors and influencers across India.", ["Casting", "Model bookings", "Brand pitching"], "/talent-management", "Explore casting"],
  ["Talent Academy", "A modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.", ["Fashion modelling course", "Pageant training", "Acting"], "/academy", "Explore the academy"],
  ["Influserv Experiences", "Fashion show production, ad films, brand launch events and photoshoots, from first idea to final delivery.", ["Fashion shows", "Ad films", "Brand activations"], "/experiences", "Explore events"],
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
    const provider = { "@type": "EducationalOrganization", name: "Influserv Talent Academy", parentOrganization: { "@id": DOMAIN + "/#org" } };
    const data = [
      { "@context": ctx, ...provider, url, areaServed: ["Kochi", "Kerala"] },
      ...COURSES.map(([name, description]) => ({ "@context": ctx, "@type": "Course", name, description, provider, hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", location: "Kochi, Kerala" } })),
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Talent Academy", item: url }] },
      { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="academy-${i}"]`, "script", { type: "application/ld+json", "data-ld": "academy-" + i }); n.textContent = JSON.stringify(o); return n; });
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

/* hero: an arch window with floating class chips */
.tp .hero{position:relative;z-index:1;min-height:100svh;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(28px,5vw,80px);align-items:center;padding:clamp(100px,15vh,140px) var(--pad) clamp(40px,7vh,80px)}
.tp h1{font-size:clamp(1.75rem,3.7vw,3.5rem);line-height:1.13}
.tp .stage{position:relative;display:grid;place-items:center;height:min(74vh,640px);min-height:400px}
.tp .arc{position:relative;height:100%;aspect-ratio:.72;max-width:100%;border-radius:999px 999px 36px 36px;padding:10px;transform:translate(calc(var(--px,0)*10px),calc(var(--py,0)*6px))}
.tp .arc .in2{position:absolute;inset:10px;border-radius:990px 990px 28px 28px;overflow:hidden;background:#000}
.tp .arc .fill{transform:scale(1.06)}
.tp .arc .tint{position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,255,255,.2),transparent 45%,color-mix(in srgb,var(--pk) 38%,transparent)),color-mix(in srgb,var(--pu) 18%,transparent)}
.tp .chip{position:absolute;z-index:3;padding:11px 18px;border-radius:99px;font:500 .78rem var(--disp);letter-spacing:-.01em;white-space:nowrap;animation:ac-f 7s ease-in-out infinite}
.tp .chip.c1{left:-2%;top:17%}.tp .chip.c2{right:-3%;top:30%;animation-delay:-2s}.tp .chip.c3{left:-6%;bottom:24%;animation-delay:-4s}.tp .chip.c4{right:2%;bottom:11%;animation-delay:-1s}
@keyframes ac-f{50%{transform:translateY(-12px)}}

/* courses: sticky heading, cards beside it */
.tp .crs{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:clamp(30px,5vw,80px);align-items:start}
.tp .crs .side{position:sticky;top:110px}
.tp .crs .side .btn{margin-top:26px}
.tp .cg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.tp .cc{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:12px;padding:clamp(22px,2.4vw,32px);border-radius:30px;min-height:290px}
.tp .cc:nth-child(2n){margin-top:34px}
.tp .cc:before{content:"";position:absolute;width:220px;height:220px;border-radius:50%;right:-80px;top:-90px;background:radial-gradient(circle,color-mix(in srgb,var(--pk) 38%,transparent),transparent 70%);pointer-events:none}
.tp .cc .n{position:relative;font:300 clamp(2.2rem,3.4vw,3.2rem)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.2px rgba(255,255,255,.45)}
.tp .cc h3{position:relative;font-size:clamp(1.1rem,1.5vw,1.45rem)}.tp .cc p{position:relative;color:var(--soft);font-size:.94rem}
.tp .cc .for{position:relative;margin-top:auto;font-size:.8rem;font-weight:700;color:var(--tx);line-height:1.4}.tp .cc .for span{color:var(--soft);font-weight:500}

/* who can join: three overlapping circles */
.tp .age{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:center;padding:clamp(26px,4vw,60px);border-radius:40px}
.tp .venn{display:flex;justify-content:center;align-items:center;padding:10px 0}
.tp .venn div{flex:none;width:clamp(120px,15vw,200px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;text-align:center;font:400 clamp(1rem,1.7vw,1.5rem) var(--disp);letter-spacing:-.03em;animation:ac-f 8s ease-in-out infinite}
.tp .venn div+div{margin-left:calc(clamp(120px,15vw,200px)*-.2)}.tp .venn div:nth-child(2){animation-delay:-2.5s;margin-top:50px}.tp .venn div:nth-child(3){animation-delay:-5s}
.tp .venn small{display:block;font:600 .7rem 'Plus Jakarta Sans',sans-serif;color:var(--tx);letter-spacing:.04em;margin-top:4px}

/* how to become a model: vertical line that fills */
.tp .road{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,6vw,100px);align-items:start}
.tp .road .side{position:sticky;top:110px}
.tp .tl{position:relative;--p:0;padding-left:56px}
.tp .tl:before,.tp .tl:after{content:"";position:absolute;left:17px;top:8px;bottom:8px;width:2px;background:rgba(255,255,255,.18)}
.tp .tl:after{background:linear-gradient(var(--b1),var(--tx));box-shadow:0 0 14px var(--b1);transform-origin:50% 0;transform:scaleY(var(--p))}
.tp .tl li{position:relative;padding:clamp(14px,2.4vh,24px) 0 clamp(22px,3.4vh,36px)}
.tp .tl li>i{position:absolute;left:-47px;top:clamp(22px,3vh,32px);width:14px;height:14px;border-radius:50%;background:#000;border:3px solid var(--tx);box-shadow:0 0 0 8px rgba(0,0,0,.55)}
.tp .tl h3{font-size:clamp(1.25rem,2.1vw,2rem)}.tp .tl p{color:var(--soft);margin-top:8px;max-width:46ch}

/* fees table */
.tp .tbl{margin-top:40px;overflow:hidden;border-radius:30px}
.tp .tbl table{width:100%;border-collapse:collapse;text-align:left}
.tp .tbl th{padding:20px clamp(16px,2.4vw,34px);font:500 .72rem var(--disp);letter-spacing:.04em;text-transform:uppercase;color:var(--tx);border-bottom:1px solid var(--line)}
.tp .tbl td{padding:20px clamp(16px,2.4vw,34px);border-top:1px solid var(--line);color:var(--soft)}
.tp .tbl tbody tr:first-child td{border-top:0}.tp .tbl td:first-child{color:#fff;font-weight:700}
.tp .tbl tbody tr{transition:background .3s}@media(hover:hover){.tp .tbl tbody tr:hover{background:rgba(255,255,255,.05)}}
.tp .note{margin-top:22px;color:var(--soft);font-size:.92rem}.tp .tblcta{margin-top:26px}

/* after the course */
.tp .gain{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .gain div{padding:28px clamp(20px,2.4vw,34px);border-radius:28px;text-align:center}
.tp .gain b{display:block;font:300 clamp(1.4rem,2.4vw,2.2rem)/1.1 var(--disp);letter-spacing:-.04em;margin-bottom:6px}.tp .gain span{color:var(--soft);font-size:.92rem}
.tp .intro2{margin-top:44px;font-weight:700;color:var(--tx)}
.tp .go{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:14px}
.tp .go a{position:relative;display:flex;flex-direction:column;gap:8px;padding:24px 26px;border-radius:26px;transition:transform .4s}
.tp .go h3{font-size:clamp(1.1rem,1.6vw,1.4rem)}.tp .go p{color:var(--soft);font-size:.92rem}.tp .go em{font-style:normal;margin-top:auto;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
@media(hover:hover){.tp .go a:hover{transform:translateY(-6px)}}
.tp .fine{font-size:.82rem;line-height:1.55;color:rgba(255,255,255,.66);max-width:70ch;margin-top:24px}

/* faq as a chat */
.tp .chat{display:grid;gap:26px;margin-top:40px;max-width:900px}
.tp .qb{justify-self:end;max-width:min(560px,92%);padding:16px 22px;border-radius:24px 24px 6px 24px;color:#fff;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 16px 36px -16px var(--b2)}
.tp .qb h3{font:700 1rem/1.45 'Plus Jakarta Sans',sans-serif;letter-spacing:0}
.tp .ab{display:grid;grid-template-columns:42px minmax(0,1fr);gap:12px;align-items:start;margin-top:12px;max-width:min(720px,100%)}
.tp .ab i{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font:500 .7rem var(--disp);font-style:normal;background:rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.14)}
.tp .ab p{padding:18px 22px;border-radius:6px 24px 24px 24px;color:var(--soft)}

/* more divisions */
.tp .dv4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .dv4 article{display:flex;flex-direction:column;gap:12px;padding:clamp(22px,2.4vw,30px);border-radius:30px}
.tp .dv4 h3{font-size:clamp(1.15rem,1.6vw,1.5rem)}.tp .dv4 p{color:var(--soft);font-size:.92rem}
.tp .dv4 ul{display:flex;flex-wrap:wrap;gap:6px}.tp .dv4 li{font-size:.72rem;font-weight:700;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.1)}
.tp .dv4 a{margin-top:auto;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
.tp .dv4.two{grid-template-columns:repeat(2,minmax(0,1fr))}

@media(max-width:1100px){.tp .cg{gap:14px}.tp .dv4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){
 .tp .hero{grid-template-columns:minmax(0,1fr);min-height:0;gap:44px;padding-top:96px;padding-inline:20px}
 .tp h1{font-size:clamp(1.65rem,6.6vw,2.7rem)}
 .tp .stage{height:clamp(400px,100vw,560px);min-height:0}.tp .chip.c1{left:0}.tp .chip.c2{right:0}.tp .chip.c3{left:0}.tp .chip.c4{right:4%}
 .tp .crs,.tp .road{grid-template-columns:minmax(0,1fr)}.tp .crs .side,.tp .road .side{position:relative;top:0}
 .tp .age{grid-template-columns:minmax(0,1fr);border-radius:28px}
 .tp .cc:nth-child(2n){margin-top:0}.tp .cc{min-height:0}
 .tp .go,.tp .gain{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
 .tp .cg,.tp .dv4.two{grid-template-columns:minmax(0,1fr)}
 .tp .tbl table,.tp .tbl tbody,.tp .tbl tr,.tp .tbl td{display:block}.tp .tbl thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .tp .tbl tr{padding:14px 18px;border-top:1px solid var(--line)}.tp .tbl tbody tr:first-child{border-top:0}
 .tp .tbl td{display:flex;justify-content:space-between;gap:16px;padding:7px 0;border:0}.tp .tbl td:first-child{font-size:1.02rem;padding-bottom:10px}
 .tp .tbl td:not(:first-child):before{content:attr(data-l);color:var(--tx);font-weight:700;font-size:.78rem}
}
@media(max-width:560px){.tp .chip{font-size:.66rem;padding:9px 14px}.tp .ab{grid-template-columns:34px minmax(0,1fr)}.tp .ab i{width:34px;height:34px}.tp .venn div{font-size:.95rem}}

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

export default function InfluservAcademy() {
  const root = useRef(null), cv = useRef(null);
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
    const arc = q(".arc"), tl = q(".tl");
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const lite = innerWidth <= 900 || matchMedia("(pointer: coarse)").matches, k = calm ? 1 : 1 - Math.exp(-dt * (lite ? 9 : 4.6)), vh = innerHeight, s = calm ? 0 : (now - t0) / 1000;
      const box = el.getBoundingClientRect();
      if (box.bottom > 0 && box.top < vh && !document.hidden) {
        ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5;
        arc.style.setProperty("--px", ptr.sx.toFixed(3)); arc.style.setProperty("--py", ptr.sy.toFixed(3));
        const tr = tl.getBoundingClientRect(); tl.style.setProperty("--p", cl((vh * 0.62 - tr.top) / tr.height).toFixed(3));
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

  return (
    <div className="tp" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* HERO */}
        <section className="hero">
          <div>
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Talent Academy</li></ol></nav>
            <h1>Modelling academy and grooming classes <em>in Kochi</em></h1>
            <p className="intro">The Influserv Talent Academy is a modelling academy in Kochi, Kerala, offering grooming classes and a fashion modelling course for beginners, students and working professionals. If you've wondered how to become a model, actor or pageant contestant, our classes teach the practical skills, confidence and portfolio you need. Every course connects you to the wider Influserv Collective.</p>
            <div className="row">
              <a href="/contact?type=academy" className="btn">Enrol in a modelling course →</a>
              <a href="/contact?type=academy" className="btn o">Book a free counselling call →</a>
            </div>
            <p className="bad" aria-hidden="true"><span>✓ No experience needed</span><span>★ Kids, teens and adults</span></p>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="gl arc"><div className="in2"><img className="fill" src={U(IM.hero, 900)} alt="" width="900" height="1250" fetchpriority="high" /><div className="tint" /></div></div>
            <span className="gl chip c1">Runway</span><span className="gl chip c2">Pageant</span><span className="gl chip c3">Acting</span><span className="gl chip c4">Makeup</span>
          </div>
        </section>

        {/* COURSES */}
        <section className="sec" id="courses" data-k="3" data-g=".5">
          <div className="crs">
            <div className="side">
              <h2 className="fo">Our modelling classes and courses</h2>
              <p className="sub">Choose a single skill or combine several into a full programme.</p>
              <a href="/contact?type=academy" className="btn">Enrol in a modelling course →</a>
            </div>
            <div className="cg">
              {COURSES.map(([t, d, who, mode], i) => (
                <article className="gl cc rise" key={t}>
                  <span className="n" aria-hidden="true">0{i + 1}</span>
                  <h3>{t}</h3><p>{d}</p>
                  <p className="for">For: <span>{who}</span>{mode ? <> · Mode: <span>{mode}</span></> : null}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHO CAN JOIN */}
        <section className="sec" id="who" data-k="6" data-g=".9">
          <div className="gl age rise">
            <div>
              <h2>Who can join our grooming classes</h2>
              <p className="sub">No experience is needed. We run batches for kids, teens and adults, so everyone trains with people at a similar stage.</p>
            </div>
            <div className="venn" aria-hidden="true"><div className="gl">Kids</div><div className="gl">Teens</div><div className="gl">Adults</div></div>
          </div>
        </section>

        {/* HOW TO BECOME A MODEL */}
        <section className="sec road" id="path" data-k="2" data-g=".7" data-x=".55">
          <div className="side">
            <h2 className="fo">How to become a model</h2>
            <p className="sub">Four steps that work for most people starting out in Kerala. The Academy covers the training and the portfolio.</p>
          </div>
          <ol className="tl">
            {PATHWAY.map(([t, d]) => <li key={t}><i aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </section>

        {/* FEES AND BATCHES */}
        <section className="sec" id="fees" data-k="4" data-g=".5">
          <h2 className="fo" style={{ maxWidth: "14em" }}>Fees and next batches</h2>
          <p className="sub">Talk to our academy team for current fees and batch dates for each course.</p>
          <div className="gl tbl rise">
            <table>
              <thead><tr><th scope="col">Course</th><th scope="col">Duration</th><th scope="col">Fee</th><th scope="col">Next batch</th></tr></thead>
              <tbody>{FEE_ROWS.map((r) => { const c = COURSE_INFO[r] || {}; return (
                <tr key={r}><td>{r}</td><td data-l="Duration">{c.duration || "Ask our team"}</td><td data-l="Fee">{c.fee || "Fees on request"}</td><td data-l="Next batch">{c.batch || "Ask our team"}</td></tr>
              ); })}</tbody>
            </table>
          </div>
          <div className="tblcta"><a href="/contact?type=academy" className="btn">Book a free counselling call →</a></div>
        </section>

        {/* AFTER THE COURSE */}
        <section className="sec" id="after" data-k="0" data-g=".8">
          <h2 className="fo">After the course</h2>
          <p className="sub">Graduates leave with new skills, more confidence and a professional portfolio.</p>
          <div className="gain">{[["Skills", "Practical training you can use on set and on stage."], ["Confidence", "Poise in front of people and the camera."], ["Portfolio", "A professional shoot and a digital comp card."]].map(([t, d]) => <div className="gl rise" key={t}><b>{t}</b><span>{d}</span></div>)}</div>
          <p className="intro2">Selected students may be introduced to:</p>
          <div className="go">
            <a className="gl rise" href="/talent"><h3>Influserv Talents</h3><p>Exclusive, long-term artist management.</p><em>Explore artist management →</em></a>
            <a className="gl rise" href="/talent-management"><h3>Talent Management</h3><p>Casting and bookings for brands and productions.</p><em>Explore casting →</em></a>
            <a className="gl rise" href="/experiences"><h3>Influserv Experiences</h3><p>Runway slots at our fashion shows.</p><em>Explore events →</em></a>
          </div>
          <p className="fine">A course does not create an exclusive agreement or guarantee bookings. Selected participants may be introduced to opportunities through our talent divisions.</p>
        </section>

        {/* OTHER DIVISIONS */}
        <section className="sec" id="divisions" data-k="5" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Four more divisions, one connected team</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <div className="dv4 two">{DIVS.filter(([n]) => n !== "Talent Academy").map(([n, t, tags, href, link]) => (
            <article className="gl rise" key={n}><h3>{n}</h3><p>{t}</p><ul>{tags.map((x) => <li key={x}>{x}</li>)}</ul><a href={href}>{link} →</a></article>
          ))}</div>
        </section>

        {/* FAQ */}
        <section className="sec" id="faq" data-k="1" data-g=".6">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="chat">{FAQ.map(([qq, a]) => (
            <div className="rise" key={qq}>
              <div className="qb"><h3>{qq}</h3></div>
              <div className="ab"><i aria-hidden="true">IV</i><p className="gl">{a}</p></div>
            </div>
          ))}</div>
        </section>

        {/* CLOSING CALL */}
        <section className="sec last" id="start" data-k="6" data-g=".9">
          <div className="gl rise">
            <h2>Start your journey</h2>
            <p>Talk to our academy team about the right course for you.</p>
            <div className="row"><a href="/contact?type=academy" className="btn">Book a free counselling call →</a><a href="/talent" className="btn o">Already trained? Meet Influserv Talents →</a></div>
          </div>
        </section>
      </main>
    </div>
  );
}