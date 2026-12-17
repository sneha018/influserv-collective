import { useEffect, useRef, useState } from "react";

/* LOADER for the glass site. Light threads gather into a ring, the logo clears inside the glass,
   then the glass opens up and the page is behind it.
   Put <Loader /> once in App.jsx, next to your Navbar. It shows once per visit, not on every page change.
   Plain React, no extra libraries. All styles start with .ld. */

const LOGO = "/videos/logos/Untitled-3-01.png";
const BRAND = { pink: "#F2579A", purple: "#8A3FFC" };
const MIN = 1900; // shortest time on screen, in milliseconds
const MAX = 3500; // it always opens by this time, even on slow internet

const CSS = `
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
.ld{--d:min(52vw,270px);position:fixed;inset:0;z-index:999;overflow:hidden;color:#fff;animation:ld-safe .4s 9s forwards}
@keyframes ld-safe{to{opacity:0;visibility:hidden}}
.ld .bk{position:absolute;inset:0;background:#000}.ld canvas{position:absolute;inset:0;width:100%;height:100%}
.ld .gl{position:absolute;left:50%;top:50%;width:var(--d);height:var(--d);margin:calc(var(--d)/-2) 0 0 calc(var(--d)/-2);border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 32% 22%,rgba(255,255,255,.26),transparent 46%),linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.02) 45%,rgba(138,63,252,.2)),rgba(8,2,16,.4);-webkit-backdrop-filter:blur(18px) saturate(1.7);backdrop-filter:blur(18px) saturate(1.7);box-shadow:inset 0 2px 3px rgba(255,255,255,.7),inset 0 -22px 50px -10px rgba(242,87,154,.6),inset 0 0 0 1px rgba(255,255,255,.2),0 30px 80px rgba(0,0,0,.6)}
.ld .lg{width:68%;display:grid;place-items:center;filter:blur(var(--b,16px));opacity:var(--o,.15);transform:scale(var(--z,1.12))}
.ld .lg img{width:100%;height:auto;max-height:calc(var(--d)*.46);object-fit:contain;display:block}.ld .lg span{display:none;font:400 calc(var(--d)*.125)/1 Unbounded,sans-serif;letter-spacing:-.05em}
.ld svg{position:absolute;inset:-9px;width:calc(100% + 18px);height:calc(100% + 18px);transform:rotate(-90deg);overflow:visible}
.ld circle{fill:none;stroke-width:1.1;stroke-linecap:round}
/* the edge of the glass while it opens */
.ld .rim{position:absolute;left:50%;top:50%;border-radius:50%;opacity:0;pointer-events:none;box-shadow:inset 0 0 0 2px rgba(255,255,255,.75),inset 0 0 60px 8px rgba(242,87,154,.75),0 0 70px 12px rgba(138,63,252,.7)}
/* small loader between pages */
.ld-p{min-height:100vh;display:grid;place-items:center;background:#000}
.ld-p i{width:74px;height:74px;border-radius:50%;background:conic-gradient(from 0deg,transparent 12%,#8A3FFC 55%,#F2579A 88%,#fff);-webkit-mask:radial-gradient(circle,transparent 32px,#000 33px);mask:radial-gradient(circle,transparent 32px,#000 33px);animation:ld-r 1s linear infinite}
@keyframes ld-r{to{transform:rotate(1turn)}}
`;

const VERT = `attribute vec3 a;uniform float T,A,M,S;uniform vec3 C0,C1;varying vec4 v;
void main(){float s=a.x,t=a.y,r=a.z,c=s-.5,m=smoothstep(r*.5,r*.5+.5,M),g=t*6.2832+T*.5;
float w=t*4.2+T*.5;vec2 far=vec2(mix(-1.35,1.35,t)*A,.5*sin(t*3.6-T*.4+s*2.)+c*(.5+1.5*cos(w+s*1.5)));
float o=S*(1.2+c*.5*sin(g*2.+T*.7+s*1.4)+c*.08);vec2 p=mix(far,vec2(cos(g),sin(g))*o,m);
gl_Position=vec4(p.x/A,p.y,0.,1.);float e=smoothstep(0.,.16,t)*smoothstep(1.,.84,t),k=pow(max(0.,sin(t*6.2832-T*1.6+r*1.5)),22.);
float l=mix(e,1.,m)*(.15+.22*r+.5*k);vec3 q=mix(C0,C1,clamp(s*.75+.35*sin(t*6.2832+T*.4)+.12,0.,1.));v=vec4(mix(q,vec3(1.),k*.35)*l,l);}`;
const FRAG = "precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}";
function threads(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true }); if (!gl) return null;
  const S = innerWidth < 900 ? 80 : 150, N = 150, pts = new Float32Array(S * N * 3), ix = new Uint16Array(S * (N - 1) * 2); let p = 0, q = 0;
  for (let s = 0; s < S; s++) for (let t = 0; t < N; t++) { pts[p++] = s / (S - 1); pts[p++] = t / (N - 1); pts[p++] = Math.abs((Math.sin(s * 127.1) * 43758.5453) % 1); if (t) { ix[q++] = s * N + t - 1; ix[q++] = s * N + t; } }
  const pr = gl.createProgram(); [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([k, c]) => { const sh = gl.createShader(k); gl.shaderSource(sh, c); gl.compileShader(sh); gl.attachShader(pr, sh); });
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(pr, n), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), T = u("T"), A = u("A"), M = u("M"), R = u("S");
  gl.uniform3fv(u("C0"), rgb(BRAND.pink)); gl.uniform3fv(u("C1"), rgb(BRAND.purple)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
  return (t, m, r) => {
    const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(T, t); gl.uniform1f(A, w / h); gl.uniform1f(M, m); gl.uniform1f(R, (r * 2) / canvas.clientHeight); gl.drawElements(gl.LINES, ix.length, gl.UNSIGNED_SHORT, 0);
  };
}

