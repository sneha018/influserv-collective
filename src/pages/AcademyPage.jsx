import { useEffect, useRef, useState } from "react";

/* INFLUSERV TALENT ACADEMY page content only (no header / footer).
   Same family as Home / Social / Talents / Talent Management: black / pink / white, Anton + Plus Jakarta.
   Content is from the Influserv company profile. Photo-led: replace the Unsplash placeholders with your own.
   Plain React, no extra libraries. Pass onOpenInquiry to open your inquiry modal. */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap');
:root{--pk:#F2579A;--bl:#FFDCEA;--an:Anton,'Plus Jakarta Sans',sans-serif;--sf:'Instrument Serif',serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:#050505;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}button{font:inherit}
:focus-visible{outline:3px solid var(--pk);outline-offset:3px}
.pad{padding-inline:clamp(18px,4.5vw,64px)}.sx{padding-block:110px}
h1.an,h2.an{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:99px;background:var(--pk);color:#fff;font-weight:700;font-size:.9rem;border:2px solid var(--pk);transition:.3s;cursor:pointer}
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes mq{to{transform:translateX(-50%)}}@keyframes vm{to{transform:translateY(-50%)}}

/* hero: drifting photo columns */
.ah{position:relative;height:100vh;min-height:660px;overflow:hidden;display:grid;place-items:center;text-align:center}
.vcs{position:absolute;inset:-12% 0;display:flex;gap:14px;padding-inline:14px;transform:rotate(-7deg) scale(1.18)}
.vc{flex:1;overflow:hidden}.vi{display:flex;flex-direction:column;gap:14px;animation:vm var(--du,50s) linear infinite}.vc.dn .vi{animation-direction:reverse}
.vi img{width:100%;border-radius:200px 200px 14px 14px;object-fit:cover}
.ah:after{content:"";position:absolute;inset:0;background:radial-gradient(58% 55% at 50% 50%,rgba(0,0,0,.9),rgba(0,0,0,.55) 70%,rgba(0,0,0,.8));z-index:1}
.ah .hc{position:relative;z-index:3;max-width:860px;padding:0 20px}.ah h1{margin:6px 0 20px}.ah p{max-width:52ch;margin:0 auto 28px;opacity:.82}.ah .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 34s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase}

/* not a digital marketing centre */
.nt{background:#fff;color:#0f0b12}
.nt .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.nt .xx{position:relative;display:inline-block;font:400 clamp(3rem,9vw,8rem)/1 var(--an);text-transform:uppercase;color:rgba(15,11,18,.35)}
.nt .xx:after{content:"";position:absolute;left:-2%;right:-2%;top:54%;height:.12em;background:var(--pk);transform:scaleX(0);transform-origin:left;transition:transform 1.1s cubic-bezier(.7,0,.2,1) .3s}.nt.in .xx:after{transform:none}
.nt .sm{font-size:.74rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;opacity:.55;margin-bottom:6px}
.nt ul{list-style:none}.nt li{display:flex;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid rgba(15,11,18,.18);font:400 clamp(1.8rem,3.4vw,2.8rem)/1.05 var(--an);text-transform:uppercase;opacity:0;transform:translateX(40px);transition:.8s cubic-bezier(.2,.7,.2,1);transition-delay:calc(.5s + var(--i) * .12s)}
.nt.in li{opacity:1;transform:none}.nt li:before{content:"✓";color:var(--pk);font:800 1.1rem 'Plus Jakarta Sans'}
.nt p.d{max-width:46ch;opacity:.72;margin-top:22px}

/* iris scenes */
.irs{height:760vh;position:relative;background:#050505}
.irs .st{position:sticky;top:0;height:100vh;overflow:hidden}
.sc{position:absolute;inset:0;overflow:hidden;will-change:clip-path}
.sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform}
.sc:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.1) 58%,rgba(0,0,0,.5))}
.sc .tt{position:absolute;z-index:2;left:clamp(20px,5vw,64px);right:clamp(20px,5vw,64px);bottom:8vh}
.sc .no{font:700 .72rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk);margin-bottom:6px}
.sc h3{font:400 clamp(3.6rem,13vw,12rem)/.9 var(--an);text-transform:uppercase}
.sc .in2{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-top:18px;flex-wrap:wrap}.sc p{max-width:44ch;opacity:.9}
.sc .tg{display:flex;gap:8px;flex-wrap:wrap}.sc .tg span{border:1px solid rgba(255,255,255,.6);border-radius:99px;padding:5px 14px;font-size:.76rem;font-weight:700}
.irs .hd4{position:absolute;z-index:5;top:12vh;left:clamp(20px,5vw,64px);font:700 .72rem 'Plus Jakarta Sans';letter-spacing:.24em;text-transform:uppercase}
.irs .ix{position:absolute;z-index:5;right:clamp(14px,3vw,40px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:12px}.irs .ix i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.35);transition:.4s}.irs .ix i.on{background:var(--pk);transform:scale(1.8)}

