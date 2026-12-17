import { useEffect, useRef, useState } from "react";

/* Influserv HOME PAGE: one glass card travels down the page. Content only, your header and footer stay separate.
   All text, headings, links, title, description and schema follow the SEO & Content document of 11 Dec 2026, section 1 (Homepage).
   Plain React, no extra libraries. All styles start with .ifh, so they cannot change your header or footer. */
const BRAND = { pink: "#F2579A", purple: "#8A3FFC", btn1: "#A83A92", btn2: "#6A35CC", text: "#DDB0F2" }; // glass colours; btn1 and btn2 are the buttons
// SPEED. Smaller numbers = slower and softer.
const SCROLL = { wheel: 0.75, glide: 4.2, follow: 4.6, touch: 9, logos: 0.85 }; // mouse wheel, how softly it stops, how softly the card follows (computer, phone), logos per second

// [CONFIRM] Sample photos. Replace with your own WebP files (Step 8 of the document).
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

const CSS = `
/* Fonts: your own copy in public/fonts/ is used first. If it is not there yet, the same font comes from a CDN. */
@font-face{font-family:Unbounded;src:url(/fonts/unbounded.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/unbounded:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 900;font-display:swap}
@font-face{font-family:'Plus Jakarta Sans';src:url(/fonts/jakarta.woff2) format('woff2'),url(https://cdn.jsdelivr.net/fontsource/fonts/plus-jakarta-sans:vf@latest/latin-wght-normal.woff2) format('woff2');font-weight:200 800;font-display:swap}
.ifh{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.ifh) *{box-sizing:border-box;margin:0;padding:0}
:where(.ifh) a{color:inherit;text-decoration:none}
:where(.ifh) ul,:where(.ifh) ol{list-style:none}
:where(.ifh) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.ifh) img{display:block;max-width:none}
.ifh :focus-visible{outline:3px solid #fff;outline-offset:4px}
.ifh h2,.ifh h3,.ifh .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.ifh h2{font-size:clamp(1.75rem,3.7vw,3.5rem)}
.ifh h3{font-size:clamp(1.45rem,2.5vw,2.4rem)}
.ifh .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.ifh .sec{position:relative;z-index:1;padding:clamp(90px,14vh,160px) var(--pad)}
.ifh .pin{position:relative;z-index:1}
.ifh .st{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
.ifh .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* the ribbon canvas stays behind everything and ends with this page, so it never covers your footer */
.ifh .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.ifh .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}

/* glass */
.ifh .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.ifh .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.ifh .gl:hover:after{opacity:1}}

.ifh .btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:12px 30px;border-radius:99px;color:#fff;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;
 background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -12px 22px -10px rgba(255,255,255,.28),0 16px 40px -14px var(--b2);transition:filter .3s,box-shadow .3s}
.ifh .btn:before{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transition:left .7s;pointer-events:none}
@media(hover:hover){.ifh .btn:hover{filter:brightness(1.18)}.ifh .btn:hover:before{left:120%}}
.ifh .btn.o{background:linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2)}

/* section headings come into focus once */
.ifh .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity 1.2s,filter 1.4s,transform 1.5s cubic-bezier(.16,.8,.2,1)}
.ifh .fo.in{opacity:1;filter:none;transform:none}

/* ---- the journey: one pinned scene, one glass card ---- */
.ifh .jr{height:calc(100vh + 6.6*140vh)}
.ifh .jr .st{perspective:1600px}

/* opening: the sentence reads across, through the card */
.ifh .op{position:absolute;inset:0;z-index:2;padding:100px var(--pad) clamp(24px,5vh,52px);display:grid;grid-template:auto 1fr auto/1fr min(25vw,41vh) 1fr;column-gap:clamp(20px,2.6vw,48px);align-items:center}
.ifh .op h1{grid-column:1/-1;font:600 clamp(.92rem,1.1vw,1.05rem)/1.5 'Plus Jakarta Sans',sans-serif;text-align:center}
.ifh .op .disp{display:contents}.ifh .op .disp span{font-size:clamp(1.9rem,3.2vw,3.7rem);line-height:1.14}
.ifh .op .a{text-align:right}
.ifh .op .slot{align-self:center;width:100%;aspect-ratio:.74;max-height:100%}
.ifh .op .ft{grid-column:1/-1;display:flex;justify-content:space-between;align-items:flex-end;gap:40px}
.ifh .op .ft p{max-width:56ch;color:var(--soft);font-size:.96rem}.ifh .op .row{display:flex;gap:12px;flex:none}

.ifh .bad{grid-column:1/-1;display:flex;justify-content:flex-end;gap:6px 26px;flex-wrap:wrap;font-weight:600;font-size:.88rem;margin-top:14px}.ifh p{text-wrap:pretty}

/* the card */
.ifh .card{position:absolute;left:50%;top:50%;z-index:4;will-change:transform,width,height;background:linear-gradient(140deg,rgba(255,255,255,.34),rgba(255,255,255,.06) 40%,color-mix(in srgb,var(--pu) 34%,transparent)),rgba(8,2,16,.3)}
.ifh .card .in2{position:absolute;inset:var(--fr,10px);border-radius:calc(var(--cr,30px) - var(--fr,10px));overflow:hidden;background:#000}
.ifh .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ifh .card .ly{position:absolute;inset:0;isolation:isolate}
.ifh .card .ly:nth-child(3){background:#000}
.ifh .card .fz{filter:blur(9px) brightness(.8) saturate(.9);transform:scale(1.15)}
.ifh .card .tint{position:absolute;inset:0;background:linear-gradient(150deg,rgba(255,255,255,.28),transparent 45%,color-mix(in srgb,var(--pk) 40%,transparent)),color-mix(in srgb,var(--pu) 26%,transparent)}
.ifh .card .clr{clip-path:circle(var(--lr,90px) at var(--sx,50%) var(--sy,40%))}
.ifh .card .rg{position:absolute;left:0;top:0;width:calc(2*var(--lr,90px));aspect-ratio:1;border-radius:50%;transform:translate(calc(var(--sx,50%) - 50%),calc(var(--sy,40%) - 50%));box-shadow:inset 0 2px 3px rgba(255,255,255,.8),inset 0 -14px 34px -8px var(--pk),inset 0 0 0 1px rgba(255,255,255,.35),0 24px 50px rgba(0,0,0,.4)}
.ifh .tag{position:absolute;left:12px;right:12px;bottom:12px;padding:12px 18px;border-radius:16px;font-size:.9rem;line-height:1.4;background:rgba(10,2,18,.5);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.12)}
.ifh .tag b{display:block;font:400 1.12rem/1.35 var(--disp);letter-spacing:-.03em}.ifh .tag b:first-letter{text-transform:uppercase}
.ifh .ly .fd0{opacity:0;transition:opacity .6s}.ifh .ly .fd0.on{opacity:1}
/* cards that fan out from behind it */
.ifh .gh{position:absolute;left:50%;top:50%;z-index:3;padding:8px;will-change:transform}
.ifh .gh img{width:100%;height:100%;object-fit:cover;border-radius:20px;filter:brightness(.62)}
/* phone feed */
.ifh .top{position:absolute;inset:0 0 auto;z-index:2;padding:15px 0 10px;text-align:center;font-weight:700;font-size:.82rem;background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.ifh .pst{padding:0 8px 18px}.ifh .pst:first-child{padding-top:54px}.ifh .pst img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px}
.ifh .pst b{display:block;padding:10px 8px 0;font-size:.84rem}.ifh .pst p{padding:0 8px;font-size:.78rem;line-height:1.45;color:var(--soft)}
/* event photos open through ribbed glass */
.ifh .po{position:absolute;inset:0;overflow:hidden}
.ifh .rb{position:absolute;top:0;bottom:0;width:calc(12.5% + 1px);overflow:hidden}.ifh .rb i{position:absolute;inset:0}
.ifh .rb img{position:absolute;top:0;width:800%;height:100%;object-fit:cover}
.ifh .rb:after{content:"";position:absolute;inset:0;opacity:var(--f,0);background:linear-gradient(90deg,rgba(255,255,255,.5),transparent 22%,rgba(0,0,0,.1) 60%,color-mix(in srgb,var(--pu) 60%,rgba(0,0,0,.5)))}

/* words beside the card */
.ifh .pt{position:absolute;z-index:5;top:84px;bottom:100px;width:min(37vw,620px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;will-change:opacity}
.ifh .pt.l{left:var(--pad)}.ifh .pt.r{right:var(--pad)}
.ifh .pt .n{color:var(--tx);font-weight:700;margin-bottom:12px}
.ifh .pt h2,.ifh .pt .tl{font:300 clamp(1.7rem,3.1vw,3.1rem)/1.14 var(--disp);letter-spacing:-.035em}
.ifh .pt h2 em{font-style:normal;display:grid;font-size:1.5em;line-height:1.2;font-weight:500;letter-spacing:-.055em}
.ifh .pt h2 em span{grid-area:1/1;opacity:0;transform:translateY(.25em);transition:opacity .18s,transform 0s .2s}.ifh .pt h2 em span.on{opacity:1;transform:none;transition:opacity .5s .16s,transform .7s cubic-bezier(.16,.8,.2,1) .16s}.ifh .pt h2 em .sr{transition:none}
.ifh .pt .p{color:var(--soft);margin:18px 0;max-width:54ch}
.ifh .pt ul{display:flex;flex-wrap:wrap;gap:6px 26px;font-weight:600;font-size:.95rem;margin-bottom:26px}
.ifh .pt ul.two{display:grid;grid-template-columns:auto auto;gap:6px 34px}
.ifh .fine{font-size:.82rem;line-height:1.55;color:rgba(255,255,255,.66);max-width:58ch;margin-top:16px}
.ifh .ev{position:absolute;z-index:5;left:var(--pad);bottom:clamp(20px,5vh,52px);width:min(580px,calc(100vw - 2*var(--pad)));padding:clamp(22px,2.6vw,40px);display:grid;background-color:rgba(8,2,16,.5)}
.ifh .ev .n{color:#fff;font-weight:700;margin-bottom:10px}
.ifh .ev .tt{grid-area:2/1;opacity:0;filter:blur(12px);visibility:hidden;transition:opacity .5s,filter .5s,visibility .5s}.ifh .ev .tt.on{opacity:1;filter:none;visibility:visible}
.ifh .ev h3{font-size:clamp(1.65rem,3.4vw,3.1rem)}.ifh .ev .tt p{margin:12px 0 0;color:rgba(255,255,255,.88)}.ifh .ev .tg{display:flex;flex-wrap:wrap;gap:2px 20px;margin-top:10px;font-weight:600;font-size:.92rem}.ifh .ev .btn{grid-area:3/1;justify-self:start;margin-top:22px}

/* the path under the scene */
.ifh .path{position:absolute;z-index:6;left:50%;bottom:22px;transform:translateX(-50%);width:min(820px,calc(100vw - 2*var(--pad)));text-align:center}
.ifh .path .ln{height:2px;border-radius:2px;background:rgba(255,255,255,.22);margin-bottom:4px}.ifh .path .ln i{display:block;height:100%;background:linear-gradient(90deg,var(--b1),var(--tx));box-shadow:0 0 14px var(--b1);transform-origin:0 50%;transform:scaleX(var(--go,0))}
.ifh .path div+div{display:grid;grid-template-columns:repeat(5,1fr)}
.ifh .path button{padding:10px 2px;font-size:.84rem;font-weight:600;text-align:center;color:rgba(255,255,255,.62);transition:color .3s}.ifh .path button:hover,.ifh .path button.on{color:#fff}

/* ---- people: a turning ring of portraits ---- */
.ifh .ppl{text-align:center;overflow:clip}
.ifh .ppl .sub{margin-inline:auto}
.ifh .car{position:relative;height:min(62vh,540px);margin-top:44px;perspective:1500px;touch-action:pan-y;cursor:grab;user-select:none}
.ifh .car:active{cursor:grabbing}
.ifh .car a{position:absolute;left:50%;top:0;height:100%;aspect-ratio:.72;margin-left:calc(min(62vh,540px)*-.36);padding:10px;border-radius:30px;will-change:transform}
.ifh .car img{width:100%;height:100%;object-fit:cover;border-radius:21px;pointer-events:none}
.ifh .who{display:flex;justify-content:center;align-items:center;gap:clamp(14px,3vw,40px);margin:26px 0 30px}
.ifh .who .wn{width:min(440px,56vw)}.ifh .who b{display:block;font:300 clamp(1.25rem,2.6vw,2.3rem)/1.25 var(--disp);letter-spacing:-.04em}.ifh .who span{color:var(--soft)}
.ifh .who button{flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center}.ifh .who button svg{width:20px}

.ifh .who a{display:inline-block;margin-top:6px;font-weight:600;color:var(--tx);text-decoration:underline;text-underline-offset:5px}

/* ---- logos move by themselves ---- */
.ifh .brd{padding-inline:0;overflow:clip}.ifh .brd>h2,.ifh .brd>.sub{margin-inline:var(--pad)}
/* logos ride a wave, and each one is enlarged as it passes the glass lens */
.ifh .brd{overflow:clip}
.ifh .flow{--w:188px;--lens:318px;position:relative;height:430px;margin-top:8px;cursor:grab;touch-action:pan-y;user-select:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.ifh .flow:active{cursor:grabbing}
.ifh .flow li{position:absolute;left:50%;top:50%;width:var(--w);height:calc(var(--w)*.58);margin:calc(var(--w)*-.29) 0 0 calc(var(--w)*-.5);will-change:transform,opacity}
.ifh .lg{padding:calc(var(--w)*.09);display:grid;place-items:center;border-radius:calc(var(--w)*.13);background:#fff;color:#000}
.ifh .lg img{width:auto;height:auto;pointer-events:none;max-width:100%;max-height:100%;min-height:0;object-fit:contain}.ifh .lg span{display:none;font-weight:700;text-align:center;line-height:1.2}
.ifh .flow .far{filter:blur(3px)}
.ifh .flow .eye{z-index:3;width:var(--lens);height:var(--lens);margin:calc(var(--lens)/-2);border-radius:50%;pointer-events:none;background:radial-gradient(circle at 30% 18%,rgba(255,255,255,.2),transparent 34%);box-shadow:inset 0 3px 5px rgba(255,255,255,.85),inset 0 -26px 54px -10px var(--pk),inset 0 0 0 1.5px rgba(255,255,255,.4),0 0 90px -10px var(--pu),0 34px 70px rgba(0,0,0,.5)}
.ifh .now{position:relative;margin-top:-18px;text-align:center;font:300 clamp(1.15rem,2vw,1.8rem)/1.2 var(--disp);letter-spacing:-.04em;min-height:1.3em;transition:opacity .35s}
/* ---- one roof: the words light up as you scroll ---- */
.ifh .say{min-height:100vh;display:grid;place-content:center;text-align:center}
.ifh .say h2{font-size:clamp(1.75rem,3.1vw,3.3rem);max-width:10.5em;margin-inline:auto}.ifh .say h2 span{opacity:.14}
.ifh .say .sub{margin:24px auto 0;max-width:40ch}

/* ---- all divisions in one sheet of glass ---- */
.ifh .idx .gl{margin-top:44px}
.ifh .idx li{--f:0;position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:1fr 1.15fr 300px;gap:clamp(18px,3vw,56px);align-items:center;min-height:178px;padding:26px 30px 26px clamp(22px,3vw,46px)}
.ifh .idx li+li{border-top:1px solid var(--line)}
/* the photo waits behind frosted glass and clears as its row reaches the middle of the screen */
.ifh .idx .im{position:absolute;z-index:-1;right:0;top:0;bottom:0;width:46%;overflow:hidden;opacity:calc(.12 + .88*var(--f));-webkit-mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.55) 45%,#000 80%);mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.55) 45%,#000 80%)}
.ifh .idx img{width:100%;height:100%;object-fit:cover;transform:scale(calc(1.22 - .18*var(--f)))}
.ifh .idx h3{font-size:clamp(1.3rem,2.15vw,2.1rem)}.ifh .idx p{color:var(--soft);font-size:.98rem}.ifh .idx small{display:block;margin-top:8px;font:500 .88rem/1.5 'Plus Jakarta Sans',sans-serif;letter-spacing:0;color:var(--tx)}
.ifh .idx .go2{justify-content:flex-end;display:flex;align-items:center;gap:12px;font-weight:700;font-size:.92rem;text-shadow:0 1px 10px #000}.ifh .idx .go2:after{content:"";position:absolute;inset:0}
.ifh .idx .go2 i{flex:none;display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:linear-gradient(115deg,var(--b1),var(--b2));box-shadow:inset 0 1px 0 rgba(255,255,255,.55);transform:scale(calc(.86 + .14*var(--f)))}.ifh .idx .go2 svg{width:18px}
@media(hover:hover){.ifh .idx li{transition:background .4s}.ifh .idx li:hover{background:rgba(255,255,255,.06)}}
.ifh .idx ul.gl>li:first-child{border-radius:28px 28px 0 0}.ifh .idx ul.gl>li:last-child{border-radius:0 0 28px 28px}
.ifh .app{padding:clamp(22px,2.4vw,34px);display:flex;align-items:center;justify-content:space-between;gap:30px}.ifh .idx .app{margin-top:16px}
.ifh .app p{max-width:58ch;margin-top:8px}.ifh .app .btn{flex:none}

/* ---- academy: each class steps into the light ---- */
.ifh .aca{display:grid;grid-template-columns:.86fr 1.14fr;gap:clamp(30px,6vw,100px);align-items:start}
.ifh .aca h2{font-size:clamp(1.6rem,2.7vw,2.6rem)}.ifh .aca .gl{position:sticky;top:110px;padding:clamp(24px,3vw,46px)}
.ifh .aca .gl p{color:var(--soft);margin:18px 0 26px}.ifh .aca .gl .fine{margin:18px 0 0}
.ifh .aca li{font:300 clamp(1.5rem,2.6vw,2.7rem)/1.18 var(--disp);letter-spacing:-.04em;padding:clamp(18px,3.4vh,34px) 0;opacity:.2}

/* faq */
.ifh .faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,6vw,100px);align-items:start;padding-bottom:clamp(120px,22vh,220px)}
.ifh .faq .gl{padding:6px clamp(18px,2.6vw,38px)}
.ifh .q+.q{border-top:1px solid var(--line)}
.ifh .q h3{font:600 1.08rem/1.4 'Plus Jakarta Sans',sans-serif;letter-spacing:-.01em}
.ifh .q button{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:20px;width:100%;padding:24px 0}
.ifh .q i{flex:none;width:16px;height:16px;background:linear-gradient(var(--tx) 0 0) 50%/100% 2px no-repeat,linear-gradient(var(--tx) 0 0) 50%/2px 100% no-repeat;transition:transform .4s}.ifh .q.o i{transform:rotate(45deg)}
.ifh .qa{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .45s,visibility .45s}.ifh .q.o .qa{grid-template-rows:1fr;visibility:visible}
.ifh .qa>div{overflow:hidden}.ifh .qa p{color:var(--soft);padding-bottom:26px;max-width:66ch}


/* ---- a line of words that drifts ---- */
.ifh .tick{position:relative;z-index:1;overflow:hidden;padding:20px 0;border-radius:0}.ifh .tick div{display:flex;width:max-content;animation:ifh-t 80s linear infinite}
.ifh .tick span{font:400 clamp(1rem,1.5vw,1.4rem)/1.2 var(--disp);letter-spacing:-.02em;white-space:nowrap}.ifh .tick i{font-style:normal;color:var(--tx);padding:0 1.2em}
@keyframes ifh-t{to{transform:translateX(-50%)}}

/* ---- brand, creator or model ---- */
.ifh .three{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:46px;perspective:1700px}
/* three panes of a folding screen: they open flat, and their glass clears */
.ifh .three .im:after{content:"";position:absolute;inset:0;opacity:var(--fr,0);background:linear-gradient(150deg,rgba(255,255,255,.3),transparent 45%,color-mix(in srgb,var(--pk) 45%,transparent)),color-mix(in srgb,var(--pu) 40%,rgba(8,2,16,.5))}
.ifh .three .im img{transform:scale(calc(1.02 + .2*var(--fr,0)))}
.ifh .three article{will-change:transform;display:flex;flex-direction:column;align-items:flex-start;padding:12px;border-radius:32px}
.ifh .three .im{position:relative;width:100%;aspect-ratio:16/11;border-radius:22px;overflow:hidden}
.ifh .three .tx{display:flex;flex:1;flex-direction:column;align-items:flex-start;gap:12px;padding:24px 16px 14px;width:100%}
.ifh .three h3{font-size:clamp(1.3rem,1.9vw,1.85rem)}.ifh .three p{color:var(--soft);font-size:.96rem;margin-bottom:10px}.ifh .three .btn{margin-top:auto}

/* ---- last call ---- */
.ifh .last{padding-top:10px}.ifh .last .gl{border-radius:40px;padding:clamp(36px,6.5vw,104px) clamp(22px,6vw,100px);text-align:center;display:grid;justify-items:center;gap:24px}
.ifh .last h2{font-size:clamp(1.9rem,4.6vw,4.4rem)}.ifh .last p{color:var(--soft);max-width:62ch}

.ifh .rise{will-change:transform,opacity}
/* phones and tablets held upright: a big card, and a sheet of glass over its lower half */
@media(max-width:900px) and (max-aspect-ratio:13/10){
 .ifh .jr{height:calc(100vh + 6.6*125vh)}
 .ifh .op{z-index:5;display:flex;flex-direction:column;align-items:center;text-align:center;padding:78px 16px 12px;pointer-events:none}.ifh .op a{pointer-events:auto}
 .ifh .op h1{font-size:clamp(.8rem,2.1vw,1.05rem);line-height:1.4;max-width:34ch}
 .ifh .op .disp span{max-width:12.5em;font-size:clamp(1.5rem,min(7.6vw,5svh),3.2rem);line-height:1.12}.ifh .op .a{text-align:center;margin-top:8px}.ifh .op .b{margin-bottom:14px;text-shadow:0 2px 24px rgba(0,0,0,.65)}
 .ifh .op .slot{flex:1;width:100%;min-height:40px;aspect-ratio:auto}
 .ifh .op .ft,.ifh .pt,.ifh .pt.l,.ifh .pt.r{background:linear-gradient(140deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%),rgba(8,2,16,.62);-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 50px -30px var(--b1);border-radius:30px}
 .ifh .op .ft{flex-direction:column;align-items:stretch;gap:12px;width:100%;max-width:620px;padding:16px 14px 12px}.ifh .op .ft p{max-width:none;color:rgba(255,255,255,.88);font-size:clamp(.8rem,min(3.45vw,2.1svh),1.02rem);line-height:1.48}
 .ifh .op .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ifh .op .btn{min-height:50px;padding:7px 10px;font-size:clamp(.78rem,3.4vw,.92rem)}
 .ifh .bad{justify-content:center;font-size:clamp(.66rem,2.9vw,.82rem);gap:2px 14px;margin:9px 0 0}
 .ifh .pt,.ifh .pt.l,.ifh .pt.r{left:8px;right:8px;top:auto;bottom:7px;width:auto;max-width:640px;margin-inline:auto;padding:20px 16px 9px 18px}
 .ifh .pt .n{margin-bottom:5px;font-size:.88rem}.ifh .pt h2,.ifh .pt .tl{font-size:clamp(1.3rem,min(6.2vw,4.2svh),2.3rem)}.ifh .pt .p{margin:9px 0 12px;font-size:clamp(.88rem,min(3.75vw,2.35svh),1.08rem);line-height:1.5;color:rgba(255,255,255,.88)}.ifh .pt ul{gap:2px 16px;font-size:clamp(.8rem,3.4vw,.95rem);margin-bottom:13px}
 .ifh .pt .btn,.ifh .ev .btn{min-height:52px;width:100%;padding-inline:12px;font-size:clamp(.8rem,3.6vw,.95rem)}
 .ifh .card .fz{filter:none}.ifh .card,.ifh .gh{-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.14)}.ifh .gh img{filter:none;opacity:.6}
 .ifh .ly .fz,.ifh .ly .clr{top:-15%;height:118%}.ifh .op .ft p{text-wrap:balance}
 /* the progress line sits just under the menu */
 .ifh .path{top:74px;bottom:auto;width:min(46vw,260px)}.ifh .path button{font-size:0;height:22px;padding:0}
 .ifh .tag,.ifh .card .tag{top:10px;bottom:auto;left:10px;right:auto;padding:8px 14px;font-size:.78rem;-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(10,2,18,.72)}.ifh .card .tag b{font-size:.94rem}
 .ifh .top{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(0,0,0,.78);font-size:.74rem}
 .ifh .ev{left:8px;right:8px;width:auto;max-width:640px;margin-inline:auto;bottom:7px;padding:20px 16px 9px 18px;border-radius:30px}.ifh .ev .tt p{font-size:clamp(.88rem,3.75vw,1.05rem);line-height:1.5;margin-top:8px}.ifh .ev .btn{margin-top:14px}.ifh .ev .n{margin-bottom:5px}
}
/* room beside the main button for the round WhatsApp button */
@media(max-width:700px) and (max-aspect-ratio:13/10){.ifh .pt .btn,.ifh .ev .btn,.ifh .sec .three .btn{width:calc(100% - 58px)}}
@media(max-height:560px) and (max-width:900px) and (max-aspect-ratio:13/10){.ifh .op{padding-top:74px}.ifh .op h1{font-size:.74rem}.ifh .op .disp span{font-size:1.32rem}.ifh .op .b{margin-bottom:8px}.ifh .op .ft{padding:11px 12px 10px;gap:9px}.ifh .op .ft p{font-size:.735rem;line-height:1.4}.ifh .op .btn{min-height:44px;font-size:.76rem}.ifh .bad{margin-top:6px;font-size:.64rem}.ifh .pt{padding-top:14px!important}.ifh .pt .p{font-size:.84rem;line-height:1.42;margin:6px 0 9px}.ifh .pt ul{margin-bottom:9px}}
/* phones held sideways */
@media(max-height:520px) and (min-aspect-ratio:13/10){
 .ifh .op{padding:78px var(--pad) 10px;grid-template-columns:1fr 27vh 1fr}.ifh .op .ft{gap:20px}.ifh .op .row{gap:8px}.ifh .op h1{display:block;font-size:.8rem}.ifh .op .ft p{font-size:.72rem;line-height:1.4}.ifh .op .disp span{font-size:3.3vw}.ifh .op .btn{min-height:42px;padding:6px 16px;font-size:.78rem}
 .ifh .pt{top:56px;bottom:26px;width:50vw}.ifh .pt .n{margin-bottom:2px;font-size:.82rem}.ifh .pt h2,.ifh .pt .tl{font-size:1.2rem}.ifh .pt .p{font-size:.8rem;line-height:1.4;margin:7px 0}.ifh .pt ul{font-size:.76rem;margin-bottom:9px}.ifh .pt .btn,.ifh .ev .btn{min-height:40px;font-size:.82rem}
 .ifh .path{bottom:2px}.ifh .path button{font-size:0;height:20px;padding:0}
 .ifh .ev{padding:16px 20px;bottom:12px;width:min(480px,60vw)}.ifh .ev h3{font-size:1.3rem}.ifh .ev .tt p{font-size:.82rem;margin-top:5px}.ifh .ev .btn{margin-top:10px}
}
@media(max-width:900px){
 .ifh .sec{padding-inline:20px}.ifh .brd{padding-inline:0}.ifh .brd>h2,.ifh .brd>.sub{margin-inline:20px}
 .ifh .say{min-height:92vh}
 .ifh .idx .gl{margin-top:30px}
 .ifh .idx li{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:10px;min-height:min(96vw,500px);padding:22px 18px 22px}
 .ifh .idx .im{width:100%;bottom:36%;opacity:calc(.3 + .7*var(--f));-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);mask-image:linear-gradient(180deg,#000 55%,transparent)}
 .ifh .idx h3{font-size:clamp(1.45rem,6.8vw,2.2rem);padding-right:60px;text-shadow:0 2px 18px rgba(0,0,0,.8)}.ifh .idx small{font-size:.86rem;margin-top:5px}.ifh .idx p{font-size:.95rem;line-height:1.55}
 .ifh .idx .go2{position:static}.ifh .idx .go2 i{position:absolute;right:16px;top:16px;width:46px;height:46px}.ifh .idx .go2{order:0!important;font-size:0;height:0}
 .ifh .app{flex-direction:column;align-items:stretch;gap:18px}
 .ifh .aca{grid-template-columns:1fr}.ifh .aca .gl{position:relative;top:0}.ifh .aca li{font-size:clamp(1.45rem,6.6vw,2.6rem);padding:15px 0}
 .ifh .car{height:min(52vh,400px);margin-top:34px}.ifh .car a{margin-left:calc(min(52vh,400px)*-.36)}
 .ifh .flow{--w:124px;--lens:212px;height:290px;margin-top:0}
 .ifh .gl:not(.card,.gh){-webkit-backdrop-filter:blur(11px) saturate(1.5);backdrop-filter:blur(11px) saturate(1.5)}.ifh .car .gl,.ifh .three .gl{-webkit-backdrop-filter:none;backdrop-filter:none}.ifh .flow .far{display:none}
 .ifh .fo{filter:none;transform:translateY(26px)}
 .ifh h2{font-size:clamp(1.7rem,7.4vw,3rem)}.ifh .sec{padding-block:clamp(72px,12vh,120px)}
 .ifh .faq{grid-template-columns:1fr}
 /* a deck: each card slides over the one before */
 .ifh .three{display:block;perspective:none;margin-top:30px}.ifh .three article{position:sticky;top:78px;margin-bottom:18px;border-radius:30px;transform-origin:50% 0;background-color:#0d0518}
 .ifh .three .im{aspect-ratio:auto;height:min(31svh,250px)}.ifh .three .tx{padding:18px 10px 8px;gap:9px}.ifh .three h3{font-size:clamp(1.35rem,6.2vw,2.1rem)}.ifh .three p{font-size:.94rem;line-height:1.55;margin-bottom:6px}
 .ifh .last{padding-bottom:70px}
}
@media(max-width:560px){.ifh .sec .btn{width:100%}}
@media(max-height:520px) and (min-aspect-ratio:13/10) and (max-width:760px){.ifh .op .ft .row{flex-direction:column}.ifh .op .ft p{max-width:none;font-size:.7rem}.ifh .op .btn{min-height:38px}}
@media(max-height:720px) and (min-width:901px){.ifh .pt .p{margin:12px 0}.ifh .pt ul{margin-bottom:16px}.ifh .pt h2,.ifh .pt .tl{font-size:clamp(1.5rem,2.5vw,2.4rem)}.ifh .op .ft p{font-size:.88rem;line-height:1.5}}
@media(prefers-reduced-motion:reduce){.ifh *{transition-duration:.01s!important;animation:none!important}.ifh .fo{opacity:1;filter:none;transform:none}.ifh .say h2 span,.ifh .aca li{opacity:1!important}.ifh .idx li{--f:.8}}
`;

