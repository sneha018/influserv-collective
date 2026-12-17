import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Mail } from "lucide-react";

/* FOOTER for the whole site, made for the glass home page.
   A huge dome of glass rises from the bottom of the page, and the pink and purple ribbon runs along its edge.
   Uses react-router-dom + lucide-react, like the rest of your site. Pass onOpenInquiry to open your inquiry modal.
   Text and links follow the SEO & Content document of 11 Dec 2026. All styles start with .gf, so they cannot change your pages. */

const EMAIL = "talent@influservcollective.com";
const WHATSAPP = "https://wa.me/917025083904";
const INSTAGRAM = "https://www.instagram.com/influservcollective/";
const ADDRESS = ""; // [CONFIRM] full office address. Shown only when filled in. Must match your Google Business Profile.
const PHONE = ""; // [CONFIRM] shown only when filled in
const LOGO = "/videos/logos/Untitled-3-01.png";
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // same colours as Home.jsx

const SERVICES = [["Influencer Marketing", "/social"], ["Artist Management", "/talent"], ["Casting & Bookings", "/talent-management"], ["Modelling Academy", "/academy"], ["Fashion Shows & Events", "/experiences"]];
const EXPLORE = [["Home", "/"], ["About", "/about"], ["Creators", "/creators"], ["Contact", "/contact"]];

const CSS = `
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.gf{--disp:Unbounded,sans-serif;--soft:rgba(255,255,255,.8);--dw:132vw;--dt:clamp(120px,12.5vw,200px);--dh:30vw;position:relative;isolation:isolate;overflow:hidden;background:#000;color:#fff;padding:calc(var(--dt) + clamp(50px,5vw,84px)) 24px 30px;text-align:center;font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.gf) *{box-sizing:border-box;margin:0;padding:0}:where(.gf) a{color:inherit;text-decoration:none}:where(.gf) ul{list-style:none}:where(.gf) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.gf :focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:10px}
.gf canvas{-webkit-mask-image:linear-gradient(180deg,transparent,#000 110px);mask-image:linear-gradient(180deg,transparent,#000 110px);position:absolute;inset:0;z-index:-2;width:100%;height:100%;pointer-events:none}
/* the dome */
.gf .dome{position:absolute;z-index:-1;left:50%;top:var(--dt);bottom:-40px;width:var(--dw);margin-left:calc(var(--dw)/-2);border-radius:50% 50% 0 0/var(--dh) var(--dh) 0 0;transform:translateY(var(--up,0px));
 background:radial-gradient(520px circle at var(--gx,50%) var(--gy,-200px),rgba(255,255,255,.13),transparent 70%),linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 170px,rgba(255,255,255,0) 340px),linear-gradient(180deg,transparent 30%,rgba(0,0,0,.62)),linear-gradient(90deg,color-mix(in srgb,var(--pk) 12%,transparent),color-mix(in srgb,var(--pu) 16%,transparent)),rgba(5,1,10,.56);
 -webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 22px 60px -16px color-mix(in srgb,var(--pk) 46%,transparent),inset 0 0 0 1px rgba(255,255,255,.08)}
.gf .logo{display:inline-flex;align-items:center;justify-content:center;min-height:50px}.gf .logo img{height:50px;width:auto;object-fit:contain}.gf .logo span{display:none;font:400 1.5rem/1.2 var(--disp);letter-spacing:-.04em}
.gf .line{max-width:66ch;margin:18px auto 0;color:var(--soft);text-wrap:balance}
/* services, as large type */
.gf .big{display:flex;flex-wrap:wrap;justify-content:center;gap:.1em 1.15em;max-width:23.5em;margin:clamp(30px,3.2vw,50px) auto;font:300 clamp(1.5rem,3.3vw,3.6rem)/1.34 var(--disp);letter-spacing:-.05em}
.gf .big a{position:relative;display:block;transition:opacity .35s}
.gf .big a:after{content:"";position:absolute;left:0;right:0;bottom:.08em;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--pk),var(--pu));transform:scaleX(0);transform-origin:0 50%;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
/* the bar */
.gf .dock{display:inline-flex;align-items:center;gap:4px;padding:8px;border-radius:99px;background:linear-gradient(140deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 45%),rgba(8,2,16,.34);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.12),0 30px 60px -30px #000}
.gf .dock ul{display:flex}.gf .dock li a{display:block;padding:12px 20px;border-radius:99px;font-weight:600;transition:background .3s}
.gf .ic{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);transition:background .3s}.gf .ics{display:flex;gap:6px;margin:0 8px}
.gf .btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:10px 28px;border-radius:99px;font-weight:700;font-size:.95rem;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s}
.gf .info{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 34px;margin-top:30px;font-weight:600}.gf address{font-style:normal}
.gf .end{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;max-width:1500px;margin:clamp(26px,3vw,44px) auto 0;font-size:.9rem;color:var(--soft)}.gf .end p:first-child{text-align:left}.gf .end p:last-child{text-align:right}
.gf time{font-variant-numeric:tabular-nums;color:#fff;font-weight:600;margin-left:8px}
.gf .up{width:58px;height:58px;color:#fff;background:linear-gradient(140deg,rgba(255,255,255,.24),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.14);transition:transform .3s}
@media(hover:hover){.gf .big:hover a{opacity:.34}.gf .big a:hover{opacity:1}.gf .big a:hover:after{transform:none}.gf .dock li a:hover,.gf .ic:hover{background:rgba(255,255,255,.16)}.gf .btn:hover{filter:brightness(1.18)}.gf .info a:hover{color:var(--tx)}.gf .up:hover{transform:translateY(-5px)}}
.gf .big a:focus-visible:after{transform:none}
@media(max-width:900px){.gf{--dw:190vw;--dh:52vw;padding-inline:18px}
 .gf .big{flex-direction:column;align-items:center;gap:.05em;font-size:clamp(1.42rem,6.5vw,2.9rem);line-height:1.6}
 .gf .dock{display:flex;flex-wrap:wrap;justify-content:center;max-width:470px;margin-inline:auto;border-radius:34px;padding:12px;gap:12px}.gf .dock ul{width:100%;justify-content:space-between}.gf .dock li a{padding:11px clamp(8px,2.6vw,18px)}.gf .ics{margin:0}.gf .btn{flex:1 1 220px}
 .gf .info{flex-direction:column;align-items:center}.gf .info a{overflow-wrap:anywhere}
 .gf .end{grid-template-columns:1fr;justify-items:center;gap:12px}.gf .end p:first-child,.gf .end p:last-child{text-align:center}.gf .end .up{order:-1}}
@media(prefers-reduced-motion:reduce){.gf *{transition:none!important}}
`;