const seen = () => { try { return sessionStorage.getItem("influserv-loaded") === "1"; } catch { return false; } };

/* always: show it on every refresh, useful while you are testing */
export default function Loader({ always = false }) {
  const root = useRef(null), [gone, setGone] = useState(() => !always && seen());

  useEffect(() => {
    if (gone) return;
    const el = root.current, q = (s) => el.querySelector(s), glass = q(".gl"), rim = q(".rim"), ring = q(".pr"), logo = q(".lg"), html = document.documentElement, was = html.style.overflow;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, draw = calm ? null : threads(q("canvas")), t0 = performance.now();
    html.style.overflow = "hidden"; // the page stays still behind the loader
    let raf = 0, ready = false, p = 0, last = t0, out = 0;
    const loaded = new Promise((ok) => (document.readyState === "complete" ? ok() : addEventListener("load", ok, { once: true })));
    Promise.race([Promise.all([loaded, document.fonts ? document.fonts.ready : 0]), new Promise((ok) => setTimeout(ok, MAX - 700))]).then(() => { ready = true; });

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000), t = now - t0; last = now;
      const to = ready ? Math.min(1, t / (MIN - 250)) : Math.min(0.86, t / MIN); // waits near the end until the page is really ready
      p += (to - p) * (1 - Math.exp(-dt * 9)); if (to === 1 && p > 0.995) p = 1;
      const r = glass.offsetWidth / 2, c = Math.max(0, Math.min(1, (p - 0.25) / 0.7));
      ring.style.strokeDashoffset = 1 - p; logo.style.setProperty("--b", (1 - c) * 16 + "px"); logo.style.setProperty("--o", 0.15 + 0.85 * c); logo.style.setProperty("--z", 1.12 - 0.12 * c);
      if (p === 1 && t > MIN && !out) out = now;
      const x = out ? Math.min(1, (now - out) / (calm ? 350 : 1100)) : 0, e = x * x * x * (x * (6 * x - 15) + 10);
      if (draw) draw(t / 1000 + 2, Math.min(1, p * 1.25), r * (1 + e * 5));
      if (out) {
        if (calm) el.style.opacity = 1 - x;
        else { // the glass opens: a round hole grows and the page shows through it
          const hole = e * Math.hypot(innerWidth, innerHeight) * 0.56, mask = `radial-gradient(circle at 50% 50%,transparent ${hole}px,#000 ${hole + 1.5}px)`;
          ["bk", "cv"].forEach((n) => { const s = q("." + n).style; s.webkitMaskImage = mask; s.maskImage = mask; });
          glass.style.opacity = Math.max(0, 1 - x * 4); glass.style.transform = `scale(${1 + e * 1.6})`;
          rim.style.width = rim.style.height = hole * 2 + "px"; rim.style.transform = "translate(-50%,-50%)"; rim.style.opacity = Math.min(1, x * 5) * (1 - Math.max(0, x - 0.75) * 4);
        }
        el.style.pointerEvents = "none";
        if (x > 0.35) html.style.overflow = was;
        if (x === 1) { try { sessionStorage.setItem("influserv-loaded", "1"); } catch { /* private window */ } setGone(true); return; }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); html.style.overflow = was; };
  }, [always]);

  if (gone) return null;
  return (
    <div className="ld" ref={root} role="status" aria-label="Loading">
      <style>{CSS}</style>
      <div className="bk" /><canvas className="cv" aria-hidden="true" />
      <div className="gl">
        <svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ld-g" x1="0" y1="0" x2="1" y2="1"><stop stopColor={BRAND.purple} /><stop offset=".6" stopColor={BRAND.pink} /><stop offset="1" stopColor="#fff" /></linearGradient></defs><circle cx="50" cy="50" r="49" stroke="rgba(255,255,255,.14)" /><circle className="pr" cx="50" cy="50" r="49" stroke="url(#ld-g)" pathLength="1" strokeDasharray="1" strokeDashoffset="1" /></svg>
        <div className="lg"><img src={LOGO} alt="" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} /><span>Influserv</span></div>
      </div>
      <div className="rim" aria-hidden="true" />
    </div>
  );
}

/* Optional: a small ring for page changes, if you load pages with React.lazy:
   <Suspense fallback={<PageLoader />}> ... </Suspense> */
export function PageLoader() {
  return <div className="ld-p" role="status" aria-label="Loading"><style>{CSS}</style><i /></div>;
}