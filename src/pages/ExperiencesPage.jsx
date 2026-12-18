import { useEffect, useRef } from "react";

/* Influserv EXPERIENCES page (/experiences): content only, no header or footer.
   Copy, headings, links, title/description and schema follow the SEO & Content document, section 6.
   Glass look, same family as the Home, Talents, Talent Management and Academy pages (own layout).
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router.
   Facts the Influserv team still has to confirm are marked [CONFIRM] in comments (not shown on the page). */

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`; // [CONFIRM] sample photos: replace with your own event and shoot photos (WebP)
const IM = { show: "1509631179647-0177331693ae", film: "1485846234645-a62644f84728", launch: "1492684223066-81342ee5ff30", star: "1524504388940-b1c1722653e1", shoot: "1534528741775-53994a69daeb", stage: "1540575467063-178a50c2df87", crew: "1516035069371-29a1b244cc32", look: "1529626455594-4ff0802cfb7e" };

// ---------- SEO (document section 6) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const PATH = "/experiences";
const SEO = {
  title: "Fashion Shows, Ad Films & Brand Events in Kochi | Influserv",
  description: "Fashion show production, ad films, photoshoots, brand launch events and celebrity campaigns in Kochi and across India, from idea to delivery.",
};
// [CONFIRM] The document marks "an event management company in Kochi" in the intro as to be confirmed. Remove those words from the intro if it can't be confirmed.

// The five services: [title, text, detail groups, link (optional), photo key, tag]
const SERVICES = [
  ["Fashion shows and fashion week", "We organise fashion shows from concept to curtain call: show theme, designer line-up, casting and fittings, choreography, set and lighting, backstage management and media. We produce standalone shows, designer showcases, college and pageant shows, and fashion week segments.",
    [["What we handle", ["Show theme", "Designer line-up", "Casting and fittings", "Choreography", "Set and lighting", "Backstage management", "Media"]], ["Show types", ["Standalone shows", "Designer showcases", "College and pageant shows", "Fashion week segments"]]], null, "show", "Concept to curtain call"],
  // [CONFIRM] 1-2 named shows with city and year for the fashion show section. Not shown until confirmed.
  ["Ad film production", "We produce ad films, brand films and social-first video content. Our team handles the script, casting, location, shoot and post-production, and our talent divisions supply models, actors and influencers for the cast.",
    [["What we handle", ["Script", "Casting", "Location", "Shoot", "Post-production"]], ["Formats", ["TV and digital commercials", "Product films", "Reels", "YouTube pre-roll"]]], null, "film", "Script to final cut"],
  ["Brand launch events and brand activations", "We plan product launches, store openings, press events and on-ground brand activations in Kochi and across India. That covers venue, design and production, hosts and performers, celebrity appearances, influencer invites and live coverage on Influserv Social.",
    [["What we handle", ["Venue", "Design and production", "Hosts and performers", "Celebrity appearances", "Influencer invites", "Live coverage on Influserv Social"]], ["Event types", ["Product launches", "Store openings", "Press events", "On-ground activations"]]], ["/social", "See live coverage on Influserv Social"], "launch", "Kochi and across India"],
  ["Celebrity campaigns", "We run celebrity-, model- and influencer-led campaigns matched to your audience, combining endorsements, shoots and appearances into one coordinated campaign.",
    [["One campaign, three parts", ["Endorsements", "Shoots", "Appearances"]]], ["/talent-management", "See Talent Management for celebrity bookings"], "star", "Matched to your audience"],
  ["Fashion photoshoots and commercial shoots", "We produce fashion, lifestyle, catalogue and commercial photoshoots with creative direction, styling, models, photographers and production planning, in studio or on location.",
    [["Shoot types", ["Fashion", "Lifestyle", "Catalogue", "Commercial"]], ["What we handle", ["Creative direction", "Styling", "Models", "Photographers", "Production planning"]]], null, "shoot", "Studio or on location"],
];
const STEPS = [
  ["Brief", "Your goals, audience, budget and dates."],
  ["Concept", "A creative concept, plan and cost estimate."],
  ["Talent and casting", "Models, actors, hosts, influencers and celebrities from our network."],
  ["Production", "Venue, sets, crew, shoot and show-day management."],
  ["Delivery", "Final films and photos, event coverage and a wrap report."],
];
const REEL = [["Fashion shows", "show"], ["Ad films", "film"], ["Brand launches", "launch"], ["Celebrity campaigns", "star"], ["Photoshoots", "shoot"]];
const COST = ["Venue", "Number of designers and models", "Production", "Media"];
const BRIEF = ["Your goals", "Your audience", "Your budget", "Your dates"];
// [CONFIRM] Past work gallery: 6-12 projects. Each: { title, brand, city, when, img, alt }.
// Caption format: Project · Brand · City · Month Year. Alt text: "[What it shows], [project], Influserv Experiences".
// While this list is empty, the Past work section and the "See past work" button are hidden.
const PROJECTS = [];
// [CONFIRM] Starting price for a fashion show. Not shown until confirmed.
const FAQ = [
  ["How much does it cost to organise a fashion show?", "It depends on the venue, number of designers and models, production and media. A small showcase costs far less than a multi-day fashion week. Share your date, city and budget, and we'll send a costed plan."],
  ["Do you produce ad films end to end?", "Yes. Influserv Experiences handles the concept, script, casting, shoot and post-production, and our talent divisions supply the cast. You get the final films in every format you need."],
  ["Can you manage a brand launch event in Kochi?", "Yes. We plan and run launch events and brand activations in Kochi and across Kerala and India, including venue, production, hosts, celebrity appearances and influencer invites."],
  ["Do you provide models for events and photoshoots?", "Yes. Models, hosts, actors and influencers come from Influserv Talents and our Talent Management network, so casting is handled in-house."],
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
    const data = [
      { "@context": ctx, "@type": "Service", name: "Influserv Experiences", serviceType: ["Fashion show production", "Ad film production", "Brand launch events", "Celebrity campaigns", "Fashion photoshoots"], description: SEO.description, url, areaServed: ["Kochi", "Kerala", "India"], provider: { "@id": DOMAIN + "/#org" },
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Influserv Experiences services", itemListElement: SERVICES.map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })) } },
      { "@context": ctx, "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: DOMAIN + "/" }, { "@type": "ListItem", position: 2, name: "Influserv Experiences", item: url }] },
      { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="experiences-${i}"]`, "script", { type: "application/ld+json", "data-ld": "experiences-" + i }); n.textContent = JSON.stringify(o); return n; });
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

