import { useEffect, useRef, useState } from "react";

/* INFLUSERV SOCIAL page content only. No header or footer (you have those separately).
   Same look as the new Home: black / pink / white, Anton + Plus Jakarta type.
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router.
   Pass onOpenInquiry to open your inquiry modal. */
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
h2.an,h1.an{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 var(--an);text-transform:uppercase;letter-spacing:-.005em}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:99px;background:var(--pk);color:#fff;font-weight:700;font-size:.9rem;border:2px solid var(--pk);transition:.3s;cursor:pointer}
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.rv{opacity:0;transform:translateY(50px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}
@keyframes up{from{opacity:0;transform:translateY(16px)}}
@keyframes mq{to{transform:translateX(-50%)}}

/* hero */
.hs{position:relative;min-height:100vh;display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;overflow:hidden;background:radial-gradient(55% 55% at 72% 45%,rgba(242,87,154,.32),transparent 70%),#050505;padding-block:110px 100px}
.hs .big{position:absolute;left:50%;bottom:-4vw;transform:translateX(-50%);font:400 31vw/.8 var(--an);color:transparent;-webkit-text-stroke:1.5px rgba(242,87,154,.3);pointer-events:none;white-space:nowrap;text-transform:uppercase}
.hs .tx{position:relative;z-index:3}
.air{display:inline-flex;gap:12px;align-items:center;border:1px solid rgba(255,255,255,.28);border-radius:99px;padding:8px 18px;font:600 .72rem 'Courier New',monospace;letter-spacing:.14em;margin-bottom:26px}
.air i{width:9px;height:9px;border-radius:50%;background:#ff3b5c;box-shadow:0 0 12px #ff3b5c;animation:bl 1.2s steps(2) infinite}@keyframes bl{50%{opacity:.15}}
.hs h1{margin-bottom:22px}.hs p{max-width:44ch;opacity:.78;margin-bottom:30px}.hs .row{display:flex;gap:12px;flex-wrap:wrap}
.fz{position:relative;height:min(72vh,580px);z-index:3}
.sf2{position:absolute;width:clamp(150px,19vw,250px);aspect-ratio:9/16;border-radius:22px;overflow:hidden;border:2px solid rgba(255,255,255,.85);box-shadow:0 30px 70px -20px rgba(242,87,154,.6);animation:fy 6s ease-in-out infinite;background:#111}
@keyframes fy{50%{translate:0 -14px}}
.sf2.a{left:2%;top:14%;rotate:-7deg}.sf2.b{left:34%;top:0;rotate:3deg;z-index:2;animation-delay:-2s}.sf2.c{right:0;top:22%;rotate:8deg;animation-delay:-4s}
.sf2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s}.sf2 img.on{opacity:1}
.sf2:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.75),transparent 40%,rgba(0,0,0,.4))}
.sf2 .bars{position:absolute;z-index:3;top:10px;left:10px;right:10px;display:flex;gap:4px}.sf2 .bars i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.35);overflow:hidden}.sf2 .bars i.d b,.sf2 .bars i.c b{display:block;height:100%;background:#fff;width:100%}.sf2 .bars i.c b{animation:fl 2.6s linear forwards;transform-origin:left}@keyframes fl{from{transform:scaleX(0)}}
.sf2 .h{position:absolute;z-index:3;top:22px;left:12px;font-size:.66rem;font-weight:800}.sf2 .pl{position:absolute;z-index:3;left:12px;bottom:12px;background:var(--pk);color:#000;font:800 .6rem var(--an);letter-spacing:.1em;padding:4px 10px;border-radius:99px;font-family:'Plus Jakarta Sans'}
.tick{background:var(--pk);color:#000;overflow:hidden;padding:15px 0;position:relative;z-index:4}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 36s linear infinite;font:400 1.5rem var(--an);text-transform:uppercase;letter-spacing:.02em}

/* two hats */
.hat{background:var(--bl);color:#0f0b12}
.sw{position:relative;display:inline-flex;background:#0f0b12;border-radius:99px;padding:5px;margin:26px 0 44px}
.sw button{all:unset;box-sizing:border-box;position:relative;z-index:1;cursor:pointer;min-width:170px;text-align:center;padding:14px 26px;font-weight:800;font-size:.85rem;color:#fff;border-radius:99px}
.sw button:focus-visible{outline:3px solid var(--pk)}
.sw .th{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);background:var(--pk);border-radius:99px;transition:transform .55s cubic-bezier(.7,0,.2,1)}.sw.p .th{transform:translateX(100%)}
.hat .g{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center}
.hat .d{max-width:50ch;opacity:.75;margin-top:18px}
.hat .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}.hat .chips span{border:1.5px solid #0f0b12;border-radius:99px;padding:9px 18px;font-weight:700;font-size:.86rem;animation:up .6s both;animation-delay:var(--d)}
.hat .vis{position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden;max-height:70vh}
.hat .vis img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.1);transition:opacity .9s,transform 1.6s}.hat .vis img.on{opacity:1;transform:none}
.hat .vis small{position:absolute;left:18px;bottom:16px;z-index:2;color:#fff;font:700 .68rem 'Courier New',monospace;letter-spacing:.2em;background:rgba(0,0,0,.55);padding:6px 12px;border-radius:99px}

/* three screens */
.scn{height:300vh;position:relative;background:#050505}
.scn .st{position:sticky;top:0;height:100vh;overflow:hidden}
.scn .hd{position:absolute;top:11vh;left:0;right:0;text-align:center;z-index:3;padding:0 20px}
.dev{position:absolute;left:50%;top:50%;--dx:min(360px,31vw);will-change:transform}
.d-fb{width:clamp(170px,20vw,270px);background:#fff;color:#000;border-radius:16px;overflow:hidden;transform:translate(-50%,-50%) translateX(calc(var(--e,0) * var(--dx))) rotate(calc(var(--e,0) * 8deg))}
.d-ph{width:clamp(150px,16vw,220px);aspect-ratio:9/19;border-radius:30px;background:#0b0b0b;padding:7px;border:2px solid #333;transform:translate(-50%,-50%) translateX(calc(var(--e,0) * var(--dx) * -1)) rotate(calc(var(--e,0) * -8deg))}
.d-yt{width:clamp(220px,28vw,380px);aspect-ratio:16/9;border-radius:16px;overflow:hidden;border:2px solid #fff;box-shadow:0 30px 80px -20px rgba(242,87,154,.55);transform:translate(-50%,-50%) translateY(calc(var(--e,0) * -9vh)) scale(calc(1 + var(--e,0) * .06))}
.d-ph .sc{position:relative;height:100%;border-radius:24px;overflow:hidden}.d-ph img,.d-yt img{width:100%;height:100%;object-fit:cover}
.d-ph .sc:after,.d-yt:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.7),transparent 50%)}
.d-ph .hh{position:absolute;z-index:2;left:10px;bottom:10px;font-size:.68rem;font-weight:800}
.d-yt .play{position:absolute;z-index:2;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:var(--pk);display:grid;place-items:center;font-size:1.1rem;color:#fff}
.d-yt .pgb{position:absolute;z-index:2;left:12px;right:12px;bottom:12px;height:4px;border-radius:4px;background:rgba(255,255,255,.35)}.d-yt .pgb i{display:block;width:38%;height:100%;background:var(--pk);border-radius:4px}
.d-fb .fh{display:flex;gap:8px;align-items:center;padding:10px;font-size:.72rem;font-weight:800}.d-fb .fh i{width:26px;height:26px;border-radius:50%;background:conic-gradient(var(--pk),#ffa27a,var(--pk))}
.d-fb img{width:100%;aspect-ratio:1/1;object-fit:cover}.d-fb .fa{padding:8px 12px 10px;font-size:1rem;display:flex;gap:12px}
.caps{position:absolute;bottom:9vh;left:0;right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding-inline:clamp(18px,6vw,90px);text-align:center;opacity:var(--co,0);transform:translateY(calc((1 - var(--co,0)) * 24px))}
.caps b{display:block;font:400 1.6rem var(--an);text-transform:uppercase;letter-spacing:.02em;color:var(--pk)}.caps span{font-size:.86rem;opacity:.75}

/* timeline */
.tlx{background:#0b0b0b}
.tlx .g{display:grid;grid-template-columns:.85fr 1.15fr;gap:56px;align-items:center}
.tlx ul{list-style:none;margin-top:26px}.tlx li{padding:14px 0;border-bottom:1px solid rgba(255,255,255,.16);font-weight:600;display:flex;gap:14px}.tlx li:before{content:"+";color:var(--pk);font-weight:800}
.ed{border:1px solid rgba(255,255,255,.16);border-radius:18px;background:#111;overflow:hidden;font-family:'Courier New',monospace}
.ed .mon{position:relative;aspect-ratio:16/9;overflow:hidden}.ed .mon img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .4s}.ed .mon img.on{opacity:1}
.ed .mon span{position:absolute;z-index:2;font-size:.68rem;font-weight:700;letter-spacing:.14em;background:rgba(0,0,0,.6);padding:5px 10px;border-radius:4px}.ed .mon .r{top:12px;left:12px;color:#ff3b5c}.ed .mon .t{bottom:12px;right:12px}
.ed .tr{position:relative;padding:14px;display:grid;gap:8px}
.lane{display:grid;grid-template-columns:74px 1fr;gap:10px;align-items:center;font-size:.6rem;letter-spacing:.14em;opacity:.95}.lane .bar{position:relative;height:40px;background:rgba(255,255,255,.05);border-radius:6px;overflow:hidden}
.clip{position:absolute;top:3px;bottom:3px;border-radius:5px;display:flex;align-items:center;padding:0 8px;font-size:.58rem;white-space:nowrap;overflow:hidden;background-size:cover;background-position:center;transition:box-shadow .2s}.clip.on{box-shadow:0 0 0 2px var(--pk)}
.clip.tx{background:var(--pk);color:#000;font-weight:800}.clip.au{background:repeating-linear-gradient(90deg,#3a3a3a 0 2px,#1d1d1d 2px 5px);}
.pa{position:absolute;left:98px;right:14px;top:14px;bottom:14px;pointer-events:none}.pa i{position:absolute;left:calc(var(--t,0) * 100%);top:-6px;bottom:0;width:2px;background:var(--pk);box-shadow:0 0 10px var(--pk)}.pa i:before{content:"";position:absolute;top:0;left:-5px;border:6px solid transparent;border-top-color:var(--pk)}

/* pipeline */
.pl2{background:#fff;color:#0f0b12}
.chev{display:grid;grid-template-columns:repeat(3,1fr);margin-top:50px}
.cv{position:relative;padding:44px 64px 44px 76px;min-height:310px;clip-path:polygon(0 0,calc(100% - 46px) 0,100% 50%,calc(100% - 46px) 100%,0 100%,46px 50%);margin-left:-26px;display:flex;flex-direction:column;justify-content:space-between;gap:20px}
.cv:first-child{margin-left:0;padding-left:44px;clip-path:polygon(0 0,calc(100% - 46px) 0,100% 50%,calc(100% - 46px) 100%,0 100%)}
.cv:nth-child(1){background:var(--pk);color:#fff}.cv:nth-child(2){background:#0f0b12;color:#fff}.cv:nth-child(3){background:var(--bl)}
.cv .n{font:400 5rem/.8 var(--an)}.cv h3{font:400 clamp(1.8rem,2.8vw,2.4rem)/1 var(--an);text-transform:uppercase;margin:10px 0 8px}.cv p{font-size:.88rem;opacity:.85;max-width:30ch}.cv a{font-weight:800;font-size:.85rem;border-bottom:2px solid currentColor;width:fit-content}

/* showcase */
.shc{background:#f4efea;color:#0f0b12}
.shc .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;border-bottom:1px solid rgba(15,11,18,.2);padding-bottom:26px;margin-bottom:44px}
.tabs{display:flex;gap:26px;flex-wrap:wrap}.tabs button{all:unset;cursor:pointer;font-size:.86rem;font-weight:700;opacity:.5;position:relative;padding:6px 0;transition:opacity .3s}.tabs button:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--pk);transform:scaleX(0);transform-origin:left;transition:transform .4s}.tabs button.on,.tabs button:hover{opacity:1}.tabs button.on:after{transform:none}.tabs button:focus-visible{outline:3px solid var(--pk)}
.cols{columns:3;column-gap:24px}
.tc{break-inside:avoid;margin-bottom:24px;position:relative;display:block;overflow:hidden;border-radius:6px;animation:up .8s both;animation-delay:var(--d)}
.tc img{width:100%;aspect-ratio:var(--ar);object-fit:cover;filter:saturate(.8);transition:transform 1.2s cubic-bezier(.2,.7,.2,1),filter .6s}.tc:hover img{transform:scale(1.05);filter:none}
.tc:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.8),transparent 55%)}
.tc .cp{position:absolute;z-index:2;left:16px;right:16px;bottom:14px;color:#fff}.tc small{font-size:.62rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#FFC2DB}.tc b{display:block;font:400 1.5rem/1.05 var(--an);text-transform:uppercase;margin-top:4px}.tc span{font-size:.74rem;opacity:.8}
.tc em{position:absolute;z-index:2;top:12px;right:12px;font-style:normal;background:#fff;color:#000;font-size:.62rem;font-weight:800;padding:5px 12px;border-radius:99px;opacity:0;transform:translateY(-6px);transition:.4s}.tc:hover em{opacity:1;transform:none}
.shc .note{font-size:.78rem;opacity:.55;margin-top:20px}

/* follow */
.fol{background:#050505}
.fol .rows{margin-top:40px}
.fr{display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:1px solid rgba(255,255,255,.22);padding:6px clamp(0px,1vw,10px);position:relative;overflow:hidden;transition:padding .4s}
.fr:last-child{border-bottom:1px solid rgba(255,255,255,.22)}
.fr:before{content:"";position:absolute;inset:0;background:var(--pk);transform:translateY(101%);transition:transform .55s cubic-bezier(.7,0,.2,1)}.fr:hover:before,.fr:focus-visible:before{transform:none}.fr:hover{padding-inline:26px}
.fr>*{position:relative}.fr .nm{font:400 clamp(3.2rem,12.5vw,10.5rem)/1.05 var(--an);text-transform:uppercase}
.fr .mt{text-align:right;max-width:26ch;font-size:.9rem}.fr .mt b{display:block;font:400 1.4rem var(--sf);font-style:italic}.fr .mt span{opacity:.75}
.fol .cta{margin-top:56px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}.fol .cta p{max-width:46ch;opacity:.78}

@media(max-width:900px){
 .hs{grid-template-columns:1fr;padding-block:100px 80px}.fz{height:400px}.sf2{width:clamp(120px,30vw,170px)}.hs .big{font-size:44vw}
 .hat .g,.tlx .g{grid-template-columns:1fr}.hat .vis{max-height:50vh}.sw button{min-width:130px;padding:12px 16px}
 .caps{grid-template-columns:1fr;bottom:6vh;gap:6px}.caps span{display:none}.dev{--dx:30vw}
 .chev{grid-template-columns:1fr;gap:12px}.cv,.cv:first-child{margin:0;clip-path:none;padding:30px 24px;min-height:0;border-radius:18px}
 .cols{columns:2;column-gap:14px}.fr .mt{display:none}
}
@media(max-width:520px){.cols{columns:1}}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.tick div,.sf2,.air i{animation:none}}
`;

const CATS = ["Breaking news", "Live updates", "National", "International", "Entertainment", "Fashion", "Lifestyle", "Business", "Technology", "Trending topics"];
const PORT = ["Influencer campaigns", "Creator collaborations", "Brand partnerships", "Completed activations"];
const STORIES = [[IM.c, IM.e, IM.d, IM.h], [IM.b, IM.hero, IM.k, IM.i], [IM.g, IM.f, IM.a, IM.j]];
const PL = ["INSTAGRAM", "FACEBOOK", "YOUTUBE"];
const SHOW = [
  ["Influencer activation", "Brand name", "Campaign title", IM.b, "4/5"], ["Creator collaboration", "Brand name", "Campaign title", IM.g, "1/1"], ["Brand partnership", "Brand name", "Campaign title", IM.e, "3/4"],
  ["Completed activation", "Brand name", "Campaign title", IM.h, "4/5"], ["Influencer activation", "Brand name", "Campaign title", IM.hero, "3/4"], ["Creator collaboration", "Brand name", "Campaign title", IM.i, "1/1"],
  ["Brand partnership", "Brand name", "Campaign title", IM.k, "4/5"], ["Completed activation", "Brand name", "Campaign title", IM.d, "3/4"], ["Influencer activation", "Brand name", "Campaign title", IM.f, "1/1"],
];
const FOLLOW = [["Instagram", "@influservcollective", "Reels, stories and short-form video.", "https://www.instagram.com/influservcollective/"], ["Facebook", "Influserv Social", "Updates, community and trending conversations.", "#"], ["YouTube", "Influserv Social", "Video, features and campaign films.", "#"]];

function Clock() {
  const f = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
  const [t, setT] = useState(f());
  useEffect(() => { const i = setInterval(() => setT(f()), 1000); return () => clearInterval(i); }, []);
  return <>{t}</>;
}

function Timeline() {
  const [t, setT] = useState(0);
  useEffect(() => { const i = setInterval(() => setT((v) => (v + 0.1) % 7.2), 100); return () => clearInterval(i); }, []);
  const ci = Math.floor(t / 1.8), imgs = [IM.e, IM.b, IM.h, IM.k];
  const tc = `00:0${Math.floor(t)}:${String(Math.floor((t % 1) * 25)).padStart(2, "0")}`;
  return (
    <div className="ed" aria-hidden="true">
      <div className="mon">{imgs.map((im, i) => <img key={i} className={ci === i ? "on" : ""} src={U(im, 800)} alt="" />)}<span className="r">● REC</span><span className="t">{tc}</span></div>
      <div className="tr">
        <div className="lane"><span>VIDEO</span><div className="bar">{imgs.map((im, i) => <div key={i} className={"clip" + (ci === i ? " on" : "")} style={{ left: i * 25 + 0.5 + "%", width: "24%", backgroundImage: `url(${U(im, 300)})` }} />)}</div></div>
        <div className="lane"><span>CAPTIONS</span><div className="bar">{[["News flash", 2, 30], ["Trending now", 36, 28], ["New reel", 68, 30]].map(([l, x, w]) => <div key={l} className="clip tx" style={{ left: x + "%", width: w + "%" }}>{l}</div>)}</div></div>
        <div className="lane"><span>AUDIO</span><div className="bar"><div className="clip au" style={{ left: "0.5%", width: "99%" }} /></div></div>
        <div className="pa" style={{ "--t": t / 7.2 }}><i /></div>
      </div>
    </div>
  );
}

export default function InfluservSocial({ onOpenInquiry }) {
  const root = useRef(null);
  const [sx, setSx] = useState(0);
  const [hat, setHat] = useState("news");
  const [flt, setFlt] = useState("All");

  useEffect(() => { const i = setInterval(() => setSx((v) => v + 1), 2600); return () => clearInterval(i); }, []);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.2 });
    el.querySelectorAll(".rv").forEach((n) => io.observe(n));
    const cl = (v) => Math.min(1, Math.max(0, v)), ease = (t) => 1 - Math.pow(1 - t, 3);
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = innerHeight, r = q(".scn").getBoundingClientRect(), p = cl(-r.top / (r.height - vh));
      el.style.setProperty("--e", ease(cl(p * 1.6)));
      el.style.setProperty("--co", cl((p - 0.55) / 0.3));
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    tick(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const talk = () => (onOpenInquiry ? onOpenInquiry("Influserv Social") : (location.href = "mailto:hello@influserv.com"));
  const list = hat === "news" ? CATS : PORT;
  const TABS = ["All", "Influencer activation", "Creator collaboration", "Brand partnership", "Completed activation"];
  const shown = SHOW.filter((s) => flt === "All" || s[0] === flt);

  return (
    <div ref={root}>
      <style>{CSS}</style>
      <main>
        {/* HERO: live broadcast */}
        <section className="hs pad">
          <div className="big" aria-hidden="true">Social</div>
          <div className="tx">
            <div className="air"><i />ON AIR · IST <Clock /></div>
            <h1 className="an">Live from India. Posted everywhere.</h1>
            <p>Influserv Social is our digital content and news platform on Instagram, Facebook and YouTube. It is also where every influencer campaign we run is shown.</p>
            <div className="row"><a className="btn" href="https://www.instagram.com/influservcollective/" target="_blank" rel="noreferrer">Follow on Instagram →</a><a className="btn o" href="#showcase">See the campaigns</a></div>
          </div>
          <div className="fz" aria-hidden="true">
            {STORIES.map((imgs, f) => (
              <div className={"sf2 " + "abc"[f]} key={f}>
                {imgs.map((im, i) => <img key={i} className={(sx + f) % 4 === i ? "on" : ""} src={U(im, 600)} alt="" />)}
                <div className="bars">{[0, 1, 2, 3].map((i) => { const cur = (sx + f) % 4; return <i key={i + "-" + sx} className={i < cur ? "d" : i === cur ? "c" : ""}><b /></i>; })}</div>
                <span className="h">@influserv.social</span><span className="pl">{PL[f]}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => CATS.map((c) => <span key={c + k}>{c} ✦</span>))}</div></div>

        {/* TWO HATS */}
        <section className="sx pad hat" id="about">
          <span className="lab" style={{ color: "#c2185b" }}>One platform, two jobs</span>
          <div className={"sw" + (hat === "port" ? " p" : "")} role="tablist">
            <span className="th" aria-hidden="true" />
            <button role="tab" aria-selected={hat === "news"} onClick={() => setHat("news")}>The newsroom</button>
            <button role="tab" aria-selected={hat === "port"} onClick={() => setHat("port")}>The portfolio</button>
          </div>
          <div className="g">
            <div key={hat}>
              <h2 className="an">{hat === "news" ? "News and culture, every day" : "Proof of the work"}</h2>
              <p className="d">{hat === "news" ? "Regular updates, real-time developments and engaging content covering India and the wider world, published as reels, short-form video and posts." : "Influserv Social is the main public showcase for influencer activations, creator collaborations, brand partnerships and completed campaigns across the Influserv ecosystem."}</p>
              <div className="chips">{list.map((c, i) => <span key={c} style={{ "--d": i * 0.05 + "s" }}>{c}</span>)}</div>
            </div>
            <div className="vis"><img className={hat === "news" ? "on" : ""} src={U(IM.c, 1000)} alt="" /><img className={hat === "port" ? "on" : ""} src={U(IM.b, 1000)} alt="" /><small>{hat === "news" ? "NEWSROOM" : "PORTFOLIO"}</small></div>
          </div>
        </section>

        {/* THREE SCREENS */}
        <section className="scn" id="platforms">
          <div className="st">
            <div className="hd"><span className="lab">Three platforms</span><h2 className="an">One voice, three screens</h2></div>
            <div className="dev d-fb" aria-hidden="true"><div className="fh"><i />Influserv Social</div><img src={U(IM.d, 500)} alt="" /><div className="fa">♡ ✉ ➤</div></div>
            <div className="dev d-ph" aria-hidden="true"><div className="sc"><img src={U(IM.hero, 500)} alt="" /><span className="hh">@influserv.social</span></div></div>
            <div className="dev d-yt" aria-hidden="true"><img src={U(IM.e, 800)} alt="" /><span className="play">▶</span><div className="pgb"><i /></div></div>
            <div className="caps"><div><b>Instagram</b><span>Reels, stories and short-form video.</span></div><div><b>YouTube</b><span>Video, features and campaign films.</span></div><div><b>Facebook</b><span>Updates, community and trending topics.</span></div></div>
          </div>
        </section>

        {/* CONTENT PRODUCTION */}
        <section className="sx pad tlx">
          <div className="g">
            <div>
              <h2 className="an rv">Made for the feed</h2>
              <ul>
                <li>Digital content production</li>
                <li>Reels and short-form video</li>
                <li>Regular publishing across all three platforms</li>
                <li>Building and engaging audiences</li>
              </ul>
            </div>
            <Timeline />
          </div>
        </section>

        {/* PIPELINE */}
        <section className="sx pad pl2">
          <h2 className="an rv">How a campaign reaches your feed</h2>
          <div className="chev">
            <div className="cv rv"><div><div className="n">01</div><h3>Develop</h3><p>Influserv Experiences builds the campaign: concept, proposal and production plan.</p></div><a href="/experiences">Experiences →</a></div>
            <div className="cv rv" style={{ "--d": ".1s" }}><div><div className="n">02</div><h3>Cast</h3><p>Creators and models come from Talent Management, or from our exclusive Talents roster.</p></div><a href="/talent-management">Talent Management →</a></div>
            <div className="cv rv" style={{ "--d": ".2s" }}><div><div className="n">03</div><h3>Publish</h3><p>Influserv Social documents the work and shows it to the world.</p></div><a href="#showcase">The portfolio →</a></div>
          </div>
        </section>

        {/* SHOWCASE */}
        <section className="sx pad shc" id="showcase">
          <div className="top">
            <h2 className="an">Campaigns on Influserv Social</h2>
            <div className="tabs" role="tablist">{TABS.map((t) => <button key={t} role="tab" aria-selected={flt === t} className={flt === t ? "on" : ""} onClick={() => setFlt(t)}>{t}</button>)}</div>
          </div>
          <div className="cols">{shown.map(([ty, br, ti, im, ar], i) => (
            <a href="#" className="tc" key={flt + i} style={{ "--ar": ar, "--d": i * 0.07 + "s" }}>
              <img src={U(im, 800)} alt="" loading="lazy" /><em>View post ↗</em>
              <div className="cp"><small>{ty}</small><b>{ti}</b><span>{br}</span></div>
            </a>
          ))}</div>
          <p className="note">Sample tiles. Replace each with a real campaign: brand, title, photo and a link to the post.</p>
        </section>

        {/* FOLLOW */}
        <section className="sx pad fol" id="follow">
          <h2 className="an rv">Follow along</h2>
          <div className="rows">{FOLLOW.map(([n, h, d, href]) => (
            <a className="fr" href={href} key={n} target={href === "#" ? undefined : "_blank"} rel="noreferrer">
              <span className="nm">{n}</span><span className="mt"><b>{h}</b><span>{d}</span></span>
            </a>
          ))}</div>
          <div className="cta rv"><p>Want your brand or campaign on Influserv Social? Tell us what you're planning and we'll take it from there.</p><button className="btn" onClick={talk}>Feature your campaign →</button></div>
        </section>
      </main>
    </div>
  );
}