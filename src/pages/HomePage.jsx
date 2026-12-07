import { useEffect, useRef, useState } from "react";

/* Influserv HOME PAGE content only. No header or footer (you have those separately).
   Plain React, no extra libraries. Swap <a href> for <Link to> if you use react-router. */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Unbounded:wght@400;600;700&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap');
:root{--pk:#F2579A;--bl:#FFDCEA;--ub:'Unbounded',sans-serif;--sf:'Instrument Serif',serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:#050505;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.65;overflow-x:hidden}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}
:focus-visible{outline:3px solid var(--pk);outline-offset:3px}
.pad{padding-inline:clamp(18px,4.5vw,64px)}
h1,h2,h3{font-family:var(--ub);font-weight:600;line-height:1.12;letter-spacing:-.02em}
h2{font-size:clamp(1.7rem,3.6vw,3rem)}
.sf{font-family:var(--sf);font-style:italic;font-weight:400;color:var(--pk);letter-spacing:0}
.lab{display:inline-block;font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;font-weight:700;color:var(--pk);margin-bottom:14px}
.sub{max-width:52ch;opacity:.7;font-size:.98rem;margin-top:14px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:99px;background:var(--pk);color:#fff;font-weight:700;font-size:.9rem;border:2px solid var(--pk);transition:.3s}
.btn:hover{background:#fff;color:#000;border-color:#fff;transform:translateY(-3px)}
.btn.o{background:transparent;border-color:rgba(255,255,255,.5)}.btn.o:hover{background:#fff}
.rv{opacity:0;transform:translate(var(--x,0),56px);transition:1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none}

.bar{position:fixed;top:0;left:0;right:0;height:3px;background:var(--pk);transform-origin:left;transform:scaleX(var(--sp,0));z-index:200}
.spot{position:fixed;inset:0;z-index:3;pointer-events:none;background:radial-gradient(420px circle at var(--mx,50%) var(--my,30%),rgba(242,87,154,.16),transparent 70%)}
.cur{position:fixed;top:0;bottom:0;width:50.5%;z-index:300;background:repeating-linear-gradient(90deg,#d63b80 0 28px,var(--pk) 28px 56px);display:grid;place-items:center;font:600 .8rem var(--ub);letter-spacing:.4em;animation:cur 1.6s cubic-bezier(.7,0,.2,1) .5s forwards}
.cur.l{left:0;--t:-101%}.cur.r{right:0;--t:101%}
@keyframes cur{to{transform:translateX(var(--t));visibility:hidden}}

.nav{position:fixed;top:14px;left:0;right:0;z-index:150;display:flex;justify-content:center}
.nav>div{width:min(1120px,92%);display:flex;justify-content:space-between;align-items:center;padding:9px 10px 9px 22px;background:rgba(10,10,10,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);border-radius:99px}
.nav b{font:700 1rem var(--ub);letter-spacing:.02em}.nav b i{color:var(--pk);font-style:normal}
.nav nav{display:flex;gap:26px;font-size:.8rem;font-weight:600}.nav nav a:hover{color:var(--pk)}
.nav .btn{padding:10px 22px;font-size:.8rem}

/* hero */
.hero{position:relative;height:100vh;min-height:640px;overflow:hidden;display:grid;place-items:center;text-align:center}
.vcs{position:absolute;inset:-10% 0;display:flex;gap:14px;padding-inline:14px;transform:rotate(-6deg) scale(1.15)}
.vc{flex:1;overflow:hidden}.vi{display:flex;flex-direction:column;gap:14px;animation:vm var(--du,50s) linear infinite}.vc.dn .vi{animation-direction:reverse}
@keyframes vm{to{transform:translateY(-50%)}}
.vi img{width:100%;border-radius:16px;object-fit:cover;filter:saturate(1.05)}
.hero:after{content:"";position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 50%,rgba(0,0,0,.88),rgba(0,0,0,.55) 70%,rgba(0,0,0,.8));z-index:1}
.hc{position:relative;z-index:5;max-width:820px;padding:0 20px}
.hc h1{font-size:clamp(2rem,5.2vw,4.3rem);margin:8px 0 22px}.hc p{max-width:52ch;margin:0 auto 30px;opacity:.8}
.hc .row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.pass{position:absolute;z-index:6;background:#fff;color:#000;border-radius:14px;padding:12px 16px;font-size:.72rem;font-weight:700;box-shadow:6px 6px 0 var(--pk);animation:fy 6s ease-in-out infinite;transform:rotate(var(--r))}
@keyframes fy{50%{transform:translateY(-14px) rotate(var(--r))}}
.scr{position:absolute;bottom:22px;left:50%;z-index:6;transform:translateX(-50%);font-size:.65rem;letter-spacing:.3em;display:flex;flex-direction:column;align-items:center;gap:8px;opacity:.7}
.scr i{width:1px;height:38px;background:var(--pk);animation:ln 2s infinite;transform-origin:top}@keyframes ln{50%{transform:scaleY(.3)}}

.tick{background:var(--pk);color:#000;overflow:hidden;padding:14px 0;transform:rotate(-1deg);margin-inline:-2%;position:relative;z-index:6}
.tick div{display:flex;gap:40px;width:max-content;animation:mq 34s linear infinite;font:700 .95rem var(--ub);text-transform:uppercase}
@keyframes mq{to{transform:translateX(-50%)}}

/* deck */
.deck{padding-block:120px 60px}
.dk{position:sticky;top:calc(84px + var(--n)*16px);min-height:64vh;margin-bottom:5vh;border-radius:30px;display:grid;grid-template-columns:.9fr 1.1fr;overflow:hidden;transform-origin:top center;will-change:transform,filter;box-shadow:0 -20px 60px rgba(0,0,0,.4)}
.dk .im{position:relative;overflow:hidden;min-height:260px}.dk .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s}.dk:hover .im img{transform:scale(1.06)}
.dk .tx{padding:clamp(24px,4vw,52px);display:flex;flex-direction:column;justify-content:space-between;gap:20px;position:relative}
.dk .tx:before{content:"";position:absolute;left:-14px;top:50%;width:28px;height:28px;border-radius:50%;background:#050505;margin-top:-14px}
.dk .no{font:700 .72rem var(--ub);letter-spacing:.2em;display:flex;justify-content:space-between}
.dk h3{font-size:clamp(1.6rem,3vw,2.5rem);margin:6px 0 10px}.dk p{opacity:.8;max-width:46ch;font-size:.95rem}
.dk ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px}.dk li{border:1.5px solid currentColor;border-radius:99px;padding:6px 14px;font-size:.78rem;font-weight:600}
.dk a.go{font-weight:800;font-size:.9rem}.dk a.go:hover{text-decoration:underline}
.t0{background:var(--pk);color:#000}.t1{background:var(--bl);color:#000}.t2{background:#fff;color:#000}.t3{background:#151515;color:#fff;border:1px solid rgba(255,255,255,.18)}.t4{background:var(--pk);color:#000}
.t1 .no,.t2 .no{color:var(--pk)}

/* collage */
.cg{height:280vh;position:relative}
.cg .st{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;gap:26px;overflow:hidden}
.cg .hd{text-align:center;position:relative;z-index:3}.cg .hd .sub{margin-inline:auto}
.gr{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr;gap:14px;height:56vh}
.gr div{border-radius:18px;overflow:hidden;will-change:transform;box-shadow:0 20px 40px rgba(0,0,0,.5)}.gr img{width:100%;height:100%;object-fit:cover}


.sx{padding-block:110px}.sx .hd2{max-width:640px;margin-bottom:10px}.sx h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;letter-spacing:-.03em;line-height:1.08}.ph .l h2,.rg h2,.gl h2,.sbd h2,.bw h2,.bb h2,.cs h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;letter-spacing:-.03em;line-height:1.08;font-size:clamp(1.8rem,3.6vw,3rem)}
.dark{background:#050505}.wh{background:#fff;color:#000}.bl{background:var(--bl);color:#000}
.wh .lab,.bl .lab{color:#c2185b}

/* doors */
.doors{display:flex;gap:14px;height:min(76vh,640px);margin-top:44px}
.door{flex:1;position:relative;border-radius:28px;overflow:hidden;transition:flex .9s cubic-bezier(.2,.7,.2,1);cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;padding:28px}
.door.on{flex:2.8}
.door img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.4s,filter .7s;filter:grayscale(.8) brightness(.6)}.door.on img{transform:scale(1.06);filter:none}
.door:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.92),transparent 70%)}
.door>*{position:relative;z-index:2}.door small{font:700 .7rem var(--ub);letter-spacing:.2em;color:var(--pk)}.door h3{font-size:clamp(1.3rem,2.4vw,2rem);margin:6px 0}
.door .mo{max-height:0;opacity:0;overflow:hidden;transition:.7s}.door.on .mo{max-height:260px;opacity:1}.door .mo p{font-size:.92rem;opacity:.85;margin:6px 0 16px;max-width:42ch}

/* phone */
.ph{height:380vh;position:relative}
.ph .st{position:sticky;top:0;height:100vh;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:50px;overflow:hidden}
.ph .l h2{margin:8px 0 12px;min-height:2.4em}.ph .l p{opacity:.75;max-width:36ch;min-height:4.8em}
.ph .l .sw{transition:.5s}
.phone{width:290px;height:590px;border-radius:46px;background:#0b0b0b;padding:11px;box-shadow:0 50px 90px -30px rgba(248, 245, 247, 0.7),0 0 0 2px #222;position:relative;transform:rotate(-3deg)}
.phone:before{content:"";position:absolute;top:19px;left:50%;width:84px;height:24px;border-radius:99px;background:#000;transform:translateX(-50%);z-index:5}
.scr2{width:100%;height:100%;border-radius:36px;overflow:hidden;background:#fff;color:#000;position:relative}
.scr2 .bar2{position:absolute;top:0;left:0;right:0;height:52px;background:#fff;z-index:4;display:flex;align-items:end;justify-content:center;padding-bottom:6px;font:700 .8rem var(--ub)}
.fd{padding-top:52px;will-change:transform}
.pst{border-bottom:8px solid #f3f3f3}.pst .h{display:flex;gap:8px;align-items:center;padding:10px 12px;font:700 .72rem 'Plus Jakarta Sans'}.pst .h i{width:26px;height:26px;border-radius:50%;background:conic-gradient(var(--pk),#ffa27a,var(--pk))}
.pst img{width:100%;aspect-ratio:1/1;object-fit:cover}.pst .a{padding:8px 12px 0;font-size:1.05rem;display:flex;gap:12px}.pst p{padding:4px 12px 12px;font-size:.72rem}
.ph .r{display:flex;flex-direction:column;gap:12px;align-items:flex-start}
.pl{display:flex;align-items:center;gap:12px;padding:12px 22px;border-radius:99px;border:2px solid #000;font-weight:700;font-size:.9rem;transition:.4s}.pl i{width:9px;height:9px;border-radius:50%;background:var(--pk);animation:pu 1.4s infinite}@keyframes pu{50%{transform:scale(1.7);opacity:.4}}
.pl.on{background:#000;color:#fff;transform:translateX(10px)}

/* roles reel */
.rl2{height:440vh;position:relative;background:#050505}
.rl2 .st{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;place-items:center;text-align:center}
.rl2 .bgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.08);transition:opacity 1s,transform 5s linear;filter:grayscale(.3) brightness(.42)}.rl2 .bgs img.on{opacity:1;transform:none}
.rl2 .c{position:relative;z-index:2;padding:0 20px}
.rl2 .pre,.rl2 .post{font:600 clamp(1.1rem,2.4vw,1.8rem) 'Plus Jakarta Sans',sans-serif;letter-spacing:-.01em}
.rl2 .win{height:1.12em;overflow:hidden;font:400 clamp(4rem,15vw,12.5rem)/1.12 Anton,var(--ub);text-transform:uppercase;margin:8px auto}
.rl2 .strip{transform:translateY(calc(var(--ri,0) * -1.12em));will-change:transform}
.rl2 .strip span{display:block;height:1.12em;color:var(--pk)}
.rl2 .sm{max-width:50ch;margin:22px auto 26px;opacity:.78;font-size:.95rem}
.rl2 .cnt{position:absolute;left:clamp(20px,5vw,64px);bottom:28px;font:600 .72rem var(--ub);letter-spacing:.2em;z-index:2}

/* creators: names filled with photos */
.sx h2.an{font:400 clamp(2.6rem,6.4vw,5.4rem)/.95 Anton,var(--ub);text-transform:uppercase;letter-spacing:-.005em}
.nmx{background:#f4efea;color:#0f0b12}
.nmx .intro{max-width:50ch;opacity:.65;font-size:.95rem;margin:14px 0 44px}
.nmx .row{display:flex;align-items:center;justify-content:space-between;gap:20px;border-top:1px solid rgba(15,11,18,.2)}
.nmx .row:last-of-type{border-bottom:1px solid rgba(15,11,18,.2)}
.nm{position:relative;display:inline-block;font:400 clamp(4rem,15vw,13rem)/1.02 Anton,var(--ub);text-transform:uppercase;letter-spacing:-.01em;cursor:pointer;user-select:none}
.nm .o{-webkit-text-stroke:2px #0f0b12;color:transparent;display:block}
.nm .f{position:absolute;left:0;top:0;display:block;background-size:cover;background-position:center 30%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;clip-path:inset(0 100% 0 0);transition:clip-path .9s cubic-bezier(.7,0,.2,1)}
.row.on .f{clip-path:inset(0 0 0 0)}
.nmx .mt{text-align:right;flex:none}.nmx .mt b{display:block;font:400 clamp(1.1rem,2vw,1.6rem) var(--sf)}.nmx .mt span{font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#c2185b}
.nmx .mt a{display:inline-block;margin-top:8px;font-size:.8rem;font-weight:700;border-bottom:1.5px solid currentColor;opacity:0;transition:opacity .4s}.row.on .mt a{opacity:1}
.nmx .all{display:inline-block;margin-top:40px;font-weight:700;border-bottom:2px solid #0f0b12;padding-bottom:6px}

/* experiences: full-screen posters wipe over each other */
.xw{height:520vh;position:relative;background:#050505}
.xw .st{position:sticky;top:0;height:100vh;overflow:hidden}
.xp{position:absolute;inset:0;overflow:hidden;will-change:clip-path}
.xp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform}
.xp:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,.1) 55%,rgba(0,0,0,.45))}
.xp .tt{position:absolute;z-index:2;left:clamp(20px,5vw,64px);right:clamp(20px,5vw,64px);bottom:8vh}
.xp h3{font:400 clamp(3.4rem,12vw,11rem)/.92 Anton,var(--ub);text-transform:uppercase;letter-spacing:-.005em;max-width:9em}
.xp .in2{display:flex;justify-content:space-between;align-items:flex-end;gap:26px;margin-top:22px;flex-wrap:wrap}
.xp p{max-width:44ch;opacity:.88;font-size:.95rem}
.xp .tg{display:flex;gap:8px;flex-wrap:wrap}.xp .tg span{border:1px solid rgba(255,255,255,.6);border-radius:99px;padding:5px 14px;font-size:.74rem;font-weight:600}
.xw .hd4{position:absolute;z-index:5;top:13vh;left:clamp(20px,5vw,64px);font:700 .72rem var(--ub);letter-spacing:.22em}
.xw .ix{position:absolute;z-index:5;right:clamp(14px,3vw,40px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:12px;font:700 .7rem var(--ub)}.xw .ix span{opacity:.4;transition:.4s}.xw .ix span.on{opacity:1;color:var(--pk);transform:translateX(-6px)}
.spot {
  position: fixed;
  left: var(--mx, -100px);
  top: var(--my, -100px);
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  border-radius: 50%;
  border: 1.25px solid rgba(236, 72, 153, 0.78);
  background: radial-gradient(
    circle,
    #ec4899 0 2.2px,
    rgba(236, 72, 153, 0.12) 2.5px,
    transparent 100%
  );
  z-index: 999;
  pointer-events: none;
  transition: transform 0.14s cubic-bezier(0.2, 0.7, 0.2, 1);
}
@media (max-width: 900px) { .spot { display: none; } }
/* academy: a spotlight you move over the photo */
.spl{background:#050505}
.spl .g{display:grid;grid-template-columns:1.05fr .95fr;gap:70px;align-items:center}
.spw{position:relative;aspect-ratio:4/5;max-height:78vh;overflow:hidden;border-radius:6px;cursor:crosshair;touch-action:pan-y;width:100%}
.spw img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.spw .dm{filter:grayscale(1) brightness(.32)}
.spw .lt2{-webkit-mask-image:radial-gradient(circle 150px at var(--sx,50%) var(--sy,50%),#000 30%,transparent 100%);mask-image:radial-gradient(circle 150px at var(--sx,50%) var(--sy,50%),#000 30%,transparent 100%)}
.spw .rg{position:absolute;left:var(--sx,50%);top:var(--sy,50%);width:300px;height:300px;margin:-150px;border-radius:50%;border:1px solid rgba(255,255,255,.35);pointer-events:none;box-shadow:0 0 80px rgba(242,87,154,.35)}
.spw small{position:absolute;left:18px;bottom:16px;font:700 .66rem var(--ub);letter-spacing:.2em;opacity:.7;z-index:3}
.spl .sub{margin:16px 0 0}
.spl ol{list-style:none;counter-reset:c;margin:26px 0 30px;columns:2;column-gap:30px}
.spl li{counter-increment:c;break-inside:avoid;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.18);font-size:.95rem;font-weight:600;display:flex;gap:14px;transition:.3s}
.spl li:before{content:"0" counter(c);color:var(--pk);font:700 .7rem var(--ub);padding-top:.3em}.spl li:hover{color:var(--pk);padding-left:8px}
.fine{font-size:.76rem;opacity:.55;margin-top:16px;max-width:46ch}

/* brands: a heap of logos you can pick up */
.bpl{background:var(--pk);color:#000;overflow:hidden}
.bpl .top{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap}
.bpl .cn{font:400 clamp(6rem,20vw,17rem)/.82 Anton,var(--ub)}
.bpl .top p{max-width:34ch;font-weight:600;margin-top:12px}
.pile{display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-end;min-height:min(70vh,560px);margin-top:20px;padding:30px 0 10px}
.tl2{all:unset;box-sizing:border-box;width:clamp(120px,15vw,180px);height:clamp(72px,9vw,104px);margin:-9px -4px;background:#fff;border-radius:18px;display:grid;place-items:center;padding:14px;cursor:grab;touch-action:none;box-shadow:0 14px 30px -14px rgba(0,0,0,.55);rotate:var(--r);opacity:0;user-select:none;transition:scale .25s}
.pile.in .tl2{animation:drop 1.1s cubic-bezier(.3,.6,.4,1) both;animation-delay:var(--d);opacity:1}
@keyframes drop{0%{translate:0 -110vh;rotate:calc(var(--r) * 5);opacity:1}62%{translate:0 0;rotate:var(--r)}76%{translate:0 -26px}88%{translate:0 0}94%{translate:0 -8px}100%{translate:0 0;rotate:var(--r);opacity:1}}
.tl2 img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;display:block}.tl2 .fb{display:none;font:400 1.1rem Anton,var(--ub);text-transform:uppercase;text-align:center;pointer-events:none}

/* contact: hello in seven languages */
.cx{background:#050505;position:relative;overflow:hidden;padding-block:110px 70px}
.cxm{position:relative}
.hrow{display:flex;overflow:hidden;white-space:nowrap}
.hrow .trk{display:flex;width:max-content;animation:mq 60s linear infinite}.hrow.rv2 .trk{animation-direction:reverse;animation-duration:75s}
.hrow .grp{display:flex}
.hrow span{font:400 clamp(4.5rem,14vw,12rem)/1.08 Anton,"Noto Sans Malayalam","Noto Sans Devanagari","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada","Noto Sans Bengali",sans-serif;text-transform:uppercase;padding-right:.5em;-webkit-text-stroke:1.5px rgba(255,255,255,.3);color:transparent}
.hrow span:nth-child(3n){-webkit-text-stroke-color:var(--pk)}
.mag{position:absolute;left:50%;top:50%;width:clamp(130px,16vw,190px);height:clamp(130px,16vw,190px);margin:calc(clamp(130px,16vw,190px) / -2);border-radius:50%;background:var(--pk);color:#fff;display:grid;place-items:center;text-align:center;font:800 1rem/1.3 'Plus Jakarta Sans',sans-serif;border:0;cursor:pointer;z-index:3;transition:background .3s,color .3s;will-change:transform;box-shadow:0 0 0 14px rgba(242,87,154,.2),0 0 0 32px rgba(242,87,154,.1)}
.mag:hover{background:#fff;color:#000}.mag:focus-visible{outline:3px solid #fff;outline-offset:6px}
.cl2{display:grid;grid-template-columns:repeat(3,1fr);margin-top:70px;border-top:1px solid rgba(255,255,255,.2)}
.cl2 a{padding:26px 0 0;display:flex;flex-direction:column;gap:6px;transition:color .3s}.cl2 a+a{padding-left:28px;border-left:1px solid rgba(255,255,255,.2)}
.cl2 small{font:700 .66rem var(--ub);letter-spacing:.2em;opacity:.5}.cl2 b{font:400 clamp(1.3rem,2.4vw,2rem) var(--sf)}.cl2 a:hover{color:var(--pk)}
@media(max-width:900px){
 .dk{grid-template-columns:1fr;top:calc(76px + var(--n)*10px)}.dk .tx:before{display:none}.dk .im{min-height:200px}
 .gr{grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);height:60vh}.pass{display:none}.vc:nth-child(n+4){display:none}
 .doors{flex-direction:column;height:auto}.door{flex:none;min-height:110px}.door.on{min-height:400px}
 .ph .st{grid-template-columns:1fr;gap:0;justify-items:center;align-content:center}.ph .r{display:none}.ph .l{text-align:center;order:-1;padding:0 20px;margin-bottom:-20px;z-index:2}.ph .l h2{min-height:0;font-size:1.3rem}.ph .l p{min-height:0;font-size:.85rem;margin:auto}.phone{scale:.72;margin-block:-70px}
 .cs .g,.gl .g,.bb .g{grid-template-columns:1fr}.bd2{grid-template-columns:repeat(3,1fr)}.fms{grid-template-columns:1fr 1fr}.fm:not(:nth-child(3n)):after{display:none}.bw .grid{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:520px){.bd2{grid-template-columns:1fr 1fr}.fms{grid-template-columns:1fr}.bw .grid{grid-template-columns:1fr 1fr}.cur2{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.vi,.tick div,.pass,.scr i,.pl i{animation:none}.cur{display:none}.rv{opacity:1;transform:none;transition:none}}
@media(max-width:900px){.spl .g{grid-template-columns:1fr}.spl ol{columns:1}.cl2{grid-template-columns:1fr}.cl2 a+a{padding-left:0;border-left:0;border-top:1px solid rgba(255,255,255,.2);margin-top:20px}.nmx .mt a{opacity:1}.xp .in2{flex-direction:column;align-items:flex-start}.xw .ix{display:none}}
`;

const DIVS = [
  ["Influserv Social", "Digital news, content and the showcase for every campaign, on Instagram, Facebook and YouTube.", IM.c, ["News", "Reels", "Campaign portfolio"], "/social"],
  ["Influserv Talents", "Exclusive, long-term management for models, actors, creators and artists.", IM.d, ["Branding", "Endorsements", "Career growth"], "/talent"],
  ["Talent Management", "Open-market casting and bookings for brands, agencies and productions across India.", IM.k, ["Casting", "Bookings", "Brand pitching"], "/talent-management"],
  ["Talent Academy", "Runway, pageant, acting, makeup and grooming. Skills, confidence and a portfolio.", IM.i, ["Runway", "Pageant", "Acting"], "/academy"],
  ["Experiences", "Fashion shows, ad films, brand events and creative campaigns, from idea to delivery.", IM.e, ["Fashion week", "Ad films", "Activations"], "/experiences"],
];
const WALL = [[IM.hero, -60, -50, -12], [IM.b, 20, -70, 9], [IM.f, 70, -40, -7], [IM.g, 50, -60, 14], [IM.k, -70, 60, 10], [IM.i, -20, 70, -9], [IM.h, 30, 60, 6], [IM.a, 70, 50, -13]];
const HCOLS = [[IM.a, IM.b, IM.c, IM.d], [IM.e, IM.f, IM.g, IM.h], [IM.i, IM.j, IM.k, IM.hero], [IM.b, IM.d, IM.f, IM.h], [IM.c, IM.e, IM.g, IM.i]];
const HR = ["3/4", "1/1", "4/5", "3/5"];


const DOORS = [
  ["I'm a brand", "Campaigns, casting, events, ad films", IM.e, "Share a brief and we run it end to end: concept, talent, production and delivery.", "Start a project", "/contact"],
  ["I'm a creator", "Management or bookings", IM.b, "Sign for long-term management with Influserv Talents, or get booked per assignment through Talent Management.", "Join the roster", "/talent"],
  ["I'm just starting", "Train and get ready", IM.i, "Runway, pageant, acting, makeup and portfolio training at the Talent Academy. Bookings are never guaranteed.", "Join the Academy", "/academy"],
];
const POSTS = [["Breaking", "Live updates from across India.", IM.c], ["Fashion week", "Backstage and runway, as it happens.", IM.e], ["Creator collab", "A new campaign with our creators.", IM.b], ["Brand film", "Behind the scenes of a shoot.", IM.h], ["Launch day", "A brand launch, live.", IM.d]];
const PHT = [["Breaking & national news", "Real-time updates and developments from India and the wider world."], ["Fashion, lifestyle & tech", "Entertainment, business and trending topics, every day, in reels and short video."], ["Campaign showcase", "Influencer activations, creator collaborations and completed brand work."]];
// Sample creators: replace with your real roster
const CRE = [["Alex Carter", "Fashion", IM.hero], ["Zoya Siddiqui", "Style", IM.k], ["Meera Krishnan", "Beauty", IM.b], ["Rohan Nair", "Tech", IM.f], ["Vikram Rao", "Finance", IM.j], ["Ananya Sharma", "Dance", IM.i], ["Kabir Verma", "Comedy", IM.g], ["Arjun Menon", "Auto", IM.h]];
const CURR = ["Runway & ramp walk", "Pageant preparation", "Acting & camera", "Hair & makeup", "Photography", "Personality & etiquette", "Portfolio & test shoots", "Audition prep"];
// Logos from your site. If an image fails to load, the brand name shows instead.
// NOTE: two file names were cut off in what you sent (Peter England, Viviana Mall). Put the full file names.
const ROLES_R = [["model", IM.hero], ["actor", IM.g], ["influencer", IM.b], ["artist", IM.i], ["host", IM.f], ["celebrity", IM.d]];
const XP = [
  ["Fashion shows", "Show concept, production and management for fashion events and fashion week.", IM.e, ["Runway", "Production", "Fashion week"]],
  ["Ad films", "Advertising campaigns, ad films and branded content productions.", IM.h, ["Ad films", "Branded content"]],
  ["Brand launches", "Promotional events, experiential marketing and on-ground activations.", IM.d, ["Launch events", "Activations"]],
  ["Celebrity campaigns", "Celebrity-, model- and influencer-led campaigns matched to your audience.", IM.b, ["Celebrities", "Models", "Influencers"]],
  ["Photoshoots", "Fashion, lifestyle and commercial shoots with creative direction and production planning.", IM.k, ["Fashion", "Lifestyle", "Commercial"]],
];
const HELLO = ["Hello", "നമസ്കാരം", "नमस्ते", "வணக்கம்", "హలో", "ಹಲೋ", "হ্যালো"];
const L = "/videos/logos/";
const BRANDS = [
  ["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"],
  ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"],
  ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"],
  ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"],
  ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"],
].map(([n, f]) => [n, encodeURI(L + f)]);

export default function InfluservHome({ onOpenInquiry }) {
  const root = useRef(null);
  const [dr, setDr] = useState(0), [phI, setPhI] = useState(0), [ri, setRi] = useState(0), [cn, setCn] = useState(0), [xi, setXi] = useState(0);
  const magRef = useRef(null);

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const cl = (v) => Math.min(1, Math.max(0, v)), ease = (t) => 1 - Math.pow(1 - t, 3), sm = (t) => t * t * (3 - 2 * t);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.2 });
    qa(".rv,.pile").forEach((n) => io.observe(n));
    const deck = qa(".dk"), tiles = qa(".gr div"), fd = q(".fd"), scr = q(".scr2"), rows = qa(".nmx .row"), xps = qa(".xp");
    let raf = 0, lp = -1, lr = -1, lc = -1, lx = -1;
    const tick = () => {
      raf = 0;
      const vh = innerHeight;
      deck.forEach((c, i) => { const nx = deck[i + 1]; const t = nx ? cl(1 - nx.getBoundingClientRect().top / vh) : 0; c.style.transform = `scale(${1 - t * 0.07})`; c.style.filter = `brightness(${1 - t * 0.45})`; });
      const cg = q(".cg").getBoundingClientRect(), p = ease(cl((-cg.top / (cg.height - vh)) * 1.6));
      tiles.forEach((t, i) => { const [, x, y, r] = WALL[i]; t.style.transform = `translate(${x * (1 - p)}vw,${y * (1 - p)}vh) rotate(${r * (1 - p)}deg) scale(${0.8 + 0.2 * p})`; });
      const ph = q(".ph").getBoundingClientRect(), pp = cl(-ph.top / (ph.height - vh));
      fd.style.transform = `translateY(${-pp * Math.max(0, fd.scrollHeight - scr.clientHeight)}px)`;
      const pi = Math.min(2, Math.floor(pp * 3)); if (pi !== lp) { lp = pi; setPhI(pi); }
      // talent reel: the word rolls as you scroll
      const rl = q(".rl2").getBoundingClientRect(), rpp = cl(-rl.top / (rl.height - vh)) * (ROLES_R.length - 1), fl = Math.floor(rpp), pos = fl + sm(cl((rpp - fl - 0.3) / 0.4));
      el.style.setProperty("--ri", pos); const rr = Math.round(pos); if (rr !== lr) { lr = rr; setRi(rr); }
      // creators: the name nearest the middle of the screen fills with its photo
      let best = 0, bd = 1e9; rows.forEach((r, i) => { const b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh / 2); if (d < bd) { bd = d; best = i; } });
      if (best !== lc) { lc = best; setCn(best); }
      // experiences: posters wipe up over each other
      const xw = q(".xw").getBoundingClientRect(), xpp = cl(-xw.top / (xw.height - vh)) * (XP.length - 1);
      xps.forEach((pn, i) => { const t = i ? cl(xpp - (i - 1)) : 1; if (i) pn.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`; pn.firstChild.style.transform = `scale(${1.2 - 0.2 * t})`; });
      const xr = Math.round(xpp); if (xr !== lx) { lx = xr; setXi(xr); }
    };
    const on = () => !raf && (raf = requestAnimationFrame(tick));
    const mm = (e) => { el.style.setProperty("--mx", e.clientX + "px"); el.style.setProperty("--my", e.clientY + "px"); };
    tick();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); addEventListener("mousemove", mm);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); removeEventListener("mousemove", mm); };
  }, []);

  // academy spotlight: drifts on its own until you move over it
  useEffect(() => {
    const w = root.current.querySelector(".spw"); let ux = false, raf = 0; const t0 = performance.now();
    const set = (x, y) => { w.style.setProperty("--sx", x + "px"); w.style.setProperty("--sy", y + "px"); };
    const loop = (t) => { if (!ux) { const r = w.getBoundingClientRect(), k = (t - t0) / 1000; set(r.width * (0.5 + 0.3 * Math.sin(k * 0.7)), r.height * (0.5 + 0.3 * Math.sin(k * 0.5 + 1))); } raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const mv = (e) => { ux = true; const r = w.getBoundingClientRect(); set(e.clientX - r.left, e.clientY - r.top); }, lv = () => { ux = false; };
    w.addEventListener("pointermove", mv); w.addEventListener("pointerleave", lv);
    return () => { cancelAnimationFrame(raf); w.removeEventListener("pointermove", mv); w.removeEventListener("pointerleave", lv); };
  }, []);

  // brand logos can be picked up and moved
  const drag = {
    down: (e) => { const t = e.currentTarget; t.setPointerCapture(e.pointerId); t._d = { sx: e.clientX - (t._x || 0), sy: e.clientY - (t._y || 0) }; t.style.zIndex = 20; t.style.cursor = "grabbing"; t.style.scale = "1.08"; },
    move: (e) => { const t = e.currentTarget; if (!t._d) return; t._x = e.clientX - t._d.sx; t._y = e.clientY - t._d.sy; t.style.transform = `translate(${t._x}px,${t._y}px)`; },
    up: (e) => { const t = e.currentTarget; t._d = null; t.style.scale = ""; t.style.cursor = ""; },
  };
  // the round contact button leans toward your cursor
  const mag = (e) => { const b = magRef.current; if (!b) return; const r = b.parentNode.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); b.style.transform = Math.hypot(dx, dy) < 300 ? `translate(${dx * 0.25}px,${dy * 0.25}px)` : ""; };
  const unmag = () => { if (magRef.current) magRef.current.style.transform = ""; };
  const talk = () => (onOpenInquiry ? onOpenInquiry(null) : (location.href = "mailto:hello@influserv.com"));

  return (
    <div ref={root}>
      <style>{CSS}</style>
      {/* <div className="spot" aria-hidden="true" />
      <div className="cur l" aria-hidden="true">INFLU</div><div className="cur r" aria-hidden="true">SERV</div> */}

      <main>
        {/* HERO: columns drifting up and down */}
        <section className="hero">
          <div className="vcs" aria-hidden="true">
            {HCOLS.map((c, i) => (
              <div className={"vc" + (i % 2 ? " dn" : "")} key={i} style={{ "--du": 46 + i * 7 + "s", marginTop: i % 2 ? -120 : 0 }}>
                <div className="vi">{[...c, ...c].map((im, k) => <img key={k} src={U(im, 500)} alt="" style={{ aspectRatio: HR[(k + i) % 4] }} />)}</div>
              </div>
            ))}
          </div>
          <div className="pass" style={{ "--r": "-6deg", left: "9vw", top: "30vh" }}>✓ Verified creator</div>
          <div className="pass" style={{ "--r": "5deg", right: "9vw", top: "58vh", animationDelay: "-3s" }}>★ Now booking</div>
          <div className="hc">
            <span className="lab">Influencers · Talent · Media · Experiences</span>
            <h1>Where creators become <span className="sf">household names.</span></h1>
            <p>Influserv connects brands, creators, models, artists and media. We train, represent, book and showcase talent, and run the campaigns that get them seen.</p>
            <div className="row"><a href="/contact" className="btn">Partner with us →</a><a href="/creators" className="btn o">Meet the creators</a></div>
          </div>
          <div className="scr">SCROLL<i /></div>
        </section>

        <div className="tick" aria-hidden="true"><div>{[0, 1].map((k) => ["Influencers", "Models", "Actors", "Creators", "Artists", "Brands", "Fashion shows", "Ad films"].map((t) => <span key={t + k}>{t} ✦</span>))}</div></div>

        {/* DIVISIONS: stacked deck */}
        <section className="deck pad" id="divisions">
          <span className="lab">Five divisions</span>
          <h2 className="rv">One ecosystem, <span className="sf">five stages.</span></h2>
          <div style={{ marginTop: 50 }}>
            {DIVS.map(([n, t, im, pts, href], i) => (
              <article className={`dk t${i}`} style={{ "--n": i }} key={n}>
                <div className="im"><img src={U(im, 1000)} alt={n} loading="lazy" /></div>
                <div className="tx">
                  <div className="no"><span>ADMIT ONE</span><span>0{i + 1} / 05</span></div>
                  <div><h3>{n}</h3><p>{t}</p></div>
                  <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="go" href={href}>Explore →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* COLLAGE: scroll-scrubbed assemble */}
        <section className="cg">
          <div className="st pad">
            <div className="hd"><span className="lab">Everything connects</span><h2>Scattered talent. <span className="sf">One ecosystem.</span></h2><p className="sub">Keep scrolling and watch it come together: media, talent, training and experiences, working as one.</p></div>
            <div className="gr">{WALL.map(([im], i) => <div key={i}><img src={U(im, 600)} alt="" loading="lazy" /></div>)}</div>
          </div>
        </section>


        {/* THREE DOORS */}
        <section className="sx pad dark" id="doors">
          <h2 className="hd2 rv">Brand, creator, or just starting out?</h2>
          <div className="doors">
            {DOORS.map(([t, s, im, d, cta, href], i) => (
              <article className={"door" + (dr === i ? " on" : "")} key={t} tabIndex={0} onMouseEnter={() => setDr(i)} onFocus={() => setDr(i)} onClick={() => setDr(i)}>
                <img src={U(im, 1000)} alt="" loading="lazy" />
                <small>0{i + 1}</small><h3>{t}</h3><span style={{ fontSize: ".82rem", opacity: .8 }}>{s}</span>
                <div className="mo"><p>{d}</p><a href={href} className="btn">{cta} →</a></div>
              </article>
            ))}
          </div>
        </section>

        {/* INFLUSERV SOCIAL: phone feed */}
       {/* INFLUSERV SOCIAL: phone feed */}
<section className="ph bg-white text-[#120B1E]" id="social">
  <div className="st pad">
    <div className="l">
      <h2 key={"h" + phI} className="sw text-[#120B1E]">
        {PHT[phI][0]}
      </h2>
      <p key={"p" + phI} className="sw text-neutral-600">
        {PHT[phI][1]}
      </p>
      <a
        href="/social"
        className="btn text-white"
        style={{ background: "#000", borderColor: "#000" }}
      >
        Follow Influserv Social →
      </a>
    </div>

    <div className="phone shadow-2xl" aria-hidden="true">
      <div className="scr2">
        <div className="bar2">influserv.social</div>
        <div className="fd">
          {POSTS.map(([t, c, im]) => (
            <div className="pst" key={t}>
              <div className="h">
                <i />
                influserv.social · {t}
              </div>
              <img src={U(im, 500)} alt="" loading="lazy" />
              <div className="a">♡ ✉ ➤</div>
              <p>{c}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="r text-[#120B1E]">
      {["Instagram", "Facebook", "YouTube"].map((p, i) => (
        <div className={"pl" + (phI === i ? " on" : "")} key={p}>
          <i />
          {p}
        </div>
      ))}
      <span className="text-neutral-500" style={{ fontSize: ".8rem", marginTop: 8 }}>
        News · Reels · Campaign portfolio
      </span>
    </div>
  </div>
</section>

        {/* TALENT MANAGEMENT: the word rolls as you scroll */}
        <section className="rl2" id="casting">
          <div className="st">
            <div className="bgs" aria-hidden="true">{ROLES_R.map(([, im], i) => <img key={i} className={ri === i ? "on" : ""} src={U(im, 1400)} alt="" loading="lazy" />)}</div>
            <div className="c">
              <p className="pre">Need a</p>
              <div className="win" aria-hidden="true"><div className="strip">{ROLES_R.map(([r]) => <span key={r}>{r}</span>)}</div></div>
              <p className="post">for your next project?</p>
              <p className="sm">Talent Management sources and books models, actors, influencers, artists and celebrities across India. Freelancers and non-exclusive talent included.</p>
              <a className="btn" href="/talent-management">Request talent →</a>
            </div>
            <div className="cnt" aria-hidden="true">0{ri + 1} / 0{ROLES_R.length}</div>
          </div>
        </section>

  {/* CREATORS: giant names fill with photos */}
<section
  className="sx pad nmx"
  id="creators"
  style={{ backgroundColor: "#ffffff", color: "#120B1E" }}
>
  <h2 className="an rv" style={{ color: "#120B1E" }}>
    The roster
  </h2>
  <p className="intro" style={{ color: "rgba(18, 11, 30, 0.7)" }}>
    Scroll, or hover a name. Sample roster, replace with your own creators and photos.
  </p>
  <div>
    {CRE.map(([n, t, im], i) => {
      const [f, l] = n.split(" ");
      return (
        <div
          className={"row" + (cn === i ? " on" : "")}
          key={n}
          onMouseEnter={() => setCn(i)}
        >
          <a className="nm" href="/creators" aria-label={n}>
            <span className="o" aria-hidden="true">
              {f}
            </span>
            <span
              className="f"
              aria-hidden="true"
              style={{ backgroundImage: `url(${U(im, 900)})` }}
            >
              {f}
            </span>
          </a>
          <div className="mt">
            <b>{l}</b>
            <span>{t}</span>
            <br />
            <a href="/creators">View profile →</a>
          </div>
        </div>
      );
    })}
  </div>
  <a className="all" href="/creators">
    See all creators →
  </a>
</section>

        {/* EXPERIENCES: full-screen posters wipe over each other */}
        <section className="xw" id="experiences">
          <div className="st">
            {XP.map(([t, d, im, tg], i) => (
              <div className="xp" key={t} style={i ? { clipPath: "inset(100% 0 0 0)" } : undefined}>
                <img src={U(im, 1600)} alt="" loading="lazy" />
                <div className="tt"><h3>{t}</h3><div className="in2"><p>{d}</p><div className="tg">{tg.map((x) => <span key={x}>{x}</span>)}</div><a className="btn" href="/experiences">Explore →</a></div></div>
              </div>
            ))}
            <div className="hd4">INFLUSERV EXPERIENCES</div>
            <div className="ix" aria-hidden="true">{XP.map((_, i) => <span key={i} className={xi === i ? "on" : ""}>0{i + 1}</span>)}</div>
          </div>
        </section>

        {/* ACADEMY: move the spotlight */}
        <section className="sx pad spl" id="academy">
          <div className="g">
            <div className="spw" aria-hidden="true"><img className="dm" src={U(IM.k, 1000)} alt="" /><img className="lt2" src={U(IM.k, 1000)} alt="" /><div className="rg" /><small>TALENT ACADEMY</small></div>
            <div>
              <h2 className="an rv">Step into the light</h2>
              <p className="sub">Practical training in presentation, performance and professional readiness for fashion, pageant, entertainment and media.</p>
              <ol>{CURR.map((c) => <li key={c}>{c}</li>)}</ol>
              <a href="/academy" className="btn">Join the Academy →</a>
              <p className="fine">A course does not create an exclusive agreement or guarantee bookings. Selected participants may be introduced to opportunities through our talent divisions.</p>
            </div>
          </div>
        </section>

        {/* BRANDS: a heap of logos you can pick up */}
        <section className="sx pad bpl" id="brands">
          <div className="top">
            <div className="cn rv">{BRANDS.length}</div>
            <div><h2 className="an rv">brands we've<br />worked with</h2><p>Drag a logo around. They're not glued down.</p></div>
          </div>
          <div className="pile">{BRANDS.map(([n, src], i) => (
            <button className="tl2" key={n} style={{ "--r": ((i * 37) % 29) - 14 + "deg", "--d": ((i * 53) % 17) * 0.07 + "s" }} onPointerDown={drag.down} onPointerMove={drag.move} onPointerUp={drag.up} onPointerCancel={drag.up} aria-label={n}>
              <img src={src} alt={n} draggable="false" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; }} />
              <span className="fb">{n}</span>
            </button>
          ))}</div>
        </section>

     
      </main>
    </div>
  );
}