const DIVS = [
  ["Influserv Social", "Influencer marketing and digital media: news, reels and a showcase of every brand campaign across Instagram, Facebook and YouTube.", IM.c, ["Influencer marketing", "Reels", "Campaign portfolio"], "/social", "Explore influencer marketing", "Influserv Social: influencer marketing and digital media"],
  ["Influserv Talents", "Exclusive, long-term artist management for models, actors, influencers and creators, from personal branding to brand endorsements.", IM.d, ["Personal branding", "Brand endorsements", "Career growth"], "/talent", "Explore artist management", "Influserv Talents: modelling agency and artist management"],
  ["Talent Management", "A casting agency for brands, ad agencies and production houses: we source and book models, actors and influencers across India.", IM.k, ["Casting", "Model bookings", "Brand pitching"], "/talent-management", "Explore casting", "Talent Management: casting and talent booking agency"],
  ["Talent Academy", "A modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.", IM.i, ["Fashion modelling course", "Pageant training", "Acting"], "/academy", "Explore the academy", "Talent Academy: modelling academy and grooming classes"],
  ["Influserv Experiences", "Fashion show production, ad films, brand launch events and photoshoots, from first idea to final delivery.", IM.e, ["Fashion shows", "Ad films", "Brand activations"], "/experiences", "Explore events", "Influserv Experiences: fashion shows, ad films and brand events"],
  ["Influserv App", "Software web application for platform workflows, creator/brand operations, and digital tools.", IM.a, ["Web application", "Platform access", "Workflow tools"], "https://app.influserv.com/", "Launch software app", "Influserv App: software web application platform"],
];
const DOORS = [
  ["I'm a brand.", "Influencer campaigns, casting, events, ad films.", IM.e, "Share a brief and we run your influencer or celebrity campaign end to end: concept, casting, production and delivery.", "Start a campaign", "/contact"],
  ["I'm a creator or model.", "Talent management or bookings.", IM.b, "Sign with Influserv Talents for long-term talent management, or get booked for single assignments through our casting team.", "Join our talent agency", "/talent"],
  ["I want to become a model.", "Modelling and grooming classes.", IM.i, "Learn runway, pageant, acting, makeup and portfolio skills on a fashion modelling course at the Talent Academy. Bookings are not guaranteed.", "Join the modelling academy", "/academy"],
];
const POSTS = [["Breaking", "Live updates from across India.", IM.c], ["Fashion week", "Fashion week backstage and runway, as it happens.", IM.e], ["Creator collab", "A new influencer campaign with our creators.", IM.b], ["Brand film", "Behind the scenes of an ad film shoot.", IM.h], ["Launch day", "A brand launch event, live.", IM.d]];
const CURR = ["Runway & ramp walk classes", "Pageant training", "Acting & camera classes", "Hair & makeup", "Photography", "Grooming, personality & etiquette", "Model portfolio & test shoots", "Audition prep"];
const ROLES_R = [["model", IM.hero], ["actor", IM.g], ["influencer", IM.b], ["artist", IM.i], ["host", IM.f], ["celebrity", IM.d]];
const XP = [
  ["Fashion shows", "Fashion show organisers: concept, production and management for fashion events and fashion week.", IM.e, ["Runway", "Production", "Fashion week"], "Fashion show runway, Influserv Experiences"],
  ["Ad films", "Ad film production: advertising campaigns, ad films and branded content.", IM.h, ["Ad films", "Branded content"], "Ad film shoot, Influserv Experiences"],
  ["Brand launches", "Brand launch events, experiential marketing and on-ground brand activations, in Kochi and across India.", IM.d, ["Launch events", "Activations"], "Brand launch event, Influserv Experiences"],
  ["Celebrity campaigns", "Celebrity endorsements and model- and influencer-led campaigns matched to your audience.", IM.b, ["Celebrities", "Models", "Influencers"], "Celebrity campaign shoot, Influserv Experiences"],
  ["Photoshoots", "Fashion photoshoots, lifestyle and commercial shoots, with creative direction and production planning.", IM.k, ["Fashion", "Lifestyle", "Commercial"], "Fashion photoshoot, Influserv Experiences"],
];
// The journey: the glass card stops here in this order. Text comes from the SEO & Content document.
const STAGES = [
  { n: "Talent Academy", p: "A modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.", pts: ["Fashion modelling course", "Pageant training", "Acting"], cta: "Explore the academy", href: "/academy" },
  { n: "Influserv Talents", p: "Exclusive, long-term artist management for models, actors, influencers and creators, from personal branding to brand endorsements.", pts: ["Personal branding", "Brand endorsements", "Career growth"], cta: "Explore artist management", href: "/talent" },
  { n: "Talent Management", roles: true, p: "Our casting agency sources and books models, actors, influencers, artists and celebrities across India, from Kerala models to national names. Freelance and non-exclusive talent included.", cta: "Hire models & influencers", href: "/talent-management" },
  { n: "Influserv Social", h: "Breaking news, fashion and influencer stories", p: "Real-time news from India and the world, plus fashion week coverage and campaigns with influencers in Kerala and across India.", cta: "Follow Influserv Social", href: "/social" },
  { n: "Influserv Experiences" },
];
const LEN = 6.6; // length of the journey in screens: 5 stops, then 1.6 for the event photos
// the ribbon at each stop: shape, brightness, sideways position
const RIB = [[4, 0.8, 0], [6, 1, 0.46], [4, 1.1, -0.46], [1, 1.5, 0.44], [6, 1, -0.44], [6, 0, 0]];