/* The ribbon, bent along the edge of the dome. It stops drawing when the footer is off screen. */
const VERT = `attribute vec3 a;uniform float T;uniform vec2 R,E,C,P;uniform vec3 C0,C1;varying vec4 v;
void main(){float s=a.x,t=a.y,r=a.z,c=s-.5,g=mix(3.35,-.21,t),w=g*2.6+T*.22;
float o=c*(.16+.84*cos(w+s*1.3))*R.y*.36+sin(g*4.-T*.25)*R.y*.018;vec2 n=normalize(vec2(cos(g)*E.y,sin(g)*E.x));
vec2 p=C+vec2(cos(g)*E.x,sin(g)*E.y)+n*o+P*R.y*(.01+.05*s);gl_Position=vec4(p/R*2.-1.,0.,1.);
float k=pow(max(0.,sin(t*7.-T*.55+r*6.2832)),26.),l=.17+.24*r+.6*k;vec3 q=mix(C0,C1,clamp(s*.75+.35*sin(g*2.+T*.2)+.12,0.,1.));v=vec4(mix(q,vec3(1.),k*.4)*l,l);}`;
const FRAG = "precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}";
function ribbon(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }); if (!gl) return null;
  const S = innerWidth < 900 ? 80 : 160, N = 150, pts = new Float32Array(S * N * 3), ix = new Uint16Array(S * (N - 1) * 2); let p = 0, q = 0;
  for (let s = 0; s < S; s++) for (let t = 0; t < N; t++) { pts[p++] = s / (S - 1); pts[p++] = t / (N - 1); pts[p++] = Math.abs((Math.sin(s * 127.1) * 43758.5453) % 1); if (t) { ix[q++] = s * N + t - 1; ix[q++] = s * N + t; } }
  const pr = gl.createProgram(); [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([k, c]) => { const sh = gl.createShader(k); gl.shaderSource(sh, c); gl.compileShader(sh); gl.attachShader(pr, sh); });
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  const u = {}; ["T", "R", "E", "C", "P", "C0", "C1"].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); }); const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  gl.uniform3fv(u.C0, rgb(BRAND.pink)); gl.uniform3fv(u.C1, rgb(BRAND.purple)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
  return (t, o) => {
    const d = Math.min(devicePixelRatio || 1, 1.5), W = canvas.clientWidth, H = canvas.clientHeight, w = Math.round(W * d), h = Math.round(H * d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(u.T, t); gl.uniform2f(u.R, W, H); gl.uniform2f(u.E, o.rx, o.ry); gl.uniform2f(u.C, W / 2, H - o.top - o.ry); gl.uniform2f(u.P, o.x, o.y);
    gl.drawElements(gl.LINES, ix.length, gl.UNSIGNED_SHORT, 0);
  };
}

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false })); f(); const i = setInterval(f, 1000); return () => clearInterval(i); }, []);
  return <time>{t}</time>;
}