.tp .dv4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .dv4 article{display:flex;flex-direction:column;gap:12px;padding:clamp(22px,2.4vw,30px);border-radius:30px}
.tp .dv4 h3{font-size:clamp(1.15rem,1.6vw,1.5rem)}.tp .dv4 p{color:var(--soft);font-size:.92rem}
.tp .dv4 ul{display:flex;flex-wrap:wrap;gap:6px}.tp .dv4 li{font-size:.72rem;font-weight:700;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.1)}
.tp .dv4 a{margin-top:auto;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
/* hero: headline on top, a looping film strip underneath */
.tp .hero{position:relative;z-index:1;min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:clamp(34px,6vh,64px);padding:clamp(100px,15vh,140px) 0 clamp(34px,6vh,70px)}
.tp .hero .txt{padding-inline:var(--pad);max-width:1180px}
.tp h1{font-size:clamp(1.9rem,4.6vw,4.4rem);line-height:1.1}
.tp .hero .intro{max-width:64ch}
.tp .film{position:relative;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.tp .film ul{display:flex;gap:16px;width:max-content;list-style:none;margin:0;padding:6px 0;animation:ex-m 60s linear infinite}
.tp .film:hover ul{animation-play-state:paused}
@keyframes ex-m{to{transform:translateX(calc(-50% - 8px))}}
.tp .fr{position:relative;flex:none;width:clamp(170px,18vw,250px);aspect-ratio:3/4;border-radius:22px;padding:22px 9px;overflow:hidden}
.tp .fr:before,.tp .fr:after{content:"";position:absolute;left:10px;right:10px;height:8px;z-index:2;background:radial-gradient(circle at 5px 4px,rgba(0,0,0,.65) 2.6px,transparent 3.4px) 0 0/16px 8px repeat-x}
.tp .fr:before{top:7px}.tp .fr:after{bottom:7px}
.tp .fr .ph{position:relative;width:100%;height:100%;border-radius:12px;overflow:hidden;background:#000}
.tp .fr .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.72)),linear-gradient(160deg,color-mix(in srgb,var(--pu) 30%,transparent),transparent 50%)}
.tp .fr b{position:absolute;left:14px;right:14px;bottom:14px;z-index:3;font:400 clamp(.9rem,1.2vw,1.1rem)/1.2 var(--disp);letter-spacing:-.02em;color:#fff}
.tp .fr b small{display:block;font:600 .66rem 'Plus Jakarta Sans',sans-serif;letter-spacing:.08em;color:var(--tx);margin-bottom:4px}

/* services: zig-zag rows with a photo window and detail chips */
.tp .svc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr);gap:clamp(28px,6vw,100px);align-items:center}
.tp .svc.rev .vis{order:-1}
.tp .svc .n{display:block;font:300 clamp(3rem,6vw,5.6rem)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.2px rgba(255,255,255,.42);margin-bottom:10px}
.tp .svc h2{max-width:14em}
.tp .svc .lead{margin-top:20px;color:var(--soft);max-width:54ch}
.tp .grp{margin-top:26px}
.tp .grp h3{font:700 .72rem 'Plus Jakarta Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--tx);margin-bottom:10px}
.tp .grp ul{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.tp .grp li{padding:8px 15px;border-radius:99px;font-size:.85rem;font-weight:600;color:#fff;background:linear-gradient(140deg,rgba(255,255,255,.14),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.1)}
.tp .more{display:inline-block;margin-top:24px;font-weight:700;font-size:.92rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
.tp .vis{position:relative;aspect-ratio:4/5;border-radius:36px;padding:12px}
.tp .vis .ph{position:relative;width:100%;height:100%;border-radius:26px;overflow:hidden;background:#000}
.tp .vis .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(170deg,rgba(255,255,255,.16),transparent 40%,color-mix(in srgb,var(--pk) 30%,transparent))}
.tp .vis .tag2{position:absolute;z-index:3;left:-14px;bottom:34px;padding:12px 20px;border-radius:99px;font:500 .78rem var(--disp);letter-spacing:-.01em;animation:ex-f 7s ease-in-out infinite}
.tp .svc.rev .vis .tag2{left:auto;right:-14px}
@keyframes ex-f{50%{transform:translateY(-10px)}}

/* how we work: five columns on a glowing line */
.tp .flow{position:relative;--p:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:56px;padding-top:34px}
.tp .flow:before,.tp .flow:after{content:"";position:absolute;left:0;right:0;top:9px;height:2px;background:rgba(255,255,255,.18)}
.tp .flow:after{background:linear-gradient(90deg,var(--b1),var(--tx));box-shadow:0 0 14px var(--b1);transform-origin:0 50%;transform:scaleX(var(--p))}
.tp .flow li{position:relative;list-style:none;padding:26px 22px 28px;border-radius:26px;display:flex;flex-direction:column;gap:8px}
.tp .flow li:nth-child(even){margin-top:30px}
.tp .flow li:before{content:"";position:absolute;left:24px;top:-31px;width:14px;height:14px;border-radius:50%;background:#000;border:3px solid var(--tx);box-shadow:0 0 0 7px rgba(0,0,0,.55)}
.tp .flow li:nth-child(even):before{top:-61px}
.tp .flow .k{font:300 1.9rem/1 var(--disp);letter-spacing:-.05em;color:var(--tx)}
.tp .flow h3{font-size:clamp(1.05rem,1.4vw,1.3rem)}.tp .flow p{color:var(--soft);font-size:.9rem}

/* in-house: three joined panels */
.tp .own{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .own a,.tp .own div{position:relative;display:flex;flex-direction:column;gap:10px;padding:clamp(24px,2.6vw,36px);border-radius:30px;min-height:230px}
.tp .own h3{font-size:clamp(1.15rem,1.7vw,1.6rem)}.tp .own p{color:var(--soft);font-size:.94rem}
.tp .own em{margin-top:auto;font-style:normal;font-weight:700;font-size:.9rem;color:var(--tx);text-decoration:underline;text-underline-offset:5px}
@media(hover:hover){.tp .own a{transition:transform .4s}.tp .own a:hover{transform:translateY(-6px)}}

/* past work gallery (shown only when PROJECTS has items) */
.tp .gal{columns:3;column-gap:14px;margin-top:40px}
.tp .gal figure{position:relative;margin:0 0 14px;overflow:hidden;border-radius:26px;padding:8px;break-inside:avoid;aspect-ratio:4/5}
.tp .gal figure:nth-child(3n+2){aspect-ratio:1/1}.tp .gal figure:nth-child(3n){aspect-ratio:4/3}
.tp .gal .ph{position:relative;width:100%;height:100%;border-radius:19px;overflow:hidden;background:#000}
.tp .gal .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(0,0,0,.78))}
.tp .gal figcaption{position:absolute;left:22px;right:22px;bottom:20px;z-index:3;font-size:.8rem;font-weight:600;line-height:1.4;color:#fff}
.tp .gal figcaption b{display:block;font:400 1rem var(--disp);letter-spacing:-.02em}

/* budget and brief: two panels side by side */
.tp .bb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .bb>div{padding:clamp(26px,3.2vw,46px);border-radius:34px}
.tp .bb h3{font-size:clamp(1.2rem,2vw,1.8rem)}.tp .bb p{color:var(--soft);margin-top:10px;font-size:.95rem}
.tp .bb ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;list-style:none;margin:22px 0 0;padding:0}
.tp .bb li{padding:14px 16px;border-radius:16px;font-weight:700;font-size:.9rem;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.08)}

/* faq: 2 x 2 question cards */
.tp .qa{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:40px}
.tp .qa article{position:relative;overflow:hidden;padding:clamp(24px,2.8vw,38px);border-radius:30px}
.tp .qa article:nth-child(even){margin-top:30px}
.tp .qa .q{position:absolute;right:18px;top:-18px;font:300 7rem/1 var(--disp);letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1.2px rgba(255,255,255,.22);pointer-events:none}
.tp .qa h3{position:relative;font:700 1.08rem/1.4 'Plus Jakarta Sans',sans-serif;letter-spacing:0;max-width:92%}
.tp .qa p{position:relative;margin-top:12px;color:var(--soft);font-size:.95rem}

@media(max-width:1100px){.tp .flow{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:50px}.tp .flow li:nth-child(even){margin-top:0}.tp .flow li:nth-child(even):before{top:-31px}.tp .flow:before,.tp .flow:after{display:none}.tp .dv4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){
 .tp .hero{padding:96px 0 40px;min-height:0}.tp .hero .txt{padding-inline:20px}
 .tp h1{font-size:clamp(1.8rem,7.4vw,3rem)}
 .tp .svc{grid-template-columns:minmax(0,1fr)}.tp .svc.rev .vis{order:0}.tp .vis{aspect-ratio:5/4}
 .tp .vis .tag2,.tp .svc.rev .vis .tag2{left:14px;right:auto;bottom:24px}
 .tp .own a,.tp .own div{min-height:0}.tp .own,.tp .bb,.tp .qa{grid-template-columns:minmax(0,1fr)}.tp .qa article:nth-child(even){margin-top:0}
 .tp .gal{columns:2}
}
@media(max-width:640px){
 .tp .flow{grid-template-columns:minmax(0,1fr);gap:14px;padding-top:0;margin-top:40px}.tp .flow:before,.tp .flow:after{display:block;left:6px;right:auto;top:8px;bottom:8px;width:2px;height:auto}.tp .flow:after{transform-origin:50% 0;transform:scaleY(var(--p))}
 .tp .flow li{margin-left:34px}.tp .flow li:before,.tp .flow li:nth-child(even):before{left:-35px;top:26px;width:12px;height:12px}
 .tp .bb ul,.tp .dv4.two{grid-template-columns:minmax(0,1fr)}
 .tp .gal{columns:1}
 .tp .qa .q{font-size:5rem}
}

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

export default function InfluservExperiences() {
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
    const flow = q(".flow");
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const lite = innerWidth <= 900 || matchMedia("(pointer: coarse)").matches, k = calm ? 1 : 1 - Math.exp(-dt * (lite ? 9 : 4.6)), vh = innerHeight, s = calm ? 0 : (now - t0) / 1000;
      const box = el.getBoundingClientRect();
      if (box.bottom > 0 && box.top < vh && !document.hidden) {
        ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5;
        const fr = flow.getBoundingClientRect(); const mob = innerWidth <= 640; flow.style.setProperty("--p", cl(((vh * 0.65 - fr.top) / fr.height)).toFixed(3));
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
          <div className="txt">
            <nav className="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Influserv Experiences</li></ol></nav>
            <h1>Fashion shows, ad films and <em>brand events</em></h1>
            <p className="intro">Influserv Experiences is the events and production division of Influserv Collective. We are fashion show organisers, an ad film production team and an event management company in Kochi, producing fashion shows, ad films, brand launch events, celebrity campaigns and photoshoots across India. We take each project from first idea to final delivery, with talent from our own roster and media coverage through Influserv Social.</p>
            <div className="row">
              <a href="/contact?type=brand" className="btn">Plan your event with us →</a>
              {PROJECTS.length > 0 && <a href="#past" className="btn o">See past work ↓</a>}
            </div>
          </div>
          <div className="film" aria-hidden="true">
            <ul>{[0, 1].map((k) => REEL.map(([t, im], i) => (
              <li className="gl fr" key={t + k}><div className="ph"><img className="fill" src={U(IM[im], 600)} alt="" width="600" height="800" loading={k ? "lazy" : "eager"} /></div><b><small>0{i + 1}</small>{t}</b></li>
            )))}</ul>
          </div>
        </section>

        {/* SERVICES */}
        {SERVICES.map(([t, d, groups, link, im, tag], i) => (
          <section className={"sec svc" + (i % 2 ? " rev" : "")} id={["fashion-shows", "ad-films", "brand-events", "celebrity-campaigns", "photoshoots"][i]} key={t} data-k={[3, 5, 1, 6, 2][i]} data-g={[.7, .6, .8, .9, .6][i]} data-x={i % 2 ? "-.5" : ".5"}>
            <div>
              <span className="n" aria-hidden="true">0{i + 1}</span>
              <h2 className="fo">{t}</h2>
              <p className="lead">{d}</p>
              {groups.map(([gt, items]) => <div className="grp" key={gt}><h3>{gt}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
              {link && <a className="more" href={link[0]}>{link[1]} →</a>}
            </div>
            <div className="gl vis rise"><div className="ph"><img className="fill" src={U(IM[im], 900)} alt="" width="900" height="1125" loading="lazy" /></div><span className="gl tag2">{tag}</span></div>
          </section>
        ))}

        {/* HOW WE WORK */}
        <section className="sec" id="how" data-k="4" data-g=".8">
          <h2 className="fo">How we work</h2>
          <p className="sub">Five steps from first call to final delivery.</p>
          <ol className="flow">
            {STEPS.map(([t, d], i) => <li className="gl rise" key={t}><span className="k">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </section>

        {/* IN-HOUSE */}
        <section className="sec" id="inhouse" data-k="0" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "15em" }}>One connected team, on stage and online</h2>
          <p className="sub">Every project draws on the other Influserv Collective divisions, so casting, coverage and delivery stay in one place.</p>
          <div className="own">
            <a className="gl rise" href="/talent-management"><h3>Talent from our own network</h3><p>Models, hosts, actors and influencers come from Influserv Talents and our Talent Management network, so casting is handled in-house.</p><em>Explore casting →</em></a>
            <a className="gl rise" href="/social"><h3>Media coverage</h3><p>Live coverage and campaign reach through Influserv Social.</p><em>Explore influencer marketing →</em></a>
            <a className="gl rise" href="/academy"><h3>Fresh faces for the runway</h3><p>Selected Talent Academy students may be introduced to runway slots at our fashion shows.</p><em>Explore the academy →</em></a>
          </div>
        </section>

        {/* PAST WORK */}
        {PROJECTS.length > 0 && (
          <section className="sec" id="past" data-k="3" data-g=".6">
            <h2 className="fo">Past work</h2>
            <div className="gal">{PROJECTS.map((p) => (
              <figure className="gl rise" key={p.title}><div className="ph"><img className="fill" src={p.img} alt={p.alt} loading="lazy" /></div><figcaption><b>{p.title}</b>{p.brand} · {p.city} · {p.when}</figcaption></figure>
            ))}</div>
          </section>
        )}

        {/* BUDGET AND BRIEF */}
        <section className="sec" id="plan" data-k="6" data-g=".8">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Planning a show? Here is what shapes the plan</h2>
          <div className="bb">
            <div className="gl rise"><h3>What shapes the cost of a fashion show</h3><p>A small showcase costs far less than a multi-day fashion week.</p><ul>{COST.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="gl rise"><h3>What to share with us</h3><p>Share your date, city and budget, and we'll send a costed plan.</p><ul>{BRIEF.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        {/* OTHER DIVISIONS */}
        <section className="sec" id="divisions" data-k="2" data-g=".7">
          <h2 className="fo" style={{ maxWidth: "16em" }}>Four more divisions, one connected team</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <div className="dv4 two">{DIVS.filter(([n]) => n !== "Influserv Experiences").map(([n, t, tags, href, link]) => (
            <article className="gl rise" key={n}><h3>{n}</h3><p>{t}</p><ul>{tags.map((x) => <li key={x}>{x}</li>)}</ul><a href={href}>{link} →</a></article>
          ))}</div>
        </section>

        {/* FAQ */}
        <section className="sec" id="faq" data-k="1" data-g=".6">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="qa">{FAQ.map(([qq, a]) => (
            <article className="gl rise" key={qq}><span className="q" aria-hidden="true">?</span><h3>{qq}</h3><p>{a}</p></article>
          ))}</div>
        </section>

        {/* CLOSING CALL */}
        <section className="sec last" id="start" data-k="6" data-g=".9">
          <div className="gl rise">
            <h2>Planning a show, shoot or launch?</h2>
            <p>Tell us what you have in mind and we'll send ideas and a plan.</p>
            <div className="row"><a href="/contact?type=brand" className="btn">Plan your event with us →</a></div>
          </div>
        </section>
      </main>
    </div>
  );
}