const TICK = ["Influencers", "Models", "Actors", "Creators", "Artists", "Brands", "Fashion shows", "Ad films"];
// [CONFIRM] The real roster. While this list is empty the page shows the four groups below, so no sample names go live.
// Add people like this: { name: "Full Name", category: "Beauty influencer", photo: "/img/full-name.webp", slug: "full-name" }
const ROSTER = [];
const GROUPS = [["Fashion", IM.hero], ["Beauty", IM.b], ["Lifestyle", IM.g], ["Tech", IM.f], ["Fashion", IM.k], ["Beauty", IM.i], ["Lifestyle", IM.j], ["Tech", IM.h]];
const PEOPLE = ROSTER.length
  ? [0, 1, 2, 3, 4, 5].flatMap((r) => (r && ROSTER.length * r >= 6 ? [] : ROSTER.map((p) => ({ n: p.name, c: p.category, src: p.photo, href: "/creators/" + p.slug, link: `View ${p.name.split(" ")[0]}'s profile`, alt: `${p.name}, ${p.category}, Influserv Collective`, copy: r > 0 }))))
  : GROUPS.map(([g, im], i) => ({ n: g, c: `${g} influencers`, src: U(im, 800), href: "/creators", link: `See ${g.toLowerCase()} influencers`, alt: `${g} influencer, Influserv Collective`, copy: i > 3 }));