export default function Footer({ onOpenInquiry }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current, cv = el.querySelector("canvas"), dome = el.querySelector(".dome");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now(), m = { x: 0, y: 0, sx: 0, sy: 0 };
    let draw = null, ready = false, raf = 0, seen = false, up = -1;
    const frame = (now) => {
      m.sx += (m.x - m.sx) * 0.05; m.sy += (m.y - m.sy) * 0.05;
      // the dome rises as the footer scrolls in
      const b = el.getBoundingClientRect(), vh = innerHeight, left = Math.min(1, Math.max(0, (b.bottom - vh) / Math.max(1, Math.min(b.height, vh) * 0.85))), to = calm ? 0 : left * left * 170;
      up = up < 0 ? to : up + (to - up) * 0.12; dome.style.setProperty("--up", up.toFixed(1) + "px");
      if (draw) draw(calm ? 6 : 6 + (now - t0) / 1000, { rx: dome.offsetWidth / 2, ry: parseFloat(getComputedStyle(dome).borderTopLeftRadius.split(" ")[1]) || b.width * 0.3, top: dome.offsetTop + up, x: m.sx, y: m.sy });
      raf = seen && !calm ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (seen && !raf) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !ready) { ready = true; draw = ribbon(cv); } wake(); }, { rootMargin: "120px" });
    io.observe(el);
    const move = (e) => {
      if (e.pointerType === "touch") return;
      const b = el.getBoundingClientRect(), d = dome.getBoundingClientRect(); m.x = ((e.clientX - b.left) / b.width) * 2 - 1; m.y = 1 - ((e.clientY - b.top) / b.height) * 2;
      dome.style.setProperty("--gx", e.clientX - d.left + "px"); dome.style.setProperty("--gy", e.clientY - d.top + "px"); // light on the glass follows the cursor
    };
    el.addEventListener("pointermove", move); addEventListener("resize", wake);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); removeEventListener("resize", wake); };
  }, []);

  const ask = (e) => { if (onOpenInquiry) { e.preventDefault(); onOpenInquiry(null); } };

  return (
    <footer className="gf" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      <canvas aria-hidden="true" /><div className="dome" aria-hidden="true" />

      <Link className="logo" to="/" aria-label="Influserv Collective home"><img src={LOGO} alt="Influserv Collective" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} /><span>Influserv Collective</span></Link>
      <p className="line">Influserv Collective is a talent management, modelling and influencer marketing agency building India's talent, media and creative ecosystem. Five divisions, one connected team.</p>

      <nav aria-label="Services"><ul className="big">{SERVICES.map(([n, to]) => <li key={to}><Link to={to}>{n}</Link></li>)}</ul></nav>

      <div className="dock">
        <nav aria-label="Explore" style={{ display: "contents" }}><ul>{EXPLORE.map(([n, to]) => <li key={to}><Link to={to}>{n}</Link></li>)}</ul></nav>
        <div className="ics">
          <a className="ic" href={INSTAGRAM} target="_blank" rel="me noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.3" cy="6.7" r=".7" fill="currentColor" /></svg></a>
          <a className="ic" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.4 20.6l1.3-4.4a8.6 8.6 0 1 1 3.3 3.2z" /><path d="M9 8.3c-.5 2.9 3.2 6.800 6.400 6.600.9-.1 1.400-1 1.200-1.500l-1.900-.9-1 1c-1.300-.5-2.400-1.600-3-2.900l1-1-.900-1.900c-.6-.2-1.600.1-1.800.6z" fill="currentColor" stroke="none" /></svg></a>
          <a className="ic" href={`mailto:${EMAIL}`} aria-label={"Email " + EMAIL} title={EMAIL}><Mail size={20} strokeWidth={1.8} /></a>
        </div>
        <Link className="btn" to="/contact" onClick={ask}>Contact our talent agency</Link>
      </div>

      <div className="info"><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{PHONE && <a href={"tel:" + PHONE.replace(/[^+\d]/g, "")}>{PHONE}</a>}{ADDRESS && <address>{ADDRESS}</address>}</div>

      <div className="end">
        <p>© {new Date().getFullYear()} Influserv Social Ventures Private Limited.</p>
        <button type="button" className="ic up" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={22} /></button>
        <p>Kerala, India · IST<Clock /></p>
      </div>
    </footer>
  );
}