/* formats mosaic */
.fmt{background:#050505}
.mz{display:grid;grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:14px;height:min(86vh,720px);margin-top:44px}
.mt{position:relative;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:24px}
.mt:nth-child(1){grid-row:1/3}.mt:nth-child(4){grid-column:2/4}
.mt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.3s cubic-bezier(.2,.7,.2,1)}.mt:hover img{transform:scale(1.08)}
.mt:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.88),transparent 62%)}
.mt>*{position:relative;z-index:2}.mt small{font:700 .66rem 'Courier New',monospace;letter-spacing:.2em;color:var(--pk)}.mt h3{font:400 clamp(1.7rem,2.8vw,2.6rem)/1 var(--an);text-transform:uppercase;margin:4px 0}
.mt p{font-size:.88rem;opacity:0;max-height:0;transition:.5s;max-width:36ch}.mt:hover p,.mt:focus-within p{opacity:.9;max-height:80px}

/* photo booth */
.pbt{background:var(--bl);color:#0f0b12;overflow:hidden}
.pbt .g{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.pbt p{max-width:46ch;opacity:.75;margin-top:16px}
.pbt ul{list-style:none;margin-top:26px}.pbt li{padding:13px 0;border-top:1px solid rgba(15,11,18,.2);font-weight:700;display:flex;gap:14px}.pbt li:last-child{border-bottom:1px solid rgba(15,11,18,.2)}.pbt li:before{content:"+";color:var(--pk);font-weight:800}
.bth{display:flex;justify-content:center;gap:26px;padding-block:20px}
.stp{width:clamp(130px,16vw,190px);background:#fff;padding:12px 12px 22px;border-radius:6px;display:grid;gap:10px;box-shadow:0 30px 60px -20px rgba(15,11,18,.5);rotate:-3deg}.stp:nth-child(2){rotate:4deg;margin-top:46px}
.stp b{font:400 .78rem var(--an);letter-spacing:.14em;text-align:center;color:var(--pk)}
.stp img{width:100%;aspect-ratio:4/5;object-fit:cover;animation:snap 6s infinite;animation-delay:calc(var(--i) * 1.5s + var(--o,0s))}
@keyframes snap{0%{filter:brightness(3.2) grayscale(1)}7%,100%{filter:none}}

/* stairs */
.sr{background:#050505;overflow:hidden}
.sg{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;align-items:start;margin-top:56px;padding-bottom:0}
.sp{position:relative;margin-top:calc((4 - var(--i)) * 54px);opacity:0;transform:translateY(80px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i) * .12s)}.sg.in .sp{opacity:1;transform:none}
.sp .im{aspect-ratio:3/4;border-radius:18px;overflow:hidden;position:relative}.sp img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s}.sp:hover img{transform:scale(1.07)}
.sp .im:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent 55%)}
.sp .n{position:absolute;z-index:2;left:14px;bottom:8px;font:400 3.4rem/1 var(--an);color:var(--pk)}
.sp h3{font:400 1.5rem var(--an);text-transform:uppercase;margin:14px 0 4px}.sp p{font-size:.82rem;opacity:.72}
.sr .fine{margin-top:40px;max-width:60ch;font-size:.82rem;opacity:.6}