// Logos from your site. If an image fails to load, the brand name shows instead.
// NOTE: two file names were cut off in what you sent (Peter England, Viviana Mall). Put the full file names.
const L = "/videos/logos/";
const BRANDS = [
  ["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"],
  ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"],
  ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"],
  ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"],
  ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"],
].map(([n, f]) => [n, encodeURI(L + f)]);

// ---------- SEO (from the SEO & Content document, section 1: Homepage) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const BUSINESS = { phone: "", street: "", pin: "", hours: "" }; // [CONFIRM] fill in. Empty values are left out of the schema.
const SOCIAL_URLS = []; // [CONFIRM] Instagram, Facebook, YouTube, LinkedIn URLs
const SEO = {
  title: "Talent Management & Modelling Agency in Kerala | Influserv",
  description: "Talent management, modelling and influencer marketing agency in Kerala, India. We manage models and creators, book talent, train and run campaigns.",
};
const FAQ = [
  ["What does Influserv Collective do?", "Influserv Collective is a talent management and influencer marketing agency based in Kochi, Kerala. It manages and books models, actors and creators, runs a modelling academy, and produces influencer campaigns, fashion shows, ad films and brand events across India."],
  ["Is Influserv a modelling agency?", "Yes. Influserv Talents gives models, actors and influencers exclusive long-term management, and Talent Management books freelance models for single jobs. Both work with brands across Kerala and India."],
  ["How can brands hire models or influencers through Influserv?", "Send a brief through the contact page or WhatsApp with your dates, budget and the talent you need. Our casting team sends a shortlist, arranges auditions or look-tests if needed, and handles the booking."],
  ["Does Influserv offer modelling classes in Kochi?", "Yes. The Influserv Talent Academy runs fashion modelling and grooming classes covering runway, pageant, acting, makeup and portfolio shoots. Courses build skills and a portfolio but do not guarantee bookings."],
];
// Organization, WebSite, LocalBusiness and FAQPage schema (Step 6). It is printed inside the page, so it is in the HTML when you pre-render.
const ctx = "https://schema.org", id = DOMAIN + "/#org";
const SCHEMA = [
  { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], ...(SOCIAL_URLS.length ? { sameAs: SOCIAL_URLS } : {}) },
  { "@context": ctx, "@type": "WebSite", name: "Influserv Collective", url: DOMAIN + "/", publisher: { "@id": id } },
  { "@context": ctx, "@type": "EntertainmentBusiness", name: "Influserv Collective", parentOrganization: { "@id": id }, url: DOMAIN + "/", image: DOMAIN + "/og/default.jpg", areaServed: ["Kerala", "India"], address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN", ...(BUSINESS.street ? { streetAddress: BUSINESS.street } : {}), ...(BUSINESS.pin ? { postalCode: BUSINESS.pin } : {}) }, ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}), ...(BUSINESS.hours ? { openingHours: BUSINESS.hours } : {}) },
  { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];
// Page title, description, canonical and share tags. When src/seo.ts and <Seo path="/" /> (Step 3) are in place, delete this function and its call.
function useSeo() {
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    document.title = SEO.title;
    const put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    put('meta[name="description"]', "meta", { name: "description", content: SEO.description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: DOMAIN + "/" });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", SEO.title], ["og:description", SEO.description], ["og:url", DOMAIN + "/"], ["og:image", DOMAIN + "/og/home.jpg"], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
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

const Arrow = ({ back }) => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} /></svg>;

export default function InfluservHome() {
  const root = useRef(null), cv = useRef(null), ring = useRef({ i: 0, stop: false });
  const [sg, setSg] = useState(0), [ro, setRo] = useState(0), [xi, setXi] = useState(0), [who, setWho] = useState(0), [more, setMore] = useState(false), [fq, setFq] = useState(0);
  useSeo();
  const turn = (d) => { ring.current.i += d; setWho((((ring.current.i % PEOPLE.length) + PEOPLE.length) % PEOPLE.length)); };

  // the big photos further down the journey load after the opening is on screen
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

    const draw = makeRibbon(cv.current), jr = q(".jr"), st = q(".jr .st"), op = q(".op"), slot = q(".slot"), card = q(".card"), nm = q(".nm"), path = q(".path"), ev = q(".ev"), feed = q(".fd");
    const layers = qa(".card .ly"), pts = qa(".pt"), gh = qa(".gh"), posts = qa(".po").map((n) => [...n.children].map((r) => [r, r.firstChild])), people = qa(".car a"), words = qa(".say h2 span"), lines = qa(".aca li"), say = q(".say h2");
    const rows3 = qa(".idx li"), folds = qa(".three article"), rises = qa(".rise").map((n) => ({ n, y: 0, p: -1 })), later = qa("[data-k]").map((n) => ({ n, v: [+n.dataset.k, +n.dataset.g, +(n.dataset.x || 0)] }));
    const ptr = { x: 0, y: 0, sx: 0, sy: 0 }, lens = { on: false, x: 0.5, y: 0.4, sx: 0.5, sy: 0.4 };
    let keys = [], W = 0, H = 0, spin = 0, wide = true, peek = 0.3, lite = false; // lite: phones skip the heavy blur effects, so everything stays smooth

    // where the card is at each stop: x, y (from the centre), width, height, corner, frame, tilt
    const measure = () => {
      W = st.clientWidth; H = st.clientHeight; wide = W > 900 || W > H * 1.3; lite = W <= 900 || matchMedia("(pointer: coarse)").matches;
      const a = slot.getBoundingClientRect(), b = st.getBoundingClientRect();
      const A = op.querySelector(".a").getBoundingClientRect().bottom - b.top + 12, ah = H - A - 22; // phones: the card fills the space under the first words
      const first = wide ? [a.left - b.left + a.width / 2 - W / 2, a.top - b.top + a.height / 2 - H / 2, a.width, a.height, 30, 10, -3] : [0, A + ah / 2 - H / 2, Math.min(W * 0.84, ah * 0.92), ah, 30, 8, -1.5];
      peek = cl((op.querySelector(".b").getBoundingClientRect().top - b.top - A) / 2 / ah, 0.12, 0.34); // phones: the clear circle stays in the part of the card you can see
      const at = (x, h, r, c, tilt) => { if (wide) return [x * W, -0.015 * H, Math.min(h * r, 0.4) * H, h * H, c, 11, tilt]; const ch = Math.round(H * 0.58); return [0, 88 + ch / 2 - H / 2, Math.round(Math.min(ch * (r < 0.6 ? 0.54 : 0.78), W * 0.84)), ch, c * 0.86, 8, tilt * 0.6]; };
      keys = [first, at(0.235, 0.7, 0.8, 34, 3), at(-0.235, 0.7, 0.74, 34, -3), at(0.22, 0.56, 0.74, 32, 0), at(-0.235, 0.77, 0.49, 50, -4), [0, 0, W + 2, H + 2, 0, 0, 0]];
    };

    const journey = (p) => {
      const t = p * LEN, u = step(Math.min(t, 5), 0.15), a = Math.min(4, Math.floor(u)), f = u - a, k = keys[a].map((v, i) => mix(v, keys[a + 1][i], f)), end = sm(cl((t - LEN + 0.42) / 0.42)); // at the end the full screen becomes a card again and lets go
      k[2] *= 1 - 0.1 * end; k[3] *= 1 - 0.12 * end; k[4] += 44 * end; k[5] += 10 * end; ev.style.translate = `0 ${-end * H * 0.05}px`;
      const turning = Math.sin(3.1416 * f) * [10, -38, 38, -38, 0][a],  flat = 1 - cl(u - 4);
      card.style.width = k[2] + "px"; card.style.height = k[3] + "px"; card.style.borderRadius = k[4] + "px";
      card.style.setProperty("--fr", k[5] + "px"); card.style.setProperty("--cr", k[4] + "px");
      card.style.transform = `translate(-50%,-50%) translate(${k[0]}px,${k[1]}px) rotateY(${turning + ptr.sx * 9 * flat}deg) rotateX(${-ptr.sy * 7 * flat}deg) rotate(${k[6]}deg)`;
      // what is inside the card
      // each picture melts in over the one before, so the card is never empty
      const melt = [1, sm(cl((u - 2.2) * 1.7)), sm(cl((u - 3.2) * 1.7)), sm(cl((u - 4.02) * 3)), 0];
      layers.forEach((l, i) => { l.style.opacity = melt[i]; l.style.visibility = melt[i] > 0.002 && melt[i + 1] < 0.998 ? "visible" : "hidden"; }); // a covered picture is switched off, which saves the phone work
      const diag = Math.hypot(k[2], k[3]);
      card.style.setProperty("--lr", (u < 1 ? mix(0.15, 0.24, u) : mix(0.24, 1.1, cl((u - 1) * 2.2))) * diag + "px");
      nm.style.opacity = sm(cl((u - 1.3) * 2)) * (1 - cl((u - 2.08) * 5));
      feed.style.transform = `translateY(${-cl((t - 3.7) / 1) * Math.max(0, feed.scrollHeight - k[3])}px)`;
      // cards that fan out behind it at casting
      const fan = sm(cl(1 - Math.abs(u - 3) * 2.2));
      gh.forEach((g, i) => {
        const s = [-2, -1, 1, 2][i];
        g.style.width = k[2] * 0.9 + "px"; g.style.height = k[3] * 0.9 + "px"; g.style.opacity = cl(fan * 3); g.style.visibility = fan ? "visible" : "hidden"; g.style.zIndex = 3 - Math.abs(s);
        g.style.transform = `translate(-50%,-50%) translate(${k[0] + s * k[2] * (wide ? 0.4 : 0.44) * fan}px,${k[1] + Math.abs(s) * k[3] * 0.05 * fan}px) rotate(${s * 8 * fan}deg)`;
      });
      // words
      const o0 = 1 - sm(cl(u * 2.3)), soft2 = (n, o) => { if (o < 0.003 && n.style.visibility === "hidden") return; n.style.opacity = o; n.style.visibility = o > 0.003 ? "visible" : "hidden"; if (!lite) n.style.filter = o < 0.995 ? `blur(${(1 - o) * 9}px)` : "none"; };
      soft2(op, o0); op.style.transform = `translateY(${-u * 70}px)`;
      pts.forEach((n, i) => { const d = u - i - 1, o = 1 - sm(cl((Math.abs(d) - 0.06) * 1.6)); soft2(n, o); n.style.transform = `translateY(${-d * (wide ? 90 : 46)}px)`; n.style.pointerEvents = o > 0.6 ? "" : "none"; });
      const oe = sm(cl((u - 4.5) * 2.1)); ev.style.opacity = oe; ev.style.transform = `translateY(${(1 - oe) * 46}px)`; ev.style.visibility = oe ? "visible" : "hidden";
      path.style.opacity = Math.min(cl((u - 0.5) * 3), cl((4.6 - u) * 3)); path.style.visibility = path.style.opacity > 0 ? "visible" : "hidden"; path.style.setProperty("--go", cl((u - 0.5) / 5));
      setSg(Math.round(u));
      // event photos
      const P = step(cl((t - 5.15) / (LEN - 5.3)) * (XP.length - 1), 0.2);
      posts.forEach((ribs, i) => ribs.forEach(([r, inner], n) => {
        const m = i ? sm(cl((P - i + 1) * 1.55 - n * 0.075)) : 1;
        r.style.transform = `translateY(${(1 - m) * 100}%)`; inner.style.transform = `translate(${(1 - m) * (n % 2 ? 60 : -60)}px,${-(1 - m) * 100}%)`; r.style.setProperty("--f", 1 - m);
      }));
      setXi(Math.round(P));
      return [a, f];
    };

    const spinRing = () => {
      const gap = 6.2832 / people.length, R = Math.min(W * (W > 900 ? 0.36 : 0.62), 560);
      people.forEach((n, i) => {
        const g = (i - spin) * gap, z = Math.cos(g), far = (1 - z) / 2;
        n.style.transform = `translateX(${Math.sin(g) * R}px) rotateY(${-Math.sin(g) * 42}deg) scale(${1 - far * 0.52})`;
        n.style.zIndex = Math.round(z * 50) + 50; if (lite) n.style.opacity = 1 - far * 0.72; else n.style.filter = far > 0.01 ? `blur(${far * 9}px) brightness(${1 - far * 0.65})` : "none";
      });
    };

    let raf = 0, last = 0, dirty = true, ride = scrollY, pos = -1, leg = [0, 0], t0 = performance.now();
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const k = calm ? 1 : 1 - Math.exp(-dt * (lite ? SCROLL.touch : SCROLL.follow)), vh = innerHeight, box = el.getBoundingClientRect(), s = calm ? 0 : (now - t0) / 1000;
      if (box.bottom > 0 && box.top < vh && !document.hidden) {
        if (dirty) measure();
        if (!calm) { ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5; }
        const r = jr.getBoundingClientRect(), to = cl(-r.top / Math.max(1, r.height - H)), seen = r.bottom > 0;
        if (seen || dirty || pos !== to) { pos = pos < 0 || !seen || Math.abs(to - pos) < 0.00005 ? to : mix(pos, to, k); leg = journey(pos); }
        if (seen && pos * LEN < 2) { // the clear circle drifts until you move over the card
          const tx = lens.on ? lens.x : 0.5 + 0.2 * Math.sin(s * 0.7), ty = lens.on ? lens.y : wide ? 0.42 + 0.16 * Math.sin(s * 0.5 + 1) : mix(peek, 0.3, cl(pos * LEN)) + 0.03 * Math.sin(s * 0.5 + 1);
          lens.sx = mix(lens.sx, tx, k); lens.sy = mix(lens.sy, ty, k); const c = layers[0];
          c.style.setProperty("--sx", lens.sx * c.clientWidth + "px"); c.style.setProperty("--sy", lens.sy * c.clientHeight + "px");
        }
        const i = ring.current.i; if (dirty || Math.abs(spin - i) > 0.0005) { spin = Math.abs(spin - i) < 0.001 || calm ? i : mix(spin, i, k * 0.6); spinRing(); }
        if (!calm && r.bottom < vh * 1.5) {
          const top = say.getBoundingClientRect().top; if (top < vh && top > -vh) { const n = cl((vh * 0.82 - top) / (vh * 0.5)) * (words.length + 2); words.forEach((w, i) => { w.style.opacity = 0.14 + 0.86 * cl((n - i) / 2); }); }
          if (lines[0].getBoundingClientRect().top < vh) lines.forEach((l) => { const b = l.getBoundingClientRect(); l.style.opacity = 0.2 + 0.8 * sm(cl(1.35 - Math.abs(b.top + b.height / 2 - vh * 0.5) / (vh * 0.2))); });
        }
        const below = r.bottom < vh * 1.5; // the sections under the journey only work when you are near them
        if (!calm && below) {
          // rows of divisions: the one in the middle of the screen clears
          if (rows3[0].getBoundingClientRect().top < vh * 1.2) rows3.forEach((n) => { const b = n.getBoundingClientRect(); if (b.bottom > -80 && b.top < vh + 80) n.style.setProperty("--f", sm(cl(1.3 - Math.abs(b.top + b.height / 2 - vh * (wide ? 0.52 : 0.46)) / (vh * (wide ? 0.3 : 0.36)))).toFixed(3)); });
          // folding screen on a computer, a deck of cards on a phone
          const box3 = folds[0].parentNode.getBoundingClientRect();
          if (box3.top < vh * 1.2 && box3.bottom > -vh) {
            if (W > 900) { const o = sm(cl((vh * 1.02 - box3.top) / (vh * 0.72))); folds.forEach((n, i) => { n.style.transformOrigin = ["100% 50%", "50% 50%", "0% 50%"][i]; n.style.transform = `rotateY(${[58, 0, -58][i] * (1 - o)}deg) scale(${i === 1 ? 0.9 + 0.1 * o : 1})`; n.style.opacity = 1; n.style.setProperty("--fr", (1 - o).toFixed(3)); }); }
            else folds.forEach((n, i) => { const nx = folds[i + 1], me = n.getBoundingClientRect(), o = sm(cl((vh * 0.98 - me.top) / (vh * 0.6))), t = nx ? sm(cl(1 - (nx.getBoundingClientRect().top - 78) / (vh * 0.75))) : 0; n.style.transform = `scale(${1 - t * 0.08})`; n.style.opacity = 1 - t * 0.75; n.style.setProperty("--fr", Math.max(1 - o, t * 0.8).toFixed(3)); });
          }
          // big panes of glass float up as they enter, tied to your scroll
          rises.forEach((r) => { const top = r.n.getBoundingClientRect().top - r.y; if (top > vh * 1.3 && r.p === 0) return; const p = sm(cl((vh * 1.04 - top) / (vh * 0.5))); if (Math.abs(p - r.p) < 0.0005) return; r.p = p; r.y = (1 - p) * 70; r.n.style.transform = p === 1 ? "none" : `translateY(${r.y}px) scale(${0.95 + 0.05 * p})`; r.n.style.opacity = 0.15 + 0.85 * p; });
        }
        dirty = false;
        if (draw) {
          let a = RIB[leg[0]], b = RIB[leg[0] + 1], m = leg[1];
          if (below) later.forEach((l, n) => { const top = l.n.getBoundingClientRect().top; if (top < vh) { a = n ? later[n - 1].v : RIB[5]; b = l.v; m = cl(1 - top / vh); } });
          ride = mix(ride, scrollY, k); const big = W > 900;
          draw({ T: s + ride * 0.0022 + 4, K0: a[0], K1: b[0], M: m, G: mix(a[1], b[1], m) * (big ? 1 : 0.6), X: wide ? mix(a[2], b[2], m) : 0, x: ptr.sx, y: -ptr.sy });
        }
      }
      if (!calm) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const resize = () => { dirty = true; wake(); };
    const move = (e) => {
      if (e.pointerType === "touch") return;
      ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1;
      const g = e.target.closest(".gl"); // light on the glass follows the cursor
      if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); }
      lens.on = g === card; if (lens.on) { const r = card.getBoundingClientRect(); lens.x = cl((e.clientX - r.left) / r.width); lens.y = cl((e.clientY - r.top) / r.height); }
    };
    const click = (e) => { const b = e.target.closest("[data-go]"); if (b) { halt(); scrollTo({ top: jr.getBoundingClientRect().top + scrollY + (b.dataset.go / LEN) * (jr.offsetHeight - H), behavior: calm ? "auto" : "smooth" }); } };

    /* ---- softer mouse wheel (computers only): the page glides instead of jumping ---- */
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

    /* ---- logos: ride a wave, slow down in the lens, and follow your hand ---- */
    const flow = q(".flow"), near = qa(".flow .lg:not(.far)"), far = qa(".flow .far"), label = q(".now"), N = near.length; let bf = 0, bl = 0, bv = false, grab = null, off = 0, vel = 0, shown = -1, tw = 188;
    const run = (now) => {
      const dt = Math.min(0.05, (now - bl) / 1000), FW = flow.clientWidth, gap = tw * 1.3, amp = FW > 900 ? 46 : 24, T = now / 1000; bl = now;
      if (!grab) { off += (calm ? 0 : SCROLL.logos * (1 - 0.9 * Math.cos(6.2832 * off))) * dt + vel * dt; vel *= Math.exp(-dt * 2.6); } // glides from logo to logo, never stops dead
      const place = (n, i, o, back) => {
        let x = ((i - o) % N + N) % N; if (x > N / 2) x -= N; const px = x * gap * (back ? 0.72 : 1);
        if (Math.abs(px) > FW / 2 + tw) { n.style.visibility = "hidden"; return x; }
        const c = back ? 0 : Math.exp(-(x * x) / 0.34), w = Math.sin((px / FW) * 5.2 + T * (back ? -0.35 : 0.45) + (back ? 2 : 0)) * amp * (back ? 2.5 : 1) * (1 - c);
        n.style.visibility = "visible"; n.style.transform = `translate3d(${px}px,${w}px,0) rotate(${Math.cos((px / FW) * 5.2 + T * 0.45) * (1 - c) * (back ? -5 : 5)}deg) scale(${back ? 0.5 : 0.8 + 0.5 * c})`; n.style.opacity = back ? 0.2 : 0.5 + 0.5 * c; n.style.zIndex = back ? 0 : c > 0.4 ? 2 : 1; return x;
      };
      near.forEach((n, i) => place(n, i, off)); far.forEach((n, i) => place(n, i + 0.5, -off * 0.6 - 4, true));
      const at = ((Math.round(off) % N) + N) % N; if (at !== shown) { shown = at; label.style.opacity = 0; setTimeout(() => { label.textContent = BRANDS[at][0]; label.style.opacity = 1; }, 220); }
      bf = bv ? requestAnimationFrame(run) : 0;
    };
    const bo = new IntersectionObserver(([e]) => { bv = e.isIntersecting; if (bv && !bf) { tw = near[0].offsetWidth; bl = performance.now(); bf = requestAnimationFrame(run); } }, { rootMargin: "150px" }); bo.observe(flow);
    const bd = (e) => { tw = near[0].offsetWidth; grab = { x: e.clientX, t: performance.now() }; vel = 0; }, bm = (e) => { if (!grab) return; const d = (grab.x - e.clientX) / (tw * 1.3), t = performance.now(); off += d; vel = mix(vel, (d / Math.max(0.008, (t - grab.t) / 1000)) * 0.9, 0.35); grab = { x: e.clientX, t }; }, bu = () => { if (grab) { if (performance.now() - grab.t > 90) vel = 0; vel = cl(vel, -14, 14); grab = null; } };

    // the ring of people: drag, or leave it and it moves on by itself
    const car = q(".car"); let sx = null, dragged = false;
    const dn = (e) => { sx = e.clientX; dragged = false; }, mv = (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 70) { turn(e.clientX < sx ? 1 : -1); wake(); sx = e.clientX; dragged = true; } }, up = () => { sx = null; };
    const pick = (e) => {
      const a = e.target.closest("a"); if (!a) return;
      const n = people.length, d = ((((people.indexOf(a) - ring.current.i) % n) + n + n / 2) % n) - n / 2;
      if (dragged || (d && e.detail)) e.preventDefault(); if (!dragged && d) { turn(d); wake(); }
    };
    const foc = (e) => { const n = people.length, i = people.indexOf(e.target); if (i >= 0 && e.target.matches(":focus-visible")) { turn(((((i - ring.current.i) % n) + n + n / 2) % n) - n / 2); wake(); } };
    const ppl = q(".ppl"), hold = () => { ring.current.stop = true; }, free = () => { ring.current.stop = !!ppl.querySelector(":focus-visible"); }, tabbed = (e) => { if (e.target.matches(":focus-visible")) hold(); };
    const auto = calm ? 0 : setInterval(() => { const r = car.getBoundingClientRect(); if (!ring.current.stop && !document.hidden && r.top < innerHeight && r.bottom > 0) turn(1); }, 4200);
    const roll = calm ? 0 : setInterval(() => setRo((v) => (v + 1) % ROLES_R.length), 2400);

    measure(); wake();
    const on = [[flow, "pointerdown", bd], [window, "pointermove", bm], [window, "pointerup", bu], [window, "pointercancel", bu], [window, "scroll", wake], [window, "resize", resize], [window, "pointerup", up], [el, "pointermove", move], [el, "click", click], [car, "pointerdown", dn], [window, "pointermove", mv], [car, "click", pick], [car, "focusin", foc], [car, "dragstart", (e) => e.preventDefault()], [ppl, "pointerenter", hold], [ppl, "pointerleave", free], [ppl, "focusin", tabbed], [ppl, "focusout", free]];
    on.forEach(([n, t, fn]) => n.addEventListener(t, fn, { passive: t === "scroll" }));
    if (document.fonts) document.fonts.ready.then(resize);
    return () => { io.disconnect(); bo.disconnect(); cancelAnimationFrame(bf); halt(); if (soft) { removeEventListener("wheel", wheel); removeEventListener("pointerdown", halt); removeEventListener("keydown", halt); } cancelAnimationFrame(raf); clearInterval(auto); clearInterval(roll); on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
  }, []);

  const role = ROLES_R[ro][0], app = DIVS.find((d) => d[0] === "Influserv App");
  const noLogo = (e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; };

  return (
    <div className="ifh" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple, "--b1": BRAND.btn1, "--b2": BRAND.btn2, "--tx": BRAND.text }}>
      <style>{CSS}</style>
      {SCHEMA.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* THE JOURNEY: opening and five divisions, with one glass card all the way */}
        <section className="pin jr" id="divisions">
          <div className="st">
            <div className="op">
              <h1>Talent Management, Modelling &amp; Influencer Marketing Agency in India</h1>
              <p className="disp"><span className="a">Where creators grow into </span><i className="slot" aria-hidden="true" /><span className="b">names everyone knows.</span></p>
              <div className="ft">
                <p>Influserv Collective is a talent management and influencer marketing agency connecting brands with models, actors, creators and artists across India and Kerala. We train talent at our modelling academy, manage and book it, and run the campaigns, fashion shows and ad films that get it seen.</p>
                <div className="row"><a href="/contact" className="btn">Hire talent for your brand</a><a href="/creators" className="btn o">Meet our models &amp; creators</a></div>
              </div>
              <p className="bad"><span>✓ Verified talent</span><span>★ Now booking models &amp; influencers</span></p>
            </div>

            {ROLES_R.slice(1, 5).map(([r, im]) => <div className="gl gh" key={r} aria-hidden="true"><img src={more ? U(im, 500) : undefined} alt="" /></div>)}
            <div className="gl card" aria-hidden="true"><div className="in2">
              <div className="ly"><img className="fill fz" src={U(IM.hero, 48)} alt="" /><div className="tint" /><img className="fill clr" src={U(IM.hero, 900)} alt="" /><div className="rg" /><div className="tag nm"><b>{ROSTER.length ? PEOPLE[0].n : "Model"}</b>{ROSTER.length ? PEOPLE[0].c : "Influserv Talents"}</div></div>
              <div className="ly">{ROLES_R.map(([r, im], i) => <img key={r} className={"fill fd0" + (ro === i ? " on" : "")} src={more ? U(im, 900) : undefined} alt="" />)}<div className="tag"><b>{role}</b></div></div>
              <div className="ly"><div className="top">influserv.social</div><div className="fd">{[["Creator collab", "A new influencer campaign with our creators.", IM.hero], ...POSTS.filter((p) => p[0] !== "Creator collab")].map(([t, c, im]) => <div className="pst" key={t}><img src={more ? U(im, 600) : undefined} alt="" /><b>{t}</b><p>{c}</p></div>)}</div></div>
              <div className="ly">{XP.map(([t, , im, , alt], i) => <div className="po" key={t}>{Array.from({ length: 8 }, (_, k) => <div className="rb" key={k} style={{ left: k * 12.5 + "%", transform: i ? "translateY(100%)" : undefined }}><i><img src={more ? U(im, innerWidth < 900 ? 900 : 1400) : undefined} alt={k ? "" : alt} style={{ left: -k * 100 + "%" }} /></i></div>)}</div>)}</div>
            </div></div>

            {STAGES.slice(0, 4).map((s, i) => (
              <div className={"pt " + (i % 2 ? "r" : "l")} key={s.n}>
                {s.h || s.roles ? <p className="n">{s.n}</p> : <p className="tl">{s.n}</p>}
                {s.h && <h2>{s.h}</h2>}
                {s.roles && <h2>Need a{/^[aeiou]/.test(role) && <span aria-hidden="true">n</span>} <em>{ROLES_R.map(([r], k) => <span key={r} className={ro === k ? "on" : ""}>{k > 0 && <span className="sr"> / </span>}{r}</span>)}</em> for your next project?</h2>}
                <p className="p">{s.p}</p>
                {s.pts && <ul>{s.pts.map((x) => <li key={x}>{x}</li>)}</ul>}
                <a className="btn" href={s.href}>{s.cta}</a>
              </div>
            ))}
            <div className="gl ev">
              <h2 className="n" style={{ font: "700 1rem/1.4 'Plus Jakarta Sans',sans-serif", letterSpacing: 0 }}>Fashion shows, ad films &amp; events</h2>
              {XP.map(([t, d, , tg], i) => <div className={"tt" + (xi === i ? " on" : "")} key={t}><h3>{t}</h3><p>{d}</p><div className="tg">{tg.map((x) => <span key={x}>{x}</span>)}</div></div>)}
              <a className="btn" href="/experiences">Explore Influserv Experiences</a>
            </div>
            <nav className="path" aria-label="Five divisions of one talent management agency"><div className="ln"><i /></div><div>{STAGES.map((s, i) => <button type="button" key={s.n} data-go={i + 1} className={sg === i + 1 ? "on" : ""} aria-current={sg === i + 1}>{s.n}</button>)}</div></nav>
          </div>
        </section>

        <div className="gl tick"><div>{[0, 1, 2, 3].map((k) => TICK.map((t) => <span key={t + k} aria-hidden={k > 0}>{t}<i aria-hidden="true">✦</i></span>))}</div></div>

        {/* ALL DIVISIONS */}
        <section className="sec idx" data-k="3" data-g=".5">
          <h2 className="fo" style={{ maxWidth: "19em" }}>Five divisions of one talent management agency</h2>
          <p className="sub">Influserv Collective has five divisions that cover the full journey of a creator, from first training to brand campaigns.</p>
          <ul className="gl rise">{DIVS.filter((d) => d !== app).map(([n, t, im, p, href, link, alt]) => (
            <li key={n}><span className="im"><img src={U(im, 900)} alt={alt} width="900" height="600" loading="lazy" /></span><h3>{n}<small>{p.join(", ")}</small></h3><a className="go2" href={href} style={{ order: 1 }}><span>{link}</span><i><Arrow /></i></a><p>{t}</p></li>
          ))}</ul>
          <div className="gl app rise"><div><h3>{app[0]}</h3><p>{app[1]}</p></div><a className="btn o" href={app[4]} target="_blank" rel="noopener noreferrer">{app[5]}</a></div>
        </section>

        {/* ONE ROOF: the words light up as you scroll */}
        <section className="sec say" data-k="6" data-g=".9">
          <h2>{"Media, talent, training and events under one roof".split(" ").map((w, i) => <span key={i}>{w} </span>)}</h2>
          <p className="sub">Scroll on and watch it come together: influencer marketing, talent management, a modelling academy and event production, working as one team.</p>
        </section>

        {/* WHO ARE YOU */}
        <section className="sec" id="start" data-k="0" data-g=".8">
          <h2 className="fo">Brand, creator or aspiring model?</h2>
          <div className="three">{DOORS.map(([t, s, im, d, cta, href]) => (
            <article className="gl" key={t}><div className="im"><img className="fill" src={U(im, 800)} alt="" width="800" height="550" loading="lazy" /></div><div className="tx"><h3>{t}</h3><strong>{s}</strong><p>{d}</p><a className="btn" href={href}>{cta}</a></div></article>
          ))}</div>
        </section>

        {/* PEOPLE */}
        <section className="sec ppl" id="creators" data-k="5" data-g="1">
          <h2 className="fo" style={{ transformOrigin: "50%" }}>Our models &amp; influencers</h2>
          <p className="sub">Scroll, or hover a name to meet the fashion, beauty, lifestyle and tech influencers we represent.</p>
          <div className="car">{PEOPLE.map((p, i) => <a className="gl" key={i} href={p.href} aria-hidden={p.copy || undefined} tabIndex={p.copy ? -1 : undefined}><img src={p.src} alt={p.alt} width="800" height="1110" loading="lazy" /></a>)}</div>
          <div className="who">
            <button type="button" className="gl" onClick={() => turn(-1)} aria-label="Previous person"><Arrow back /></button>
            <div className="wn"><b>{PEOPLE[who].n}</b><span>{PEOPLE[who].c}</span><br /><a href={PEOPLE[who].href}>{PEOPLE[who].link}</a></div>
            <button type="button" className="gl" onClick={() => turn(1)} aria-label="Next person"><Arrow /></button>
          </div>
          <a className="btn" href="/creators">See all our models &amp; influencers</a>
        </section>

        {/* ACADEMY: each class steps into the light */}
        <section className="sec aca" id="academy" data-k="4" data-g=".5" data-x=".55">
          <div className="gl">
            <h2>Modelling academy &amp; grooming classes</h2>
            <p><strong style={{ color: "#fff" }}>Step into the light.</strong> Learn how to become a model, actor or pageant contestant. Our fashion modelling course gives practical training in presentation, performance and professional readiness for fashion, pageants, entertainment and media.</p>
            <a href="/academy" className="btn">Enrol in a modelling course</a>
            <p className="fine">A course does not create an exclusive agreement or guarantee bookings. Selected participants may be introduced to opportunities through our talent divisions.</p>
          </div>
          <ol>{CURR.map((x) => <li key={x}>{x}</li>)}</ol>
        </section>

        {/* BRANDS: the logos move by themselves, and you can drag them */}
        <section className="sec brd" id="brands" data-k="0" data-g=".9">
          <h2 className="fo">{BRANDS.length} brands we've worked with</h2>
          <p className="sub">Influencer, celebrity and event campaigns for leading Indian brands. Drag a logo around: they're not glued down.</p>
          <ul className="flow rise">
            {BRANDS.map(([n, src]) => <li className="lg far" key={"b" + n} aria-hidden="true"><img src={src} alt="" width="160" height="80" loading="lazy" onError={noLogo} /><span>{n}</span></li>)}
            {BRANDS.map(([n, src]) => <li className="lg" key={n}><img src={src} alt={n + " logo"} width="160" height="80" draggable="false" loading="lazy" onError={noLogo} /><span>{n}</span></li>)}
            <li className="eye" aria-hidden="true" />
          </ul>
          <p className="now" aria-hidden="true">{BRANDS[0][0]}</p>
        </section>

        {/* FAQ */}
        <section className="sec faq" id="faq" data-k="2" data-g=".85" data-x=".36">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="gl rise">{FAQ.map(([q, a], k) => (
            <div className={"q" + (fq === k ? " o" : "")} key={q}>
              <h3><button type="button" aria-expanded={fq === k} onClick={() => setFq(fq === k ? -1 : k)}>{q}<i aria-hidden="true" /></button></h3>
              <div className="qa"><div><p>{a}</p></div></div>
            </div>
          ))}</div>
        </section>

        {/* LAST CALL */}
        <section className="sec last" data-k="5" data-g=".9">
          <div className="gl rise"><h2>Have something in mind?</h2><p>Brands looking to hire models or influencers, agencies needing casting, creators seeking talent management and aspiring models: tell us what you're planning and the right team will reply.</p><a className="btn" href="/contact">Contact our talent agency</a></div>
        </section>
      </main>
    </div>
  );
}