/* pathways */
.pw{background:#f4efea;color:#0f0b12}
.dr{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:44px}
.dc{position:relative;aspect-ratio:4/3;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:30px;color:#fff}
.dc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.6) brightness(.6);transition:filter .7s,transform 1.3s}.dc:hover img{filter:none;transform:scale(1.06)}
.dc:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent 60%)}
.dc>*{position:relative;z-index:2}.dc small{font-size:.66rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#FFC2DB}.dc h3{font:400 clamp(2rem,3.6vw,3rem)/1 var(--an);text-transform:uppercase;margin:6px 0 8px}.dc p{font-size:.9rem;opacity:.85;max-width:38ch}.dc b{margin-top:14px;font-size:.88rem;border-bottom:2px solid var(--pk);width:fit-content;padding-bottom:2px}
.pw .disc{margin-top:30px;display:flex;gap:16px;align-items:flex-start;max-width:70ch;padding:20px 24px;border:2px solid #0f0b12;border-radius:18px;font-weight:600}.pw .disc i{font-style:normal;font:400 1.6rem/1 var(--an);color:var(--pk)}

/* cta */
.cta{position:relative;overflow:hidden;text-align:center;padding-block:150px;background:#050505}
.cta>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4}.cta:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 50%,rgba(5,5,5,.5),#050505 85%);z-index:1}
.cta>*:not(img){position:relative;z-index:2}.cta h2{max-width:10em;margin:0 auto 22px}.cta p{max-width:48ch;margin:0 auto 30px;opacity:.82}.cta .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

@media(max-width:900px){
 .nt .g,.pbt .g,.dr{grid-template-columns:1fr}.mz{grid-template-columns:1fr 1fr;grid-template-rows:auto;height:auto}.mt{min-height:230px}.mt:nth-child(1){grid-row:auto;grid-column:1/3;min-height:300px}.mt:nth-child(4){grid-column:1/3}.mt p{opacity:.9;max-height:80px}
 .sg{grid-template-columns:1fr 1fr;gap:20px}.sp{margin-top:0!important}.irs .ix{display:none}.vc:nth-child(n+4){display:none}.vi img{border-radius:120px 120px 12px 12px}
}
@media(max-width:520px){.sg{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tick div,.vi,.stp img{animation:none}.nt li,.sp{opacity:1;transform:none}.nt .xx:after{transform:none}}
`;

const COLS = [[IM.a, IM.b, IM.c, IM.d], [IM.e, IM.f, IM.g, IM.h], [IM.i, IM.j, IM.k, IM.hero], [IM.b, IM.d, IM.f, IM.h], [IM.c, IM.e, IM.g, IM.i]];
const AR = ["3/4", "4/5", "3/5", "1/1"];
const SCENES = [
  ["Runway", "Runway modelling, ramp-walk techniques and fashion choreography.", ["Runway modelling", "Ramp walk", "Fashion choreography"], IM.e],
  ["Pageant", "Beauty pageant preparation, grooming and stage presentation.", ["Pageant prep", "Grooming", "Stage presentation"], IM.hero],
  ["Acting", "Acting, expression and camera presence.", ["Acting", "Expression", "Camera presence"], IM.f],
  ["Hair & Makeup", "Hair styling and makeup artistry.", ["Hair styling", "Makeup artistry"], IM.b],
  ["Photography", "Photography and creative training.", ["Photography", "Creative training"], IM.c],
  ["Personality", "Personality development, confidence, communication and professional etiquette.", ["Confidence", "Communication", "Etiquette"], IM.a],
  ["Mentorship", "Industry mentorship, audition preparation and career guidance.", ["Mentorship", "Audition prep", "Career guidance"], IM.d],
];
const FORMATS = [["Structured programmes", "Step-by-step courses that take you from basics to readiness.", IM.hero], ["Workshops", "Hands-on sessions to practise one skill at a time.", IM.i], ["Masterclasses", "Learn directly from people working in the industry.", IM.e], ["Industry-led sessions", "Practical demonstrations and real-world insight from the field.", IM.c]];
const STAIRS = [["Aspire", "Start as an aspiring or developing talent.", IM.g], ["Train", "Programmes, workshops and masterclasses.", IM.i], ["Groom", "Presentation, confidence and professional polish.", IM.hero], ["Prepare", "Portfolio, test shoots and audition preparation.", IM.k], ["Opportunities", "Where suitable, you may be introduced to our talent divisions.", IM.d]];

export default function InfluservAcademy({ onOpenInquiry }) {
  const root = useRef(null);
  const [ai, setAi] = useState(0);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.3 });
    qa(".rv,.nt,.sg").forEach((n) => io.observe(n));
    const sc = qa(".sc"), cl = (v) => Math.min(1, Math.max(0, v)), ease = (t) => 1 - Math.pow(1 - t, 3);
    let raf = 0, la = -1;
    const tick = () => {
      raf = 0;
      const vh = innerHeight, r = q(".irs").getBoundingClientRect(), pp = cl(-r.top / (r.height - vh)) * (SCENES.length - 1);
      sc.forEach((s, i) => { const t = i ? ease(cl(pp - (i - 1))) : 1; if (i) s.style.clipPath = `circle(${t * 150}% at 50% 62%)`; s.firstChild.style.transform = `scale(${1.22 - 0.22 * t})`; });
      const a = Math.round(pp); if (a !== la) { la = a; setAi(a); }
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const talk = () => (onOpenInquiry ? onOpenInquiry("Influserv Talent Academy") : (location.href = "mailto:hello@influserv.com"));

  return (
    <div ref={root}>
      <style>{CSS}</style>
      <main>
        {/* HERO */}
        <section className="ah">
          <div className="vcs" aria-hidden="true">{COLS.map((c, i) => <div className={"vc" + (i % 2 ? " dn" : "")} key={i} style={{ "--du": 46 + i * 7 + "s", marginTop: i % 2 ? -110 : 0 }}><div className="vi">{[...c, ...c].map((im, k) => <img key={k} src={U(im, 500)} alt="" style={{ aspectRatio: AR[(k + i) % 4] }} />)}</div></div>)}</div>
          <div className="hc">
            <span className="lab">Influserv Talent Academy</span>
            <h1 className="an">Learn it. Practise it. Walk it.</h1>
            <p>Practical training and grooming for fashion, modelling, pageant, entertainment, media and creative careers. We identify, train, groom and prepare aspiring talent.</p>
            <div className="row"><button className="btn" onClick={talk}>Join the Academy →</button><a className="btn o" href="#learn">What you'll learn</a></div>
          </div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => ["Runway", "Pageant", "Acting", "Makeup", "Photography", "Personality", "Portfolio", "Mentorship"].map((t) => <span key={t + k}>{t} ✦</span>))}</div></div>

        {/* NOT A DIGITAL MARKETING CENTRE */}
        <section className="sx pad nt">
          <div className="g">
            <div><div className="sm">The Academy is not a</div><div className="xx">Digital marketing</div><div className="sm" style={{ marginTop: 6 }}>training centre</div>
              <p className="d">Our programmes centre on practical talent development, so you leave with real skills, confidence and professional understanding for the entertainment and creative industries.</p></div>
            <div><div className="sm">It is built around</div><ul>{["Presentation", "Performance", "Creative skills", "Professional readiness"].map((w, i) => <li key={w} style={{ "--i": i }}>{w}</li>)}</ul></div>
          </div>
        </section>

        {/* WHAT YOU LEARN: iris scenes */}
        <section className="irs" id="learn">
          <div className="st">
            {SCENES.map(([t, d, tg, im], i) => (
              <div className="sc" key={t} style={i ? { clipPath: "circle(0% at 50% 62%)" } : undefined}>
                <img src={U(im, 1600)} alt="" loading="lazy" />
                <div className="tt"><div className="no">0{i + 1} / 0{SCENES.length}</div><h3>{t}</h3><div className="in2"><p>{d}</p><div className="tg">{tg.map((x) => <span key={x}>{x}</span>)}</div></div></div>
              </div>
            ))}
            <div className="hd4">What you'll learn</div>
            <div className="ix" aria-hidden="true">{SCENES.map((_, i) => <i key={i} className={ai === i ? "on" : ""} />)}</div>
          </div>
        </section>

        {/* HOW IT IS TAUGHT */}
        <section className="sx pad fmt">
          <span className="lab">How it is delivered</span>
          <h2 className="an rv">Four ways to learn</h2>
          <div className="mz">{FORMATS.map(([t, d, im], i) => <div className="mt" key={t} tabIndex={0}><img src={U(im, 1000)} alt="" loading="lazy" /><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        {/* PORTFOLIO: photo booth */}
        <section className="sx pad pbt">
          <div className="g">
            <div>
              <span className="lab" style={{ color: "#c2185b" }}>Portfolio development</span>
              <h2 className="an rv">Walk out with your first portfolio</h2>
              <p>Test shoots and Polaroid sessions give you real images to show, with guidance on how to present yourself on camera.</p>
              <ul><li>Portfolio development</li><li>Test shoots</li><li>Polaroid sessions</li><li>Professional workshops and practical demonstrations</li></ul>
            </div>
            <div className="bth" aria-hidden="true">
              {[[IM.hero, IM.k, IM.b, IM.i], [IM.g, IM.f, IM.a, IM.e]].map((s, k) => <div className="stp" key={k}><b>INFLUSERV ACADEMY</b>{s.map((im, i) => <img key={i} src={U(im, 400)} alt="" style={{ "--i": i, "--o": k * 0.7 + "s" }} />)}</div>)}
            </div>
          </div>
        </section>

        {/* JOURNEY: stairs */}
        <section className="sx pad sr">
          <span className="lab">The path</span>
          <h2 className="an rv">One step at a time</h2>
          <div className="sg">{STAIRS.map(([t, d, im], i) => <div className="sp" style={{ "--i": i }} key={t}><div className="im"><img src={U(im, 600)} alt="" loading="lazy" /><span className="n">0{i + 1}</span></div><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        {/* PATHWAYS */}
        <section className="sx pad pw">
          <span className="lab" style={{ color: "#c2185b" }}>After the Academy</span>
          <h2 className="an rv">Where it can lead</h2>
          <div className="dr">
            <a className="dc" href="/talent"><img src={U(IM.hero, 1000)} alt="" loading="lazy" /><small>Exclusive</small><h3>Influserv Talents</h3><p>Long-term representation and career management for signed talent.</p><b>Explore Talents →</b></a>
            <a className="dc" href="/talent-management"><img src={U(IM.g, 1000)} alt="" loading="lazy" /><small>Open market</small><h3>Talent Management</h3><p>Casting and bookings for freelancers and independent talent.</p><b>Explore Talent Management →</b></a>
          </div>
          <div className="disc"><i>!</i><span>Where appropriate, and subject to suitability, consent and separate selection or representation terms, participants may be introduced to these divisions. Completing a course does not automatically create an exclusive representation agreement or guarantee bookings.</span></div>
        </section>

        {/* CTA */}
        <section className="cta pad">
          <img src={U(IM.i, 1600)} alt="" />
          <h2 className="an rv">Ready to start training?</h2>
          <p className="rv">Tell us about yourself and what you want to work towards. We will guide you to the right programme.</p>
          <div className="row rv"><button className="btn" onClick={talk}>Enquire about the Academy →</button><a className="btn o" href="/talent">See Influserv Talents</a></div>
        </section>
      </main>
    </div>
  );
}